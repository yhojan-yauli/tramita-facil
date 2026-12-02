"""Genera el catálogo de ubigeo usado por el selector de ubicación.

Fuente: repositorio público de ubigeo peruano basado en la nomenclatura del INEI.
El resultado se guarda dentro del paquete para que esté disponible también en Docker.
"""

from __future__ import annotations

import json
import sys
from datetime import date
from pathlib import Path

import requests

BASE = "https://raw.githubusercontent.com/RitchieRD/ubigeos-peru-data/main/json/"
ARCHIVOS = {
    "departamentos": "1_ubigeo_departamentos.json",
    "provincias": "2_ubigeo_provincias.json",
    "distritos": "3_ubigeo_distritos.json",
}
DESTINO = Path(__file__).resolve().parents[1] / "app" / "data" / "ubigeo.json"


def _titulo(texto: str) -> str:
    return " ".join(
        palabra.capitalize() if palabra.upper() not in {"D", "DF"} else palabra.upper()
        for palabra in texto.split()
    )


def main() -> None:
    datos = {}
    for clave, archivo in ARCHIVOS.items():
        respuesta = requests.get(BASE + archivo, timeout=60)
        respuesta.raise_for_status()
        datos[clave] = respuesta.json()[f"ubigeo_{clave}"]

    provincias_por_depto: dict[int, list[dict]] = {}
    for provincia in datos["provincias"]:
        provincias_por_depto.setdefault(provincia["departamento_id"], []).append(provincia)

    distritos_por_prov: dict[int, list[dict]] = {}
    for distrito in datos["distritos"]:
        distritos_por_prov.setdefault(distrito["provincia_id"], []).append(distrito)

    departamentos = []
    for depto in datos["departamentos"]:
        provincias = []
        for provincia in provincias_por_depto.get(depto["id"], []):
            distritos = [
                {"nombre": _titulo(d["distrito"]), "ubigeo": d["ubigeo"]}
                for d in distritos_por_prov.get(provincia["id"], [])
            ]
            provincias.append(
                {
                    "nombre": _titulo(provincia["provincia"]),
                    "ubigeo": provincia["ubigeo"],
                    "distritos": distritos,
                }
            )
        departamentos.append(
            {
                "nombre": _titulo(depto["departamento"]),
                "ubigeo": depto["ubigeo"],
                "provincias": provincias,
            }
        )

    resultado = {
        "fuente": "https://github.com/RitchieRD/ubigeos-peru-data",
        "referencia": "Nomenclatura de ubigeo del INEI",
        "actualizado": date.today().isoformat(),
        "departamentos": departamentos,
    }
    DESTINO.parent.mkdir(parents=True, exist_ok=True)
    DESTINO.write_text(
        json.dumps(resultado, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    total = sum(len(p["distritos"]) for d in departamentos for p in d["provincias"])
    print(f"Ubigeo guardado: {len(departamentos)} departamentos, {total} distritos -> {DESTINO}")


if __name__ == "__main__":
    main()
