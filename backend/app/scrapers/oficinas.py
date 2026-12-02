"""Extrae sedes oficiales publicadas por cada entidad en gob.pe.

Solo consulta páginas ``/institucion/<slug>/sedes``, respeta robots.txt e
incluye pausas entre solicitudes. No inventa direcciones: si una sede no
publica horario o teléfono, el campo queda vacío.
"""

from __future__ import annotations

import re
import time
from datetime import date
from urllib.parse import urlparse
from urllib.robotparser import RobotFileParser

import requests
from bs4 import BeautifulSoup

from ..config import USER_AGENT

ENTIDADES = {
    "reniec": "RENIEC",
    "sunat": "SUNAT",
    "onp": "ONP",
    "midis": "MIDIS",
    "osinergmin": "OSINERGMIN",
    "muniarequipa": "Municipalidad Provincial de Arequipa",
}

TELEFONO = re.compile(r"(?:0\d{2,3}[\s-]?)?\d{7,8}")


def _robots_allowed(url: str) -> bool:
    parsed = urlparse(url)
    parser = RobotFileParser()
    try:
        parser.set_url(f"{parsed.scheme}://{parsed.netloc}/robots.txt")
        parser.read()
        return parser.can_fetch(USER_AGENT, url)
    except Exception:
        return True


def _normalizar(texto: str) -> str:
    return " ".join(texto.split())


def _titulo(texto: str) -> str:
    return " ".join(palabra.capitalize() for palabra in _normalizar(texto).split())


def _ubicacion(direccion: str) -> dict[str, str]:
    partes = [p.strip() for p in direccion.split(" - ") if p.strip()]
    while partes and partes[-1].lower().replace(".", "") in {"peru", "perú"}:
        partes.pop()
    if len(partes) < 4:
        return {"distrito": "", "provincia": "", "departamento": ""}
    return {
        "distrito": _titulo(partes[-3]),
        "provincia": _titulo(partes[-2]),
        "departamento": _titulo(partes[-1]),
    }


def parsear_sedes(html: str, slug: str, url: str) -> list[dict]:
    soup = BeautifulSoup(html, "html.parser")
    registros = []
    fecha = date.today().isoformat()

    for tarjeta in soup.select(".shadow-contact-card"):
        titulo = tarjeta.find("h3")
        direccion_tag = tarjeta.select_one("div.text-base")
        if not titulo or not direccion_tag:
            continue

        nombre = _normalizar(titulo.get_text(" ", strip=True))
        direccion = _normalizar(direccion_tag.get_text(" ", strip=True))
        texto = _normalizar(tarjeta.get_text(" ", strip=True))

        telefono_tags = [
            _normalizar(a.get_text(" ", strip=True))
            for a in tarjeta.find_all("a")
            if (a.get("href") or "").startswith("tel:")
        ]
        telefonos = [t for t in telefono_tags if TELEFONO.search(t)]
        if not telefonos:
            telefonos = [m.group(0) for m in TELEFONO.finditer(texto)][:3]

        horario = ""
        if "Horario de atención" in texto:
            horario = texto.split("Horario de atención", 1)[1].strip()[:160]

        mapa = ""
        for enlace in tarjeta.find_all("a", href=True):
            if "maps" in enlace["href"] or "google." in enlace["href"]:
                mapa = enlace["href"]
                break

        registros.append(
            {
                "entidad": ENTIDADES[slug],
                "slug": slug,
                "nombre": nombre,
                "direccion": direccion,
                **_ubicacion(direccion),
                "telefonos": list(dict.fromkeys(telefonos))[:3],
                "horario": horario,
                "mapa": mapa,
                "url": url,
                "fecha": fecha,
            }
        )
    return registros


def build_oficinas(delay: float = 0.5, max_sheets: int | None = None) -> list[dict]:
    sesion = requests.Session()
    sesion.headers.update({"User-Agent": USER_AGENT, "Accept-Language": "es-PE,es;q=0.9"})
    registros: list[dict] = []

    for slug in ENTIDADES:
        base = f"https://www.gob.pe/institucion/{slug}/sedes"
        if not _robots_allowed(base):
            continue
        try:
            primera = sesion.get(base, timeout=30)
            primera.raise_for_status()
        except Exception:
            continue

        hojas = [int(n) for n in re.findall(r"[?&]sheet=(\d+)", primera.text)]
        total = min(max(hojas) if hojas else 1, max_sheets or 10**6)
        registros.extend(parsear_sedes(primera.text, slug, base))

        for hoja in range(2, total + 1):
            time.sleep(delay)
            url = f"{base}?sheet={hoja}"
            try:
                respuesta = sesion.get(url, timeout=30)
                respuesta.raise_for_status()
            except Exception:
                continue
            registros.extend(parsear_sedes(respuesta.text, slug, url))

    vistos: set[tuple[str, str, str]] = set()
    unicos = []
    for registro in registros:
        clave = (registro["entidad"], registro["nombre"], registro["direccion"])
        if clave not in vistos:
            vistos.add(clave)
            unicos.append(registro)
    return unicos
