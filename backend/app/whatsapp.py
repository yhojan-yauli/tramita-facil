"""Lógica del bot de WhatsApp sobre el corpus verificado.

Este módulo no usa OpenAI. Recibe el mensaje de n8n, conserva el estado mínimo
del chat en SQLite y devuelve texto listo para WAHA. Las respuestas se arman
solo con fragmentos del corpus oficial y su fuente se muestra siempre.
"""

from __future__ import annotations

from datetime import datetime, timedelta, timezone

from . import asistente, i18n, llm, ubigeo, vivo
from .clasificador import clasificar
from .config import WHATSAPP_MAX_MENSAJE, WHATSAPP_MAX_POR_MINUTO
from .generator import estructura_extractiva, estructura_sin_fuente
from .store import db, load_corpus

VOZ = {"voice", "audio", "ptt"}
MAX_AUDIO_BYTES = 25 * 1024 * 1024  # 25 MB límite para notas de voz
PUBLICOS = {
    "/privacidad", "/aceptar", "/menu", "/start", "/ayuda", "/help",
    "/idioma", "/fuentes", "/borrar",
}


def _ahora() -> str:
    return datetime.now(timezone.utc).isoformat()


def usuario(chat_id: str) -> dict | None:
    with db() as connection:
        fila = connection.execute(
            "SELECT * FROM whatsapp_users WHERE chat_id = ?", (chat_id,)
        ).fetchone()
    return dict(fila) if fila else None


def registrar(chat_id: str, idioma: str = "auto") -> dict:
    ahora = _ahora()
    with db() as connection:
        connection.execute(
            "INSERT OR IGNORE INTO whatsapp_users "
            "(chat_id, user_id, idioma, accepted, created_at, updated_at) "
            "VALUES (?, ?, ?, 0, ?, ?)",
            (chat_id, chat_id, idioma, ahora, ahora),
        )
    return usuario(chat_id) or {}


def actualizar(chat_id: str, **campos) -> None:
    if not campos:
        return
    asignaciones = ", ".join(f"{clave} = ?" for clave in campos)
    valores = list(campos.values()) + [_ahora(), chat_id]
    with db() as connection:
        connection.execute(
            f"UPDATE whatsapp_users SET {asignaciones}, updated_at = ? WHERE chat_id = ?",
            valores,
        )


def ya_procesado(message_id: str) -> bool:
    if not message_id:
        return False
    with db() as connection:
        fila = connection.execute(
            "SELECT 1 FROM whatsapp_messages WHERE message_id = ?", (message_id,)
        ).fetchone()
    return fila is not None


def marcar_procesado(message_id: str, chat_id: str) -> None:
    if not message_id:
        return
    with db() as connection:
        connection.execute(
            "INSERT OR IGNORE INTO whatsapp_messages (message_id, chat_id, procesado_en) "
            "VALUES (?, ?, ?)",
            (message_id, chat_id, _ahora()),
        )


def _excede_limite(chat_id: str) -> bool:
    desde = (datetime.now(timezone.utc) - timedelta(minutes=1)).isoformat()
    with db() as connection:
        fila = connection.execute(
            "SELECT COUNT(*) AS n FROM whatsapp_messages "
            "WHERE chat_id = ? AND procesado_en >= ?",
            (chat_id, desde),
        ).fetchone()
    return fila["n"] >= WHATSAPP_MAX_POR_MINUTO


def resolver_idioma(mensaje: str, guardado: str | None) -> str:
    if guardado and guardado != "auto" and guardado in i18n.POR_IDIOMA:
        return guardado
    return i18n.detectar_idioma(mensaje or "")


def _listado_ubigeo(filas: list[dict], titulo: str, limite: int = 20) -> str:
    visibles = filas[:limite]
    lineas = [f"*{titulo}*", ""]
    lineas += [f"{i}. {fila['nombre']}" for i, fila in enumerate(visibles, start=1)]
    if len(filas) > limite:
        lineas += ["", f"Mostrando {limite} de {len(filas)}. Escribe el nombre para filtrar."]
    return "\n".join(lineas)


def _elegir_ubigeo(chat_id: str, mensaje: str, etapa: str, catalogos: dict) -> str:
    fila = usuario(chat_id) or {}
    idioma = fila.get("idioma") or "es"
    if idioma == "auto":
        idioma = "es"
    t = i18n.textos(idioma)
    texto = ubigeo.normalizar(mensaje)

    if etapa == "dept":
        opciones = catalogos["departamentos"]()
    elif etapa == "prov":
        opciones = catalogos["provincias"](fila.get("dpto") or "")
    else:
        opciones = catalogos["distritos"](fila.get("prov") or "")

    elegido = None
    if texto.isdigit():
        indice = int(texto) - 1
        if 0 <= indice < len(opciones):
            elegido = opciones[indice]
    else:
        coincidencias = [
            opcion for opcion in opciones if texto and texto in ubigeo.normalizar(opcion["nombre"])
        ]
        if len(coincidencias) == 1:
            elegido = coincidencias[0]
        elif coincidencias and texto == ubigeo.normalizar(coincidencias[0]["nombre"]):
            elegido = coincidencias[0]

    if not elegido:
        titulo = {"dept": t["regiones"], "prov": t["provincias"], "dist": t["distritos"]}[etapa]
        return _listado_ubigeo(opciones, titulo)

    if etapa == "dept":
        actualizar(chat_id, dpto=elegido["codigo"], prov="", ubigeo=None, etapa="prov")
        return _elegir_ubigeo(chat_id, "", "prov", catalogos)
    if etapa == "prov":
        actualizar(chat_id, prov=elegido["codigo"], etapa="dist")
        return _elegir_ubigeo(chat_id, "", "dist", catalogos)

    actualizar(
        chat_id,
        ubigeo=elegido["codigo"],
        dpto="",
        prov="",
        consent_ubigeo=1,
        etapa="",
    )
    return f"*{t['ubigeo_guardado']}:* {elegido['nombre']}"


def _fuentes_texto(idioma: str) -> str:
    t = i18n.textos(idioma)
    lineas = [f"*{t['fuentes']}*", ""]
    for fila in load_corpus():
        lineas.append(f"- {fila['id']}: {fila['titulo']}")
        lineas.append(f"  {fila['url']}")
    return "\n".join(lineas)


def _avisos_texto(chat_id: str, idioma: str) -> str:
    t = i18n.textos(idioma)
    with db() as connection:
        filas = connection.execute(
            "SELECT tramite_id, message, created_at FROM alerts "
            "WHERE user_id = ? ORDER BY id DESC LIMIT 10",
            (chat_id,),
        ).fetchall()
    if not filas:
        return t["sin_avisos"]
    lineas = [f"*{t['avisos']}*", ""]
    for fila in filas:
        lineas.append(f"- {fila['message']}")
        lineas.append(f"  {fila['created_at'][:10]}")
    return "\n".join(lineas)


def _suscribir(chat_id: str, tramite_id: str, idioma: str) -> str:
    t = i18n.textos(idioma)
    ids = {fila["id"] for fila in load_corpus()}
    if tramite_id not in ids:
        return t["no_entiendo"] + "\n" + _fuentes_texto(idioma)
    with db() as connection:
        connection.execute(
            "INSERT OR IGNORE INTO subscriptions (user_id, tramite_id, created_at) VALUES (?, ?, ?)",
            (chat_id, tramite_id, _ahora()),
        )
    return f"*{t['suscrito']}:* {tramite_id}"


def _dejar(chat_id: str, tramite_id: str, idioma: str) -> str:
    t = i18n.textos(idioma)
    with db() as connection:
        connection.execute(
            "DELETE FROM subscriptions WHERE user_id = ? AND tramite_id = ?",
            (chat_id, tramite_id),
        )
    return f"*{t['no_suscrito']}:* {tramite_id}"


def _borrar(chat_id: str, idioma: str) -> str:
    with db() as connection:
        connection.execute("DELETE FROM whatsapp_users WHERE chat_id = ?", (chat_id,))
        connection.execute("DELETE FROM whatsapp_messages WHERE chat_id = ?", (chat_id,))
        connection.execute("DELETE FROM whatsapp_outbox WHERE chat_id = ?", (chat_id,))
        connection.execute("DELETE FROM whatsapp_historial WHERE chat_id = ?", (chat_id,))
        connection.execute("DELETE FROM subscriptions WHERE user_id = ?", (chat_id,))
        connection.execute("DELETE FROM alerts WHERE user_id = ?", (chat_id,))
        connection.execute("DELETE FROM users WHERE id = ?", (chat_id,))
    return i18n.texto(idioma, "datos_borrados")


def _recortar(texto: str, limite: int = 320) -> str:
    limpio = " ".join(texto.split())
    return limpio if len(limpio) <= limite else limpio[: limite - 3] + "..."


def formatear(datos: dict, idioma: str) -> str:
    """Convierte la respuesta estructurada a texto apto para WhatsApp."""
    t = i18n.textos(idioma)
    lineas = [f"*{datos.get('titulo', 'Consulta')}*", ""]

    if datos.get("sin_fuente"):
        lineas.append(t["sin_fuente"])
    elif datos.get("resumen"):
        lineas.append(datos["resumen"])
    lineas.append("")

    if datos.get("requisitos"):
        lineas.append(f"*{t['requisitos']}*")
        lineas += [f"- {_recortar(item)}" for item in datos["requisitos"][:5]]
        lineas.append("")

    if datos.get("pasos"):
        lineas.append(f"*{t['pasos']}*")
        lineas += [f"- {_recortar(item)}" for item in datos["pasos"][:3]]
        lineas.append("")

    donde = datos.get("donde")
    if donde:
        lineas.append(f"*{t['oficina']}*")
        lineas.append(donde["nombre"])
        lineas.append(f"*{t['direccion']}:* {donde['direccion']}")
        if donde.get("horario"):
            lineas.append(f"*{t['horario']}:* {_recortar(donde['horario'], 120)}")
        if donde.get("telefono"):
            lineas.append(f"*{t['telefono']}:* {donde['telefono']}")
        lineas.append(f"Fuente: {donde['url']} ({donde['fecha']})")
        lineas.append("")
    elif datos.get("sin_oficina_cercana"):
        lineas += [t["sin_oficina"], ""]

    canal = datos.get("canal")
    if canal:
        lineas.append(f"*{t['canal']}:* {canal['url']}")
        lineas.append("")

    if datos.get("fuentes"):
        lineas.append(f"*{t['fuentes']}*")
        for fuente in datos["fuentes"][:3]:
            lineas.append(f"- {fuente['entidad']}: {fuente['titulo']}")
            lineas.append(f"  {fuente['url']}")
            lineas.append(f"  {t['consulta']}: {fuente['fecha']}")
        lineas.append("")

    if idioma != "es":
        lineas += [f"*{t['texto_oficial']}:* {t['nota_idioma']}", ""]
        if datos.get("traduccion_parcial") and datos.get("traduccion_motivo"):
            lineas += [datos["traduccion_motivo"], ""]

    lineas += [t["aviso"], ""]

    texto = "\n".join(lineas).strip()
    if len(texto) > WHATSAPP_MAX_MENSAJE:
        texto = texto[:WHATSAPP_MAX_MENSAJE] + "\n\n" + t["aviso"]
    return texto


def procesar(
    chat_id: str,
    mensaje: str,
    message_id: str = "",
    buscador=None,
    catalogos=None,
    tipo: str = "chat",
) -> dict:
    """Devuelve {"texto", "idioma", "duplicado", "accion"}."""
    chat_id = str(chat_id).strip()
    mensaje = (mensaje or "").strip()
    if not chat_id:
        return {"texto": "", "idioma": "es", "duplicado": True, "accion": "vacio"}

    if ya_procesado(message_id):
        return {"texto": "", "idioma": "es", "duplicado": True, "accion": "duplicado"}

    fila = registrar(chat_id)
    idioma = resolver_idioma(mensaje, fila.get("idioma"))
    t = i18n.textos(idioma)

    if tipo in VOZ or not mensaje:
        marcar_procesado(message_id, chat_id)
        return {
            "texto": t["voz_no"],
            "idioma": idioma,
            "duplicado": False,
            "accion": "voz",
        }

    if _excede_limite(chat_id):
        return {
            "texto": t["espera"],
            "idioma": idioma,
            "duplicado": False,
            "accion": "limite",
        }

    marcar_procesado(message_id, chat_id)
    bajo = mensaje.lower()
    comando = bajo.split()[0]
    accion = "respuesta"

    if comando == "/privacidad":
        texto = t["privacidad"] + "\n\n" + t["aceptar"]
        accion = "privacidad"
    elif comando == "/aceptar":
        actualizar(chat_id, accepted=1, dpto="", prov="", etapa="")
        with db() as connection:
            connection.execute(
                "INSERT OR IGNORE INTO users (id, phone, accepted, created_at) VALUES (?, ?, 1, ?)",
                (chat_id, None, _ahora()),
            )
        texto = t["bienvenida"]
        accion = "aceptar"
    elif comando == "/borrar":
        texto = _borrar(chat_id, idioma)
        accion = "borrar"
    elif comando in {"/ayuda", "/help", "/menu", "/start"}:
        texto = t["bienvenida"]
        accion = "ayuda"
    elif comando == "/idioma":
        partes = bajo.split()
        nuevo = partes[1] if len(partes) > 1 else ""
        if nuevo in i18n.POR_IDIOMA:
            actualizar(chat_id, idioma=nuevo)
            idioma = nuevo
            t = i18n.textos(idioma)
            texto = f"*{t['idioma_cambiado']}:* {i18n.nombre_idioma(nuevo)}\n\n{t['ayuda']}"
        else:
            texto = "/idioma es | qu | ay | en"
        accion = "idioma"
    elif comando == "/fuentes":
        texto = _fuentes_texto(idioma)
        accion = "fuentes"
    elif not fila.get("accepted"):
        texto = t["aceptar"]
        accion = "consentimiento"
    elif comando == "/reiniciar":
        actualizar(chat_id, etapa="", dpto="", prov="")
        asistente.borrar(chat_id)
        texto = f"{t['bienvenida']}\n\n{t['ayuda']}"
        accion = "reiniciar"
    elif comando == "/ubigeo":
        departamentos_fn = (catalogos or {}).get("departamentos")
        if departamentos_fn:
            actualizar(chat_id, etapa="dept", dpto="", prov="")
            texto = (
                f"*{t['ubigeo_pregunta']}*\n\n"
                + _listado_ubigeo(departamentos_fn(), t["regiones"], 15)
            )
        else:
            texto = t["error"]
        accion = "ubigeo"
    elif comando == "/avisos":
        texto = _avisos_texto(chat_id, idioma)
        accion = "avisos"
    elif comando == "/seguir":
        partes = bajo.split()
        texto = (
            _suscribir(chat_id, partes[1], idioma)
            if len(partes) > 1
            else _fuentes_texto(idioma)
        )
        accion = "seguir"
    elif comando == "/dejar":
        partes = bajo.split()
        texto = (
            _dejar(chat_id, partes[1], idioma)
            if len(partes) > 1
            else _fuentes_texto(idioma)
        )
        accion = "dejar"
    elif fila.get("etapa") in {"dept", "prov", "dist"}:
        texto = _elegir_ubigeo(chat_id, mensaje, fila["etapa"], catalogos or {})
        accion = "ubigeo"
    else:
        datos_usuario = usuario(chat_id) or {}
        codigo = datos_usuario.get("ubigeo")
        traduccion = i18n.a_espanol(mensaje, usar_openai=False)
        clasificacion = clasificar(
            mensaje, codigo, usar_openai=False, traduccion=traduccion
        )
        if datos_usuario.get("idioma") != "auto":
            clasificacion["idioma"] = idioma
        else:
            actualizar(chat_id, idioma=idioma)
        consulta = clasificacion["pregunta_normalizada"]
        resultados = vivo.buscar_fuentes(consulta, buscador, 4)
        if resultados and resultados[0].get("en_vivo"):
            clasificacion["entidad"] = resultados[0]["entidad"]
        texto = None
        if llm.disponible():
            try:
                texto = asistente.responder(chat_id, mensaje, idioma, resultados)
            except Exception:
                texto = None
            accion = "asistente"
        if texto is None:
            if not resultados:
                texto = t["no_entiendo"]
                accion = "sin_fuente"
            else:
                datos = estructura_extractiva(mensaje, resultados, clasificacion)
                texto = formatear(datos, idioma)
                accion = "respuesta"

    return {"texto": texto, "idioma": idioma, "duplicado": False, "accion": accion}


def alertas_pendientes(limite: int = 20) -> list[dict]:
    with db() as connection:
        filas = connection.execute(
            "SELECT a.id, a.tramite_id, a.message, w.chat_id, w.idioma "
            "FROM alerts a JOIN whatsapp_users w ON w.user_id = a.user_id "
            "WHERE a.enviado_whatsapp = 0 AND w.accepted = 1 "
            "ORDER BY a.id LIMIT ?",
            (limite,),
        ).fetchall()
    resultados = []
    for fila in filas:
        datos = dict(fila)
        datos["texto"] = (
            f"*{i18n.texto(datos['idioma'], 'avisos')}*\n{datos['message']}"
        )
        resultados.append(datos)
    return resultados


def marcar_alerta_enviada(alerta_id: int) -> None:
    with db() as connection:
        connection.execute(
            "UPDATE alerts SET enviado_whatsapp = 1 WHERE id = ?", (alerta_id,)
        )


def encolar(chat_id: str, texto: str) -> None:
    with db() as connection:
        connection.execute(
            "INSERT INTO whatsapp_outbox (chat_id, texto, created_at) VALUES (?, ?, ?)",
            (chat_id, texto, _ahora()),
        )
