"""Canales oficiales verificados de Tramita Fácil.

Solo se incluyen entidades de Arequipa y entidades nacionales cuyo trámite se
puede iniciar o consultar en línea sin acudir a una oficina regional.
"""

from __future__ import annotations

CANALES: dict[str, dict] = {
    "Municipalidad Provincial de Arequipa": {
        "nombre": "Municipalidad Provincial de Arequipa",
        "categoria": "municipio",
        "url": "https://www.muniarequipa.gob.pe/",
        "telefono": "",
        "nota": "Portal municipal y TUPA oficial. Revisa requisitos y tasas antes de acudir.",
    },
    "Gobierno Regional de Arequipa": {
        "nombre": "Gobierno Regional de Arequipa",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/regionarequipa/tramites-y-servicios",
        "telefono": "",
        "nota": "Trámites y servicios publicados por el Gobierno Regional de Arequipa.",
    },
    "GRTC Arequipa": {
        "nombre": "Gerencia Regional de Transportes y Comunicaciones de Arequipa",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/regionarequipa-grtc/tramites-y-servicios",
        "telefono": "",
        "nota": "Licencias de conducir y transporte en la región Arequipa.",
    },
    "RENIEC": {
        "nombre": "Registro Nacional de Identificación y Estado Civil",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/reniec/tramites-y-servicios",
        "telefono": "315 4000 / 315 2700",
        "nota": "DNI y trámites de identificación. Varios servicios se pueden iniciar en línea.",
    },
    "SUNAT": {
        "nombre": "Superintendencia Nacional de Aduanas y de Administración Tributaria",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/sunat/tramites-y-servicios",
        "telefono": "",
        "nota": "Inscripción en el RUC y trámites tributarios en línea.",
    },
    "MTC": {
        "nombre": "Ministerio de Transportes y Comunicaciones",
        "categoria": "tramites",
        "url": "https://www.gob.pe/36527-obten-tu-licencia-de-conducir",
        "telefono": "",
        "nota": "Información nacional sobre la licencia de conducir.",
    },
    "ONP": {
        "nombre": "Oficina de Normalización Previsional",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/onp/tramites-y-servicios",
        "telefono": "",
        "nota": "Pensiones y aportes. La ONP atiende solicitudes en línea.",
    },
    "MIDIS": {
        "nombre": "Ministerio de Desarrollo e Inclusión Social",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/midis/tramites-y-servicios",
        "telefono": "",
        "nota": "Programas sociales y consultas en línea.",
    },
    "OSINERGMIN": {
        "nombre": "Organismo Supervisor de la Inversión en Energía y Minería",
        "categoria": "luz",
        "url": "https://www.osinergmin.gob.pe/Paginas/Folletos/folletos/como-presentar-reclamo.html",
        "telefono": "",
        "nota": "Guía oficial para presentar reclamos de luz y gas natural.",
    },
}


def canal(entidad: str | None, categoria: str | None = None) -> dict | None:
    if entidad and entidad in CANALES:
        return CANALES[entidad]
    for datos in CANALES.values():
        if datos["categoria"] == categoria:
            return datos
    return None


def listado() -> list[dict]:
    return [
        {"entidad": entidad, **datos}
        for entidad, datos in CANALES.items()
    ]
