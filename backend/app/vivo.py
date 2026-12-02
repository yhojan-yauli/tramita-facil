"""Búsqueda en vivo en gob.pe para preguntas que el corpus local no cubre.

Usa el buscador oficial de gob.pe (respuesta JSON), filtra solo páginas de
trámite y descarga su texto con el mismo scraper del corpus. Los resultados
salen en el formato del retriever y siempre conservan URL y fecha de consulta.
"""

from __future__ import annotations

import html
import re
import time
from datetime import datetime, timezone

import httpx

from .config import REQUEST_DELAY, USER_AGENT
from .scraper import fetch_text
from .ubigeo import normalizar

BUSQUEDA_URL = "https://www.gob.pe/busquedas"
DOMINIO = "https://www.gob.pe"
TTL_SEGUNDOS = 6 * 3600
MAX_PAGINAS = 2
MAX_TEXTO = 6000
LOCALIDAD = "arequipa"
BONO_LOCAL = 0.75
# Entidades nacionales que el asistente sí cubre porque su trámite se puede
# iniciar o consultar en línea sin acudir a una oficina regional.
ENTIDADES_EN_LINEA = ("reniec", "sunat", "mtc", "onp", "midis", "osinergmin")

STOPWORDS = {
    "hola", "buenas", "buenos", "dias", "tardes", "noches", "quiero", "quisiera",
    "deseo", "necesito", "necesitaria", "sacar", "obtener", "hacer", "saber",
    "puedo", "puedes", "podria", "podrian", "tramite", "tramitar", "favor",
    "donde", "como", "cuanto", "cuesta", "llevar", "traer", "ayuda", "ayudame",
    "informacion", "consulta", "tengo", "debo", "hay", "pueden", "quien",
    "gracias", "porfa", "ser", "estar", "tiene", "tener", "nuevo", "nueva",
    "nesesito", "nesecito", "necesitp", "nesesita", "kiero", "kisiera", "kiero",
    "ocupo", "pregunta", "saber", "saco", "sacar", "llevo", "llevar",
    "que", "los", "las", "por", "para", "una", "uno", "del", "con", "sin", "mis",
    "sus", "tus", "yo", "ya", "muy", "mas", "son", "esta", "este", "eso",
}

_cache: dict[str, tuple[float, object]] = {}


def _cache_leer(clave: str):
    item = _cache.get(clave)
    if item and time.time() - item[0] < TTL_SEGUNDOS:
        return item[1]
    return None


def _cache_guardar(clave: str, valor):
    _cache[clave] = (time.time(), valor)
    return valor


def _limpiar(texto: str) -> str:
    sin_etiquetas = re.sub(r"<[^>]+>", " ", texto or "")
    return " ".join(html.unescape(sin_etiquetas).split())


def _permitida(entidad: str, titulo: str) -> bool:
    """Solo Arequipa y entidades nacionales con atención en línea.

    Se descartan las páginas genéricas ("Contenido de N entidades") porque no
    permiten saber si la entidad competente está fuera del alcance.
    """
    nombre = normalizar(entidad or "")
    asunto = normalizar(titulo or "")
    if not nombre or nombre.startswith("contenido de") or nombre.startswith("entidad publica"):
        return False
    if "arequipa" in nombre or "arequipa" in asunto:
        return True
    return any(clave in nombre for clave in ENTIDADES_EN_LINEA)


def palabras_clave(pregunta: str) -> list[str]:
    vistos: list[str] = []
    for palabra in re.findall(r"[a-z0-9]{3,}", normalizar(pregunta)):
        if palabra not in STOPWORDS and palabra not in vistos:
            vistos.append(palabra)
    if vistos == ["licencia"]:
        vistos.append("conducir")
    return vistos


def buscar_paginas(termino: str, limite: int = 25) -> list[dict]:
    clave = f"busqueda:{termino}"
    cacheado = _cache_leer(clave)
    if cacheado is not None:
        return cacheado
    try:
        respuesta = httpx.get(
            BUSQUEDA_URL,
            params={"term": termino},
            headers={"User-Agent": USER_AGENT, "Accept": "application/json"},
            timeout=15,
        )
        respuesta.raise_for_status()
        resultados = respuesta.json().get("data", {}).get("attributes", {}).get("results", [])
    except Exception:
        return []

    paginas: list[dict] = []
    for item in resultados:
        if item.get("page_kind") != "procedure":
            continue
        enlace = re.search(r'href="([^"]+)"', item.get("url") or "")
        if not enlace:
            continue
        url = enlace.group(1)
        if url.startswith("/"):
            url = DOMINIO + url
        if not url.startswith(DOMINIO + "/"):
            continue
        entidad = _limpiar(item.get("content_sub_title_card", ""))
        titulo = _limpiar(item.get("name_with_parent", ""))
        if not _permitida(entidad, titulo):
            continue
        paginas.append(
            {
                "titulo": titulo,
                "entidad": entidad,
                "url": url,
            }
        )
        if len(paginas) >= limite:
            break
    return _cache_guardar(clave, paginas)


def _texto_pagina(url: str) -> str | None:
    clave = f"pagina:{url}"
    cacheado = _cache_leer(clave)
    if cacheado is not None:
        return cacheado or None
    time.sleep(REQUEST_DELAY)
    try:
        texto = fetch_text(url)[:MAX_TEXTO]
    except Exception:
        texto = ""
    return _cache_guardar(clave, texto) or None


def _relevante(claves: list[str], registro: dict) -> bool:
    titulo = normalizar(registro.get("titulo", ""))
    return any(clave in titulo for clave in claves)


def buscar_fuentes(pregunta: str, buscador=None, top_k: int = 4) -> list[dict]:
    """Corpus local primero; si su título no coincide con la pregunta, gob.pe en vivo."""
    claves = palabras_clave(pregunta)
    locales = buscador(pregunta, top_k) if buscador else []
    if locales and (not claves or any(_relevante(claves, r) for r in locales)):
        return locales
    return consultar(pregunta)


def consultar(pregunta: str) -> list[dict]:
    """Devuelve registros con el mismo formato que Retriever.search()."""
    claves = palabras_clave(pregunta)
    if not claves:
        return []

    base = " ".join(claves[:3])
    consultas = [f"{base} {LOCALIDAD}", base] if len(claves) > 1 else []
    consultas += [f"{clave} {LOCALIDAD}" for clave in claves[:3]]
    consultas += claves[:3]

    pesos = {clave: 1 / (indice + 1) for indice, clave in enumerate(claves)}
    candidatas: dict[str, tuple[float, dict]] = {}
    for consulta in dict.fromkeys(consultas):
        for pagina in buscar_paginas(consulta):
            titulo = normalizar(pagina["titulo"])
            peso = sum(pesos[clave] for clave in claves if clave in titulo)
            if peso and LOCALIDAD in normalizar(pagina["entidad"]):
                peso += BONO_LOCAL
            if peso and peso > candidatas.get(pagina["url"], (0, None))[0]:
                candidatas[pagina["url"]] = (peso, pagina)
    ordenadas = sorted(candidatas.values(), key=lambda item: item[0], reverse=True)
    minimo = min(2, len(claves))

    ahora = datetime.now(timezone.utc).isoformat()
    registros: list[dict] = []
    for _, pagina in ordenadas[:5]:
        if len(registros) >= MAX_PAGINAS:
            break
        texto = _texto_pagina(pagina["url"])
        if not texto:
            continue
        contenido = normalizar(pagina["titulo"] + " " + texto)
        if sum(1 for clave in claves if clave in contenido) < minimo:
            continue
        registros.append(
            {
                "tramite_id": f"vivo:{pagina['url']}",
                "titulo": pagina["titulo"],
                "entidad": pagina["entidad"],
                "categoria": "tramites",
                "url": pagina["url"],
                "fetched_at": ahora,
                "observacion": "Consulta en vivo a gob.pe; verifica en la página oficial.",
                "texto": texto,
                "chunk": 0,
                "en_vivo": True,
            }
        )
    return registros
