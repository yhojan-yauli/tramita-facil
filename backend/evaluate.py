"""Evalúa precisión de fuente y cobertura con el conjunto dorado."""

import json
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE))

from app.generator import responder
from app.retriever import Retriever
from app.store import load_corpus

GOLDEN = BASE / "app" / "eval" / "golden_set.json"


def main() -> None:
    casos = json.loads(GOLDEN.read_text(encoding="utf-8"))
    recuperador = Retriever(load_corpus())

    aciertos = 0
    cobertura = 0
    for caso in casos:
        resultados = recuperador.search(caso["pregunta"], 4)
        respuesta, _ = responder(caso["pregunta"], resultados)
        fuentes = {item["tramite_id"] for item in resultados}

        _correcta = caso["fuente_esperada"] in fuentes
        cubre = all(palabra.lower() in respuesta.lower() for palabra in caso["palabras_clave"])
        aciertos += int(_correcta)
        cobertura += int(cubre)

        print(
            f"{'OK ' if _correcta and cubre else 'FALLO'} | {caso['fuente_esperada']:<9} | "
            f"{caso['pregunta']}"
        )

    total = len(casos)
    print(f"\nPrecisión de fuente: {aciertos}/{total}")
    print(f"Cobertura de respuesta: {cobertura}/{total}")


if __name__ == "__main__":
    main()
