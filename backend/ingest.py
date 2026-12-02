"""Descarga las fuentes oficiales y construye data/corpus.json."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from app.scraper import build_corpus
from app.store import save_corpus


def main() -> None:
    registros = build_corpus()
    save_corpus(registros)
    print(f"Corpus actualizado: {len(registros)} fuentes")
    for registro in registros:
        print(f"  - {registro['entidad']}: {len(registro['chunks'])} fragmentos")


if __name__ == "__main__":
    main()
