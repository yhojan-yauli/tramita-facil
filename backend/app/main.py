from __future__ import annotations

import json
import logging
import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timezone

from urllib.parse import urlparse

import httpx
from fastapi import FastAPI, File, Header, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from . import categorias, entidades, i18n, llm, ubigeo, vivo, whatsapp
from .alerts import check_updates, start_worker
from .clasificador import clasificar
from .config import (
    OFICINAS_PATH,
    OPENAI_ENABLED,
    STATIC_DIR,
    WAHA_API_KEY,
    WAHA_SESSION,
    WAHA_URL,
    WAHA_WEBHOOK_TOKEN,
)
from .generator import responder, responder_estructurado, sintetizar, texto_de, transcribir
from .retriever import Retriever
from .scraper import build_corpus
from .store import db, init_db, load_corpus, save_corpus


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    start_worker()
    yield


app = FastAPI(
    title="Tramita Fácil - Trámites de Arequipa y servicios en línea",
    version="3.0.0",
    description="Asistente conversacional de trámites de Arequipa con fuentes oficiales, ubicación y quechua",
    lifespan=lifespan,
)

init_db()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
retriever = Retriever(load_corpus())


class AskRequest(BaseModel):
    pregunta: str = Field(..., min_length=1)
    top_k: int = Field(default=4, ge=1, le=8)
    ubigeo: str | None = None
    idioma: str | None = Field(default=None, pattern="^(es|qu|ay|en)$")


class ConsentRequest(BaseModel):
    accepted: bool
    phone: str | None = None
    consent_openai: bool = False
    consent_ubigeo: bool = False
    ubigeo: str | None = None


class SubscribeRequest(BaseModel):
    user_id: str
    tramite_id: str


class SpeakRequest(BaseModel):
    texto: str = Field(..., min_length=1)


class WhatsAppReplyRequest(BaseModel):
    chat_id: str = Field(..., min_length=1)
    mensaje: str = ""
    message_id: str = ""
    media_url: str | None = None
    tipo: str = "chat"


class AlertMarkRequest(BaseModel):
    alerta_id: int


class PairRequest(BaseModel):
    telefono: str = Field(..., min_length=8)


def _verificar_token(token: str | None) -> None:
    if WAHA_WEBHOOK_TOKEN and token != WAHA_WEBHOOK_TOKEN:
        raise HTTPException(status_code=401, detail="Token de webhook inválido")


def _fuentes() -> list[dict]:
    return [
        {
            "id": item["id"],
            "titulo": item["titulo"],
            "entidad": item["entidad"],
            "categoria": item.get("categoria", "tramites"),
            "url": item["url"],
            "fecha": item["fetched_at"][:10],
        }
        for item in load_corpus()
    ]


def _waha_headers() -> dict[str, str]:
    headers = {"Content-Type": "application/json"}
    if WAHA_API_KEY:
        headers["X-Api-Key"] = WAHA_API_KEY
    return headers


def _waha_send(chat_id: str, texto: str) -> bool:
    if not WAHA_URL:
        return False
    headers = _waha_headers()
    payload = {"session": WAHA_SESSION, "chatId": chat_id, "text": texto}
    for path in ("/api/sendText", f"/api/{WAHA_SESSION}/sendText"):
        try:
            respuesta = httpx.post(
                f"{WAHA_URL}{path}", headers=headers, json=payload, timeout=20
            )
            if respuesta.status_code < 400:
                return True
        except Exception:
            continue
    return False


@app.get("/")
def index():
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/health")
def health():
    return {
        "ok": True,
        "fuentes": len(load_corpus()),
        "oficinas": len(ubigeo._oficinas()),
        "distritos": sum(
            len(p["distritos"])
            for d in ubigeo.departamentos()
            for p in d["provincias"]
        ),
        "modo": "openai" if OPENAI_ENABLED else "extractivo",
        "version": app.version,
    }


@app.get("/qr", include_in_schema=False)
def pagina_qr():
    """Página con el QR en vivo; se sirve desde el backend para evitar CORS."""
    return FileResponse(STATIC_DIR / "qr.html")


@app.get("/api/qr/estado")
def qr_estado():
    if not WAHA_URL:
        return {"status": "SIN_WAHA", "detalle": "WAHA_URL no configurado"}
    try:
        respuesta = httpx.get(
            f"{WAHA_URL}/api/sessions/{WAHA_SESSION}",
            headers=_waha_headers(),
            timeout=5,
        )
        if respuesta.status_code >= 400:
            return {"status": "ERROR", "detalle": respuesta.text[:200]}
        datos = respuesta.json()
        motor = datos.get("engine") or {}
        return {
            "status": datos.get("status", "?"),
            "state": motor.get("state", ""),
            "engine": motor.get("engine", ""),
            "telefono": (datos.get("me") or {}).get("id", ""),
        }
    except Exception as exc:
        return {"status": "ERROR", "detalle": str(exc)[:200]}


@app.post("/api/qr/reiniciar")
def qr_reiniciar():
    if not WAHA_URL:
        raise HTTPException(status_code=503, detail="WAHA_URL no configurado")
    estado = qr_estado().get("status")
    ruta = "/start" if estado == "STOPPED" else "/restart"
    try:
        respuesta = httpx.post(
            f"{WAHA_URL}/api/sessions/{WAHA_SESSION}{ruta}",
            headers=_waha_headers(),
            json={},
            timeout=20,
        )
        return {
            "ok": respuesta.status_code < 400,
            "accion": ruta,
            "codigo": respuesta.status_code,
            "detalle": respuesta.text[:200],
        }
    except Exception as exc:
        return {"ok": False, "accion": ruta, "detalle": str(exc)[:200]}


@app.get("/api/qr/imagen")
def qr_imagen():
    if not WAHA_URL:
        return JSONResponse(status_code=503, content={"detalle": "WAHA_URL no configurado"})
    try:
        respuesta = httpx.get(
            f"{WAHA_URL}/api/{WAHA_SESSION}/auth/qr",
            headers=_waha_headers(),
            timeout=5,
        )
    except Exception as exc:
        return JSONResponse(status_code=503, content={"detalle": str(exc)[:200]})
    if respuesta.status_code == 200 and respuesta.content[:8] == b"\x89PNG\r\n\x1a\n":
        return Response(
            content=respuesta.content,
            media_type="image/png",
            headers={"Cache-Control": "no-store", "Pragma": "no-cache"},
        )
    return JSONResponse(
        status_code=409,
        content={
            "status": qr_estado().get("status"),
            "detalle": respuesta.text[:200],
        },
    )


@app.post("/api/qr/codigo")
def qr_codigo(solicitud: PairRequest):
    """Vinculación por código de emparejamiento, alternativa al QR."""
    if not WAHA_URL:
        raise HTTPException(status_code=503, detail="WAHA_URL no configurado")
    telefono = "".join(caracter for caracter in solicitud.telefono if caracter.isdigit())
    if len(telefono) < 8:
        raise HTTPException(status_code=400, detail="Número inválido")
    if qr_estado().get("status") in ("FAILED", "STOPPED"):
        qr_reiniciar()
    try:
        respuesta = httpx.post(
            f"{WAHA_URL}/api/{WAHA_SESSION}/auth/request-code",
            headers=_waha_headers(),
            json={"phoneNumber": telefono},
            timeout=25,
        )
        if respuesta.status_code >= 400:
            return JSONResponse(
                status_code=502,
                content={"detalle": respuesta.text[:300]},
            )
        return respuesta.json()
    except Exception as exc:
        return JSONResponse(status_code=502, content={"detalle": str(exc)[:200]})


@app.get("/api/config")
def configuracion():
    return {
        "openai": OPENAI_ENABLED,
        "idiomas": i18n.IDIOMAS,
        "llm": llm.disponible(),
        "reconocimiento_voz": llm.disponible(),
        "whatsapp": True,
        "mensaje_quechua": (
            "Guía en español, runa simi, aymara e inglés. Los requisitos legales "
            "se muestran en español, como los publicó la entidad oficial."
        ),
        "bot_whatsapp": {
            "orquestador": "n8n",
            "gateway": "WAHA",
            "notas_de_voz": llm.disponible(),
            "comandos": [
                "/menu", "/idioma", "/ubigeo", "/fuentes", "/avisos",
                "/seguir", "/dejar", "/borrar", "/reiniciar",
            ],
        },
    }


class ProcesandoRequest(BaseModel):
    idioma: str | None = Field(default="es", pattern="^(es|qu|ay|en)$")


@app.post("/api/procesando")
def procesando(request: ProcesandoRequest):
    """Devuelve el mensaje temporal de 'estoy procesando' en el idioma dado.

    n8n o el cliente pueden llamar este endpoint antes de consultar el backend
    para mostrar al usuario un aviso mientras se busca la información oficial.
    """
    return {
        "texto": i18n.texto(request.idioma, "procesando"),
        "idioma": request.idioma,
    }


@app.get("/api/categorias")
def categorias_endpoint():
    return categorias.CATEGORIAS


@app.get("/api/entidades")
def entidades_endpoint():
    return entidades.listado()


@app.get("/api/tramites")
def tramites():
    return _fuentes()


@app.get("/api/ubigeo")
def ubigeo_completo():
    return {**ubigeo.metadata(), "departamentos": ubigeo.departamentos()}


@app.get("/api/ubigeo/departamentos")
def ubigeo_departamentos():
    return [
        {
            "codigo": d["codigo"],
            "nombre": d["nombre"],
            "provincias": len(d["provincias"]),
        }
        for d in ubigeo.departamentos()
    ]


@app.get("/api/ubigeo/provincias/{codigo}")
def ubigeo_provincias(codigo: str):
    return ubigeo.provincias(codigo)


@app.get("/api/ubigeo/distritos/{codigo}")
def ubigeo_distritos(codigo: str):
    return ubigeo.distritos(codigo)


@app.get("/api/oficinas")
def oficinas(
    ubigeo_codigo: str | None = Query(default=None, alias="ubigeo"),
    entidad: str | None = None,
    categoria: str | None = None,
    limite: int = Query(default=5, ge=1, le=20),
):
    return ubigeo.oficinas_cercanas(ubigeo_codigo, entidad, categoria, limite)


@app.post("/api/ask")
def ask(request: AskRequest):
    clasificacion = clasificar(request.pregunta, request.ubigeo)
    if request.idioma and request.idioma != clasificacion["idioma"]:
        clasificacion["idioma"] = request.idioma

    resultados = vivo.buscar_fuentes(
        clasificacion["pregunta_normalizada"], retriever.search, request.top_k
    )
    if resultados and resultados[0].get("en_vivo"):
        clasificacion["entidad"] = resultados[0]["entidad"]
    # Sin coincidencias se entrega una respuesta honesta con el canal oficial
    # de la entidad competente; nunca se inventa un procedimiento.
    datos = responder_estructurado(request.pregunta, resultados, clasificacion)
    return {
        "respuesta": texto_de(datos),
        "datos": datos,
        "clasificacion": clasificacion,
        "modo": datos["modo"],
        "fuentes": datos["fuentes"],
    }


@app.post("/api/ingest")
def ingest():
    global retriever
    registros = build_corpus()
    save_corpus(registros)
    retriever = Retriever(registros)
    return {"ok": True, "fuentes": len(registros)}


@app.post("/api/ingest/oficinas")
def ingest_oficinas():
    from .scrapers.oficinas import build_oficinas

    registros = build_oficinas()
    OFICINAS_PATH.write_text(
        json.dumps(registros, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    ubigeo._oficinas.cache_clear()
    return {"ok": True, "oficinas": len(registros)}


@app.post("/api/transcribe")
async def transcribe(file: UploadFile = File(...)):
    try:
        audio = await file.read()
        MAX_AUDIO_BYTES = 25 * 1024 * 1024  # 25 MB
        if len(audio) > MAX_AUDIO_BYTES:
            return JSONResponse(
                status_code=413,
                content={
                    "detail": "Audio demasiado largo. Máximo 25 MB (unos 60 segundos aprox.). Envía un audio más corto o escribe tu consulta."
                },
            )
        texto = transcribir(audio, file.filename or "audio.ogg")
        return {"texto": texto}
    except RuntimeError as exc:
        return JSONResponse(status_code=501, content={"detail": str(exc)})
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc


@app.post("/api/synthesize")
def synthesize(request: SpeakRequest):
    try:
        audio = sintetizar(request.texto)
        return Response(content=audio, media_type="audio/mpeg")
    except RuntimeError as exc:
        return JSONResponse(status_code=501, content={"detail": str(exc)})
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc


@app.post("/api/users/consent")
def consent(request: ConsentRequest):
    user_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).isoformat()
    codigo = ubigeo.validar(request.ubigeo) if request.consent_ubigeo else None
    with db() as connection:
        connection.execute(
            "INSERT INTO users (id, phone, accepted, created_at, consent_openai, consent_ubigeo, ubigeo) "
            "VALUES (?, ?, ?, ?, ?, ?, ?)",
            (
                user_id,
                request.phone,
                int(request.accepted),
                now,
                int(request.consent_openai),
                int(request.consent_ubigeo),
                codigo,
            ),
        )
    return {"user_id": user_id, "accepted": request.accepted, "ubigeo": codigo}


@app.delete("/api/users/{user_id}")
def delete_user(user_id: str):
    with db() as connection:
        connection.execute("DELETE FROM users WHERE id = ?", (user_id,))
        connection.execute("DELETE FROM subscriptions WHERE user_id = ?", (user_id,))
        connection.execute("DELETE FROM alerts WHERE user_id = ?", (user_id,))
    return {"ok": True, "mensaje": "Datos eliminados (derecho ARCO)"}


@app.post("/api/alerts/subscribe")
def subscribe(request: SubscribeRequest):
    if not any(item["id"] == request.tramite_id for item in _fuentes()):
        raise HTTPException(status_code=404, detail="Trámite no existe")
    now = datetime.now(timezone.utc).isoformat()
    with db() as connection:
        connection.execute(
            "INSERT OR IGNORE INTO subscriptions (user_id, tramite_id, created_at) VALUES (?, ?, ?)",
            (request.user_id, request.tramite_id, now),
        )
    return {"ok": True}


@app.get("/api/alerts/pending")
def alerts_pending(x_token: str | None = Header(default=None, alias="x-hdt-token")):
    _verificar_token(x_token)
    return whatsapp.alertas_pendientes(20)


@app.post("/api/alerts/mark-sent")
def alerts_mark_sent(
    request: AlertMarkRequest,
    x_token: str | None = Header(default=None, alias="x-hdt-token"),
):
    _verificar_token(x_token)
    whatsapp.marcar_alerta_enviada(request.alerta_id)
    return {"ok": True}


@app.get("/api/subscriptions/{user_id}")
def subscriptions(user_id: str):
    with db() as connection:
        filas = connection.execute(
            "SELECT tramite_id FROM subscriptions WHERE user_id = ?", (user_id,)
        ).fetchall()
    return [fila["tramite_id"] for fila in filas]


@app.get("/api/alerts/{user_id}")
def alerts(user_id: str):
    with db() as connection:
        filas = connection.execute(
            "SELECT tramite_id, message, created_at FROM alerts WHERE user_id = ? ORDER BY id DESC",
            (user_id,),
        ).fetchall()
    return [dict(fila) for fila in filas]


@app.post("/api/alerts/check")
def check_alerts():
    return {"cambios": check_updates()}


logger = logging.getLogger(__name__)
AUDIO_EXTENSIONES = (".oga", ".ogg", ".opus", ".mp3", ".mp4", ".m4a", ".wav", ".webm")


def _es_audio(tipo: str, media_url: str | None, mensaje: str) -> bool:
    if tipo in whatsapp.VOZ:
        return True
    if not media_url:
        return False
    ruta = urlparse(media_url).path.lower()
    return ruta.endswith(AUDIO_EXTENSIONES) or not (mensaje or "").strip()


def _transcribir_nota(media_url: str | None) -> str:
    """Descarga la nota de voz desde WAHA y la convierte en texto con Whisper."""
    if not (llm.disponible() and WAHA_URL and media_url):
        return ""
    try:
        parsed = urlparse(media_url)
        ruta = f"{parsed.path}?{parsed.query}" if parsed.query else parsed.path
        descarga = httpx.get(
            f"{WAHA_URL}{ruta}", headers=_waha_headers(), timeout=60
        )
        descarga.raise_for_status()
        MAX_AUDIO_BYTES = 25 * 1024 * 1024  # 25 MB
        if len(descarga.content) > MAX_AUDIO_BYTES:
            logger.warning(
                "Audio demasiado largo (%d bytes) para %s",
                len(descarga.content),
                media_url,
            )
            return None  # None indica audio muy largo (diferente de error normal)
        nombre = parsed.path.rsplit("/", 1)[-1] or "nota.ogg"
        return llm.transcribir(descarga.content, nombre)
    except Exception as exc:
        logger.warning("Error transcribiendo nota de voz (%s): %s", media_url, exc)
        return ""


def _preparar_entrada_whatsapp(
    mensaje: str, tipo: str, media_url: str | None
) -> tuple[str, str]:
    texto = (mensaje or "").strip()
    if not _es_audio(tipo, media_url, texto):
        return texto, tipo
    transcrito = _transcribir_nota(media_url)
    if transcrito:
        return transcrito, "chat"
    if transcrito is None and media_url:
        # Audio demasiado largo para transcribir
        return "__AUDIO_MUY_LARGO__", "voice"
    return texto, "voice"


@app.post("/api/whatsapp/reply")
def whatsapp_reply(
    request: WhatsAppReplyRequest,
    x_token: str | None = Header(default=None, alias="x-hdt-token"),
):
    """Corazón del bot. n8n llama aquí y envía el texto devuelto por WAHA."""
    _verificar_token(x_token)
    mensaje, tipo = _preparar_entrada_whatsapp(
        request.mensaje, request.tipo, request.media_url
    )

    # Audio demasiado largo: devolver aviso en el idioma del usuario
    if mensaje == "__AUDIO_MUY_LARGO__":
        fila = whatsapp.usuario(request.chat_id)
        idioma = (fila or {}).get("idioma", "es")
        if idioma == "auto":
            idioma = "es"
        return {
            "chat_id": request.chat_id,
            "texto": i18n.texto(idioma, "audio_muy_largo"),
            "idioma": idioma,
            "duplicado": False,
            "accion": "audio_muy_largo",
        }

    resultado = whatsapp.procesar(
        request.chat_id,
        mensaje,
        request.message_id,
        buscador=retriever.search,
        catalogos={
            "departamentos": ubigeo.departamentos,
            "provincias": ubigeo.provincias,
            "distritos": ubigeo.distritos,
        },
        tipo=tipo,
    )
    return {"chat_id": request.chat_id, **resultado}


@app.post("/api/whatsapp/webhook")
def whatsapp_webhook(
    payload: dict,
    x_token: str | None = Header(default=None, alias="x-hdt-token"),
):
    """Modo directo opcional, sin n8n. No usar junto al workflow de n8n."""
    _verificar_token(x_token)
    mensaje = payload.get("payload") or {}
    if payload.get("event") != "message" or mensaje.get("fromMe"):
        return {"ok": True, "ignorado": True}

    chat_id = mensaje.get("chatId") or mensaje.get("from") or ""
    if not chat_id or str(chat_id).endswith(("@g.us", "@newsletter")) or chat_id == "status@broadcast":
        return {"ok": True, "ignorado": True}

    media = mensaje.get("media") or {}
    texto, tipo = _preparar_entrada_whatsapp(
        (mensaje.get("body") or "").strip(),
        (mensaje.get("type") or "chat"),
        media.get("url") or "",
    )

    # Audio demasiado largo: devolver aviso en el idioma del usuario
    if texto == "__AUDIO_MUY_LARGO__":
        fila = whatsapp.usuario(chat_id)
        idioma = (fila or {}).get("idioma", "es")
        if idioma == "auto":
            idioma = "es"
        return {
            "ok": True,
            "enviado": _waha_send(chat_id, i18n.texto(idioma, "audio_muy_largo")),
            "accion": "audio_muy_largo",
            "duplicado": False,
        }

    resultado = whatsapp.procesar(
        chat_id,
        texto,
        (mensaje.get("id") or "").strip(),
        buscador=retriever.search,
        catalogos={
            "departamentos": ubigeo.departamentos,
            "provincias": ubigeo.provincias,
            "distritos": ubigeo.distritos,
        },
        tipo=tipo,
    )
    enviado = bool(resultado["texto"]) and _waha_send(chat_id, resultado["texto"])
    return {
        "ok": True,
        "enviado": enviado,
        "accion": resultado["accion"],
        "duplicado": resultado["duplicado"],
    }
