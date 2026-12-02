"""Descarga las sedes oficiales publicadas en gob.pe y genera data/oficinas.json."""

from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE))

from app.config import DATA_DIR
from app.scrapers.oficinas import build_oficinas

DESTINO = DATA_DIR / "oficinas.json"


def main() -> None:
    registros = build_oficinas()
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    DESTINO.write_text(
        json.dumps(registros, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    conteo = Counter(r["entidad"] for r in registros)
    print(f"Oficinas guardadas: {len(registros)} -> {DESTINO}")
    for entidad, cantidad in conteo.most_common():
        print(f"  {entidad}: {cantidad}")


if __name__ == "__main__":
    main()
