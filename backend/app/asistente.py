"""Asistente conversacional: el LLM responde a cualquier mensaje.

Para trámites, las fuentes oficiales (corpus local o gob.pe en vivo) se pasan al
modelo como contexto. Las URL y fechas se agregan en código, no las escribe el
modelo. Si la respuesta trae montos, horarios o teléfonos que no aparecen en las
fuentes, se descarta y el bot usa la extracción directa del texto oficial.
"""

from __future__ import annotations

import re
from datetime import datetime, timezone

from . import i18n, llm
from .store import db
from .ubigeo import normalizar

HISTORIAL_MAX = 10
FUENTES_MAX = 3
CONTEXTO_POR_FUENTE = 4000

SISTEMA = """Eres Tramita Fácil, asistente por WhatsApp de trámites de Arequipa (Perú) y de servicios públicos nacionales que se pueden iniciar o consultar en línea.

Reglas:
- Conversa de forma natural y responde a cualquier mensaje del usuario. Saluda, aclara dudas y guía.
- Para trámites, usa SOLO la información de las FUENTES OFICIALES que se te dan.
- NUNCA des montos (S/), tarifas, horarios, direcciones, teléfonos ni plazos que no estén escritos en las FUENTES OFICIALES. Si no aparecen, di que la fuente no los indica y sugiere consultar la entidad competente.
- No uses conocimiento propio sobre requisitos, costos ni oficinas.
- Si las fuentes no bastan, dilo claramente.
- Prioriza los trámites de la Municipalidad Provincial de Arequipa, el Gobierno Regional de Arequipa y su Gerencia Regional de Transportes.
- También puedes orientar sobre RENIEC (DNI), SUNAT (RUC), MTC (licencia de conducir), ONP (pensión), MIDIS (bono) y OSINERGMIN (reclamos de luz), siempre que el trámite se pueda hacer en línea.
- Si el usuario pregunta por otra región o por una entidad fuera de ese alcance, explica que Tramita Fácil solo cubre Arequipa y los servicios nacionales en línea.
- Responde breve, en lenguaje sencillo, con viñetas cuando enumeres requisitos o pasos.
- No menciones menús ni listas de comandos salvo que el usuario los pida.
- Idioma de respuesta: {idioma}. Si es quechua o aymara, escribe en ese idioma de forma sencilla. Los textos legales citados se mantienen en español tal como los publicó la entidad."""

PATRON_DATOS = re.compile(
    r"S/\s?\d[\d.,]*|\b\d{1,2}[:.]\d{2}\b|\b\d{7,9}\b"
)


def _ahora() -> str:
    return datetime.now(timezone.utc).isoformat()


def historial(chat_id: str) -> list[dict]:
    with db() as connection:
        filas = connection.execute(
            "SELECT rol, contenido FROM whatsapp_historial WHERE chat_id = ? "
            "ORDER BY id DESC LIMIT ?",
            (chat_id, HISTORIAL_MAX),
        ).fetchall()
    return [{"role": fila["rol"], "content": fila["contenido"]} for fila in reversed(filas)]


def guardar(chat_id: str, rol: str, contenido: str) -> None:
    with db() as connection:
        connection.execute(
            "INSERT INTO whatsapp_historial (chat_id, rol, contenido, creado_en) VALUES (?, ?, ?, ?)",
            (chat_id, rol, contenido, _ahora()),
        )


def borrar(chat_id: str) -> None:
    with db() as connection:
        connection.execute("DELETE FROM whatsapp_historial WHERE chat_id = ?", (chat_id,))


def _sin_repetidos(fuentes: list[dict]) -> list[dict]:
    vistas: set[str] = set()
    unicas = []
    for fuente in fuentes:
        if fuente["url"] in vistas:
            continue
        vistas.add(fuente["url"])
        unicas.append(fuente)
    return unicas[:FUENTES_MAX]


def _contexto(fuentes: list[dict]) -> str:
    if not fuentes:
        return "No se encontraron fuentes oficiales para esta consulta."
    bloques = []
    for indice, fuente in enumerate(fuentes, start=1):
        bloques.append(
            f"[{indice}] {fuente['titulo']} | {fuente['entidad']} | {fuente['url']} | "
            f"consulta: {fuente['fetched_at'][:10]}\n{fuente['texto'][:CONTEXTO_POR_FUENTE]}"
        )
    return "\n\n".join(bloques)


def datos_no_verificados(respuesta: str, fuentes: list[dict]) -> list[str]:
    """Montos, horas y números largos de la respuesta que no aparecen en las fuentes."""
    fuente_texto = normalizar(" ".join(f["texto"] for f in fuentes))
    fuente_sin_espacios = re.sub(r"\s", "", fuente_texto)
    faltantes = []
    for dato in PATRON_DATOS.findall(respuesta):
        limpio = re.sub(r"\s", "", normalizar(dato)).replace("s/", "")
        if limpio and limpio not in fuente_sin_espacios:
            faltantes.append(dato)
    return faltantes


def _pie(fuentes: list[dict], idioma: str) -> str:
    t = i18n.textos(idioma)
    if not fuentes:
        return t["aviso"]
    lineas = [f"*{t['fuentes']}*"]
    for fuente in fuentes:
        lineas.append(f"- {fuente['entidad']}: {fuente['titulo']}")
        lineas.append(f"  {fuente['url']}")
        lineas.append(f"  {t['consulta']}: {fuente['fetched_at'][:10]}")
    lineas += ["", t["aviso"]]
    return "\n".join(lineas)


def responder(chat_id: str, mensaje: str, idioma: str, fuentes: list[dict]) -> str | None:
    """Devuelve el texto de la respuesta, o None si el modelo inventó datos."""
    fuentes = _sin_repetidos(fuentes)
    sistema = SISTEMA.format(idioma=i18n.nombre_idioma(idioma))
    mensajes = [
        {"role": "system", "content": sistema},
        {"role": "system", "content": f"FUENTES OFICIALES:\n{_contexto(fuentes)}"},
    ]
    mensajes += historial(chat_id)
    mensajes.append({"role": "user", "content": mensaje})

    respuesta = llm.conversar(mensajes, temperatura=0.1)
    if fuentes and datos_no_verificados(respuesta, fuentes):
        return None

    guardar(chat_id, "user", mensaje)
    guardar(chat_id, "assistant", respuesta)
    return f"{respuesta}\n\n{_pie(fuentes, idioma)}"
