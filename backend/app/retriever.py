"""Recuperación semántica local sobre el corpus verificado (sin clave de API)."""

from __future__ import annotations

import re
import unicodedata

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

STOPWORDS = {
    "como", "para", "cuando", "donde", "puedo", "necesito", "debo", "hacer", "sacar",
    "obtener", "solicitar", "tengo", "quiero", "hay", "por", "para", "con", "del",
    "los", "las", "una", "uno", "que", "este", "esta", "ello", "más", "muy", "sin",
    "porque", "cual", "cuales", "quien", "solo", "ser", "son", "fue", "del", "al",
    "esa", "ese", "los", "las", "mis", "tus", "sus", "nos", "vos", "ya", "hay",
}


def _tokens(texto: str) -> set[str]:
    sin_acentos = "".join(
        caracter
        for caracter in unicodedata.normalize("NFD", texto.lower())
        if unicodedata.category(caracter) != "Mn"
    )
    return {
        palabra
        for palabra in re.findall(r"[a-zñü0-9]{3,}", sin_acentos)
        if palabra not in STOPWORDS
    }


class Retriever:
    def __init__(self, records: list[dict]):
        self.items: list[dict] = []
        self.tokens: list[set[str]] = []
        for record in records:
            for index, chunk in enumerate(record.get("chunks", [])):
                temas = " ".join(record.get("temas", []))
                cabecera = f"{record['titulo']} {record['entidad']} {temas}"
                self.items.append(
                    {
                        "tramite_id": record["id"],
                        "titulo": record["titulo"],
                        "entidad": record["entidad"],
                        "categoria": record.get("categoria", "tramites"),
                        "url": record["url"],
                        "fetched_at": record["fetched_at"],
                        "observacion": record.get("observacion", ""),
                        "texto": chunk,
                        "chunk": index,
                    }
                )
                self.tokens.append(_tokens(f"{cabecera} {chunk}"))

        self.vectorizer = TfidfVectorizer(
            analyzer="char_wb", ngram_range=(3, 5), min_df=1, sublinear_tf=True
        )
        if self.items:
            corpus = [
                f"{i['titulo']} {i['entidad']} {i['texto']}" for i in self.items
            ]
            self.matrix = self.vectorizer.fit_transform(corpus)
        else:
            self.matrix = None

    def search(self, question: str, top_k: int = 4) -> list[dict]:
        if not self.items or self.matrix is None or not question.strip():
            return []

        query_tokens = _tokens(question)
        query_vector = self.vectorizer.transform([question])
        scores = cosine_similarity(query_vector, self.matrix)[0]
        ranked = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)[:top_k]

        resultados: list[dict] = []
        for index in ranked:
            score = float(scores[index])
            coincidencias = query_tokens & self.tokens[index]
            minimo = 1 if len(query_tokens) <= 2 else 2
            if score < 0.08 or len(coincidencias) < minimo:
                continue
            item = dict(self.items[index])
            item["score"] = round(score, 4)
            resultados.append(item)
        return resultados
