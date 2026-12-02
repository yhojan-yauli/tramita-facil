"""Generación de respuestas estructuradas, extractivas u OpenAI."""

from __future__ import annotations

import re

from . import entidades, i18n, openai_client, ubigeo
from .config import (
    OPENAI_API_KEY,
    OPENAI_TTS_MODEL,
    OPENAI_TTS_VOICE,
    OPENAI_TRANSCRIBE_MODEL,
)

SIN_FUENTE = (
    "No encontré información oficial suficiente para responder eso con el catálogo verificado. "
    "Puedo orientarte sobre trámites de Arequipa (MPA, TUPA, licencias de edificación) y "
    "servicios nacionales en línea: DNI, RUC, licencia de conducir, pensión, Bono 600 y "
    "reclamos de luz. Consulta también el canal oficial de la entidad competente."
)

AVISO = (
    "Orientación basada en fuentes oficiales. No reemplaza la atención de la entidad competente "
    "ni constituye asesoría legal. Verifica siempre la vigencia del procedimiento."
)

# Entidades nacionales que se atienden en línea: sin un distrito elegido no se
# muestra una sede presencial (la primera del directorio suele estar en Lima).
ENTIDADES_EN_LINEA = {"RENIEC", "SUNAT", "MTC", "ONP", "MIDIS", "OSINERGMIN"}

PALABRAS_REQUISITO = {
    "requisito", "requisitos", "documento", "documentos", "presentar", "presenta",
    "adjuntar", "copia", "original", "debe", "deben", "necesita", "necesitas",
    "dni", "ruc", "pago", "pagar", "examen", "años", "edad", "firma", "solicitud",
    "formulario", "certificado", "partida", "recibo", "fotografia", "foto",
}

PALABRAS_PASO = {
    "paso", "primero", "luego", "despues", "acudir", "solicitar", "ingresar",
    "registrarse", "elige", "selecciona", "confirma", "descarga", "imprime",
}


def _palabras(texto: str) -> set[str]:
    return {
        palabra
        for palabra in re.findall(r"[a-záéíóúñü0-9]{3,}", ubigeo.normalizar(texto))
        if palabra not in {"para", "como", "este", "esta", "los", "las", "del", "con", "por", "una", "que", "mas", "sus", "segun"}
    }


def _frases(texto: str) -> list[str]:
    return [f.strip() for f in re.split(r"(?<=[.!?])\s+", texto) if len(f.strip()) > 30]


def _mejores_frases(pregunta: str, texto: str, limite: int = 5) -> list[str]:
    claves = _palabras(pregunta)
    puntuadas = []
    for frase in _frases(texto):
        puntuadas.append((len(claves & _palabras(frase)), frase))
    puntuadas.sort(key=lambda item: item[0], reverse=True)
    return [frase for puntos, frase in puntuadas if puntos > 0][:limite] or [
        frase for _, frase in puntuadas[:limite]
    ]


def _fuentes(resultados: list[dict]) -> list[dict]:
    vistos: set[str] = set()
    fuentes = []
    for resultado in resultados:
        url = resultado["url"]
        if url in vistos:
            continue
        vistos.add(url)
        fuentes.append(
            {
                "titulo": resultado["titulo"],
                "entidad": resultado["entidad"],
                "url": url,
                "fecha": resultado["fetched_at"][:10],
                "similitud": resultado.get("score", 0),
            }
        )
    return fuentes


def _donde(
    clasificacion: dict | None, entidad: str | None = None
) -> tuple[dict | None, bool]:
    clasificacion = clasificacion or {}
    codigo = (clasificacion.get("ubigeo") or {}).get("codigo")
    entidad = entidad or clasificacion.get("entidad")
    categoria = clasificacion.get("categoria")
    if not codigo and entidad in ENTIDADES_EN_LINEA:
        # Trámite nacional en línea: no se sugiere una sede lejana.
        return None, False
    oficinas = ubigeo.oficinas_cercanas(codigo, entidad=entidad, categoria=categoria)
    if oficinas:
        oficina = oficinas[0]
        return (
            {
                "nombre": oficina["nombre"],
                "direccion": oficina["direccion"],
                "distrito": oficina["distrito"],
                "provincia": oficina["provincia"],
                "departamento": oficina["departamento"],
                "telefono": ", ".join(oficina["telefonos"]),
                "horario": oficina["horario"],
                "mapa": oficina["mapa"],
                "url": oficina["url"],
                "fecha": oficina["fecha"],
            },
            False,
        )
    return None, bool(codigo)


def _estructura_base(clasificacion: dict | None, resultados: list[dict]) -> dict:
    clasificacion = clasificacion or {}
    principales = [item["entidad"] for item in resultados[:2]]
    entidad = (
        principales[0] if principales else clasificacion.get("entidad")
    ) or "Entidad competente"
    en_vivo = bool(resultados and resultados[0].get("en_vivo"))
    canal = None if en_vivo else entidades.canal(entidad, clasificacion.get("categoria"))
    donde, sin_oficina = _donde(clasificacion, entidad)
    titulo = clasificacion.get("tramite") or (
        resultados[0]["titulo"] if resultados else clasificacion.get("categoria_nombre", "Consulta")
    )
    return {
        "titulo": titulo,
        "resumen": "",
        "categoria": clasificacion.get("categoria") or "general",
        "categoria_nombre": clasificacion.get("categoria_nombre") or "General",
        "entidad": entidad,
        "idioma": clasificacion.get("idioma", "es"),
        "requisitos": [],
        "pasos": [],
        "donde": donde,
        "sin_oficina_cercana": sin_oficina,
        "canal": canal,
        "fuentes": _fuentes(resultados),
        "advertencia": "",
        "modo": "extractivo",
        "sin_fuente": False,
        "traduccion_parcial": clasificacion.get("traduccion_parcial", False),
        "traduccion_motivo": clasificacion.get("traduccion_motivo", ""),
    }


def estructura_sin_fuente(clasificacion: dict | None) -> dict:
    clasificacion = clasificacion or {}
    datos = _estructura_base(clasificacion, [])
    # Sin una fuente verificada no se afirma una entidad, sede ni canal: una
    # consulta fuera de Arequipa no debe terminar con datos de la MPA.
    datos.update(
        {
            "titulo": clasificacion.get("tramite") or "Consulta",
            "entidad": "Entidad competente",
            "donde": None,
            "sin_oficina_cercana": False,
            "canal": None,
            "resumen": SIN_FUENTE,
            "modo": "sin_fuente",
            "sin_fuente": True,
            "advertencia": AVISO,
        }
    )
    return datos


def estructura_extractiva(
    pregunta: str, resultados: list[dict], clasificacion: dict | None = None
) -> dict:
    if not resultados:
        return estructura_sin_fuente(clasificacion)

    datos = _estructura_base(clasificacion, resultados)
    principal = resultados[0]
    consulta = (clasificacion or {}).get("pregunta_normalizada", pregunta)
    frases = _mejores_frases(consulta, principal["texto"], limite=6)

    requisitos: list[str] = []
    pasos: list[str] = []
    for frase in frases:
        palabras = _palabras(frase)
        texto = ubigeo.normalizar(frase)
        if palabras & PALABRAS_REQUISITO and len(requisitos) < 5:
            requisitos.append(frase)
        elif palabras & PALABRAS_PASO and len(pasos) < 3:
            pasos.append(frase)

    if not requisitos:
        requisitos = frases[:3]
    if not pasos:
        pasos = [f for f in frases if f not in requisitos][:2]

    observacion = principal.get("observacion", "")
    datos.update(
        {
            "resumen": (
                f"La fuente oficial de {principal['entidad']} describe este procedimiento "
                "en los términos siguientes."
            ),
            "requisitos": requisitos,
            "pasos": pasos,
            "advertencia": f"{observacion + ' ' if observacion else ''}{AVISO}".strip(),
        }
    )
    return datos


def _contexto(resultados: list[dict]) -> str:
    return "\n\n".join(
        f"[{i}] {r['titulo']} | {r['entidad']} | {r['url']} | {r['fetched_at'][:10]}\n{r['texto']}"
        for i, r in enumerate(resultados, start=1)
    )


def estructura_openai(
    pregunta: str, resultados: list[dict], clasificacion: dict | None = None
) -> dict | None:
    if not OPENAI_API_KEY:
        return None

    base = _estructura_base(clasificacion, resultados)
    idioma = base["idioma"]
    instruccion_idioma = (
        "Escribe todos los textos en quechua peruano sencillo, conservando siglas, URL y fechas."
        if idioma == "qu"
        else "Escribe todos los textos en español sencillo."
    )
    system = (
        "Asistente de servicios públicos del Perú. Usa exclusivamente el contexto oficial "
        "proporcionado. No inventes requisitos, plazos, costos ni oficinas. "
        + instruccion_idioma
        + " Devuelve JSON con: titulo, resumen, requisitos (arreglo), pasos (arreglo), nota (texto)."
    )
    user = (
        f"Solicitud: {pregunta}\n"
        f"Categoría: {base['categoria_nombre']} | Entidad: {base['entidad']}\n"
        f"Canal oficial: {base['canal']}\n"
        f"Oficina cercana: {base['donde']}\n\n"
        f"Contexto oficial:\n{_contexto(resultados)}"
    )
    try:
        contenido = openai_client.chat_json(system, user, timeout=60)
    except Exception:
        return None

    base["titulo"] = str(contenido.get("titulo") or base["titulo"])
    base["resumen"] = str(contenido.get("resumen") or base["resumen"])
    requisitos = contenido.get("requisitos")
    pasos = contenido.get("pasos")
    if isinstance(requisitos, list) and requisitos:
        base["requisitos"] = [str(x) for x in requisitos[:6]]
    if isinstance(pasos, list) and pasos:
        base["pasos"] = [str(x) for x in pasos[:4]]
    nota = str(contenido.get("nota") or "").strip()
    base["advertencia"] = f"{nota + ' ' if nota else ''}{AVISO}".strip()
    base["modo"] = "openai"
    return base


def responder_estructurado(
    pregunta: str, resultados: list[dict], clasificacion: dict | None = None
) -> dict:
    if not resultados:
        return estructura_sin_fuente(clasificacion)
    if openai_client.disponible():
        respuesta = estructura_openai(pregunta, resultados, clasificacion)
        if respuesta:
            return respuesta
    return estructura_extractiva(pregunta, resultados, clasificacion)


def texto_de(datos: dict) -> str:
    lineas = [datos.get("titulo", "Consulta"), ""]
    if datos.get("resumen"):
        lineas += [datos["resumen"], ""]

    if datos.get("requisitos"):
        lineas.append("Requisitos y documentos:")
        lineas += [f"- {item}" for item in datos["requisitos"]]
        lineas.append("")

    if datos.get("pasos"):
        lineas.append("Pasos indicados en la fuente:")
        lineas += [f"- {item}" for item in datos["pasos"]]
        lineas.append("")

    donde = datos.get("donde")
    if donde:
        lineas.append("Atención presencial:")
        lineas.append(f"- {donde['nombre']}")
        lineas.append(f"- Dirección: {donde['direccion']}")
        if donde.get("horario"):
            lineas.append(f"- Horario: {donde['horario']}")
        if donde.get("telefono"):
            lineas.append(f"- Teléfono: {donde['telefono']}")
        lineas.append(f"- Fuente del directorio: {donde['url']} (consultado {donde['fecha']})")
        lineas.append("")
    elif datos.get("sin_oficina_cercana"):
        lineas.append(
            "No se encontró una sede de esta entidad publicada para tu distrito. "
            "Usa el canal oficial indicado abajo."
        )
        lineas.append("")

    canal = datos.get("canal")
    if canal:
        lineas.append(f"Canal oficial: {canal['url']}")
        if canal.get("telefono"):
            lineas.append(f"Teléfono: {canal['telefono']}")
        lineas.append("")

    if datos.get("fuentes"):
        lineas.append("Fuentes oficiales:")
        for fuente in datos["fuentes"]:
            lineas.append(f"- {fuente['entidad']}: {fuente['url']} (consulta: {fuente['fecha']})")
        lineas.append("")

    if datos.get("traduccion_parcial") and datos.get("traduccion_motivo"):
        lineas += [datos["traduccion_motivo"], ""]

    if datos.get("advertencia"):
        lineas += [datos["advertencia"], ""]
    return "\n".join(lineas).strip()


def responder(pregunta: str, resultados: list[dict], clasificacion: dict | None = None) -> tuple[str, str]:
    datos = responder_estructurado(pregunta, resultados, clasificacion)
    return texto_de(datos), datos["modo"]


def transcribir(audio: bytes, filename: str = "audio.ogg") -> str:
    if not OPENAI_API_KEY:
        raise RuntimeError(
            "OPENAI_API_KEY no configurada. Configure la clave para transcribir voz; "
            "también puede escribir la pregunta."
        )
    import httpx

    respuesta = httpx.post(
        "https://api.openai.com/v1/audio/transcriptions",
        headers={"Authorization": f"Bearer {OPENAI_API_KEY}"},
        files={"file": (filename, audio, "application/octet-stream")},
        data={"model": OPENAI_TRANSCRIBE_MODEL},
        timeout=60,
    )
    respuesta.raise_for_status()
    return respuesta.json()["text"].strip()


def sintetizar(texto: str) -> bytes:
    if not OPENAI_API_KEY:
        raise RuntimeError(
            "OPENAI_API_KEY no configurada. Use la síntesis de voz del navegador o del dispositivo."
        )
    import httpx

    respuesta = httpx.post(
        "https://api.openai.com/v1/audio/speech",
        headers={"Authorization": f"Bearer {OPENAI_API_KEY}"},
        json={"model": OPENAI_TTS_MODEL, "voice": OPENAI_TTS_VOICE, "input": texto[:4096]},
        timeout=60,
    )
    respuesta.raise_for_status()
    return respuesta.content
