"""Clasifica la necesidad del usuario: categoría, entidad, intención y ubicación."""

from __future__ import annotations

from . import categorias, i18n, openai_client, ubigeo

INTENCIONES = {
    "requisitos": (
        "requisito", "requisitos", "necesito", "documento", "documentos", "lleva",
        "adjunta", "pide", "copia", "requirements", "documents", "qillqakuna",
    ),
    "donde": (
        "donde", "oficina", "agencia", "cerca", "direccion", "horario", "acudir",
        "ir a", "where", "office", "kawki", "maypi",
    ),
    "costo": (
        "costo", "precio", "cuanto cuesta", "pago", "tarifa", "cost", "price",
        "qhawqha", "hayk'a",
    ),
    "tiempo": (
        "demora", "cuanto tarda", "plazo", "dias habiles", "tiempo", "how long",
        "deadline",
    ),
    "online": ("online", "internet", "virtual", "web", "celular", "app"),
    "general": (),
}

IDIOMA_NOMBRE = i18n.POR_IDIOMA


def _clasificar_local(texto: str) -> tuple[str | None, str | None, float]:
    normalizado = ubigeo.normalizar(texto)
    mejor_id = None
    mejor_puntos = 0
    for categoria in categorias.CATEGORIAS:
        puntos = 0
        for palabra in categorias.palabras(categoria["id"]):
            token = ubigeo.normalizar(palabra)
            if len(token) >= 4 and token in normalizado:
                puntos += len(token.split()) * 2 + 1
        if puntos > mejor_puntos:
            mejor_id, mejor_puntos = categoria["id"], puntos

    if not mejor_id:
        return None, None, 0.0
    # En categorías amplias (varios organismos) no se asume una entidad: la
    # búsqueda en fuentes decide la entidad competente con el texto hallado.
    entidades_cat = categorias.POR_ID[mejor_id]["entidades"]
    entidad = entidades_cat[0] if len(entidades_cat) == 1 else None
    return mejor_id, entidad, min(0.95, 0.45 + mejor_puntos / 20)


def _clasificar_openai(texto: str, categorias_validas: list[str]) -> dict | None:
    if not openai_client.disponible():
        return None
    try:
        resultado = openai_client.chat_json(
            "Clasificas solicitudes de servicios públicos del Perú. Devuelve solo JSON con: "
            "categoria (uno de la lista), entidad, intencion (requisitos|donde|costo|tiempo|online|general), "
            "tramite (frase corta), confianza (0 a 1). No inventes entidades fuera de la lista.",
            f"Solicitud: {texto}\nCategorías permitidas: {', '.join(categorias_validas)}",
        )
    except Exception:
        return None
    categoria = str(resultado.get("categoria", "")).strip()
    if categoria not in categorias_validas:
        return None
    return {
        "categoria": categoria,
        "entidad": str(resultado.get("entidad", "")).strip() or None,
        "intencion": str(resultado.get("intencion", "general")).strip(),
        "tramite": str(resultado.get("tramite", "")).strip(),
        "confianza": float(resultado.get("confianza", 0.8)),
    }


def clasificar(
    pregunta: str,
    codigo_ubigeo: str | None = None,
    usar_openai: bool = True,
    traduccion=None,
) -> dict:
    traduccion = traduccion or i18n.a_espanol(pregunta, usar_openai=usar_openai)
    consulta = traduccion.texto
    idioma = traduccion.idioma

    validas = list(categorias.POR_ID)
    datos = (
        _clasificar_openai(consulta, validas)
        if usar_openai and openai_client.disponible()
        else None
    )
    metodo = "openai"
    if not datos:
        categoria, entidad, confianza = _clasificar_local(consulta)
        datos = {
            "categoria": categoria,
            "entidad": entidad,
            "intencion": "general",
            "tramite": "",
            "confianza": confianza,
        }
        metodo = "local"

    normalizado = ubigeo.normalizar(consulta)
    intencion = datos["intencion"]
    if intencion not in INTENCIONES:
        intencion = "general"
    if intencion == "general":
        for clave, terminos in INTENCIONES.items():
            if any(termino in normalizado for termino in terminos):
                intencion = clave
                break

    ubicacion = ubigeo.buscar(consulta) if not codigo_ubigeo else None
    if codigo_ubigeo:
        codigo = ubigeo.validar(codigo_ubigeo)
        ubicacion = None
        if codigo:
            partes = ubigeo.nombre(codigo).split(", ")
            ubicacion = {
                "codigo": codigo,
                "distrito": partes[0],
                "provincia": partes[-2] if len(partes) > 2 else "",
                "departamento": partes[-1],
                "nivel": "distrito",
            }

    return {
        "idioma": idioma,
        "pregunta_original": pregunta.strip(),
        "pregunta_normalizada": consulta,
        "traduccion_parcial": traduccion.parcial,
        "traduccion_motivo": traduccion.motivo,
        "categoria": datos["categoria"],
        "categoria_nombre": categorias.nombre_categoria(datos["categoria"]),
        "entidad": datos["entidad"],
        "intencion": intencion,
        "tramite": datos["tramite"],
        "confianza": round(float(datos["confianza"]), 3),
        "metodo": metodo,
        "ubigeo": ubicacion,
    }
