"""Detección y orientación multilingüe sin servicios de pago.

Idiomas atendidos: español (es), runa simi / quechua (qu), aymara (ay) e
inglés (en). Sin OPENAI_API_KEY se usan diccionarios locales: el bot entiende
términos frecuentes y ofrece un menú cuando no puede interpretar una frase.
El texto extraído de las fuentes oficiales se muestra siempre en español.
"""

from __future__ import annotations

import re
from dataclasses import dataclass

from . import openai_client
from .ubigeo import normalizar

IDIOMAS: list[dict] = [
    {"codigo": "es", "nombre": "Español", "voz": "es-PE"},
    {"codigo": "qu", "nombre": "Runa Simi (Quechua)", "voz": "qu-PE"},
    {"codigo": "ay", "nombre": "Aymara", "voz": "es-PE"},
    {"codigo": "en", "nombre": "English", "voz": "en-US"},
]

POR_IDIOMA = {item["codigo"]: item["nombre"] for item in IDIOMAS}

# Términos exclusivos de cada idioma. Los vocablos compartidos (kallpa,
# qullqi, llaqta) se puntúan menos para no confundir quechua con aymara.
FUERTES: dict[str, set[str]] = {
    "qu": {
        "imaynalla", "allichu", "allinllachu", "haykaman", "maypi", "pitam",
        "imapaq", "qallariy", "llamkay", "yachachiy", "wasichay", "samin",
        "qanchay", "q'illay", "suñay", "ruray", "kunallan", "qaynay",
        "yupay", "llamka", "qali", "unquy", "mediku", "tupa",
    },
    "ay": {
        "kawki", "qhawqha", "jicha", "wali", "jan", "yachayuta", "qullqiuta",
        "munisipyu", "q'anchay", "ampara", "nayra", "q'awa", "siwaray",
    },
    "en": {
        "how", "where", "what", "when", "please", "need", "requirements",
        "office", "hello", "thanks", "could", "would", "with", "for",
        "documents", "copy", "where can", "how do", "i want",
        "bill", "complaint", "electricity", "meter", "outage",
        "want", "apply", "should", "your", "my", "can", "get",
    },
}

COMPARTIDOS = {
    "qu": {"kallpa", "qullqi", "llaqta", "wawa", "qillqa", "yachay", "sapsi", "tupa"},
    "ay": {"kallpa", "qullqi", "llaqta", "wawa", "qillqa", "yachay", "sapsi", "tupa"},
    "en": set(),
}

LEXICO: dict[str, dict[str, str]] = {
    "qu": {
        "imaynalla": "cómo estás", "allichu": "cómo estás", "haykaman": "cuándo",
        "maypi": "dónde", "pitam": "quién", "imapaq": "para qué",
        "qallariy": "inicio", "llamkay": "trabajo", "llamka": "trabajo",
        "yachay": "educación", "yachachiy": "enseñanza", "ruray": "hacer",
        "qillqay": "escribir", "qillqa": "documento", "wasichay": "vivienda",
        "wasi": "casa", "kallpa": "energía eléctrica", "qullqi": "dinero",
        "llaqta": "municipalidad", "munisipyu": "municipalidad",
        "unquy": "enfermedad", "qali": "salud", "samin": "luz",
        "qanchay": "luz", "wawa": "niño", "yupay": "inscripción",
        "sapsi": "público", "tupa": "tupa", "suñay": "beca",
        "requisitos": "requisitos", "documentos": "documentos", "dni": "dni",
        "ruc": "ruc", "luz": "luz", "banco": "banco", "notaria": "notaría",
        "hospital": "hospital", "escuela": "escuela", "matricula": "matrícula",
        "reclamo": "reclamo", "horario": "horario", "direccion": "dirección",
        "precio": "costo", "hayk'a": "cuánto",
    },
    "ay": {
        "kawki": "dónde", "qhawqha": "cuánto", "jicha": "ahora", "wali": "bien",
        "jan": "no", "yachay": "educación", "yachayuta": "escuela",
        "qullqiuta": "banco", "munisipyu": "municipalidad", "kallpa": "energía",
        "q'anchay": "luz", "qillqa": "documento", "llaqta": "municipalidad",
        "wawa": "niño", "qullqi": "dinero", "sapsi": "público", "tupa": "tupa",
        "llamka": "trabajo", "unquy": "enfermedad", "hospital": "hospital",
        "dni": "dni", "ruc": "ruc", "luz": "luz", "banco": "banco",
        "notaria": "notaría", "reclamo": "reclamo", "factura": "factura",
        "direccion": "dirección", "horario": "horario", "precio": "costo",
    },
    "en": {
        "how": "cómo", "where": "dónde", "what": "qué", "when": "cuándo",
        "please": "por favor", "need": "necesito", "requirements": "requisitos",
        "documents": "documentos", "office": "oficina", "hello": "hola",
        "thanks": "gracias", "with": "con", "for": "para", "copy": "copia",
        "dni": "dni", "ruc": "ruc", "bank": "banco", "account": "cuenta",
        "credit": "crédito", "loan": "préstamo", "debt": "deuda",
        "complaint": "reclamo", "electricity": "electricidad", "light": "luz",
        "power": "energía", "bill": "factura", "meter": "medidor",
        "outage": "corte", "health": "salud", "hospital": "hospital",
        "appointment": "cita", "doctor": "médico", "vaccine": "vacuna",
        "insurance": "seguro", "education": "educación", "school": "escuela",
        "university": "universidad", "enrollment": "matrícula",
        "scholarship": "beca", "degree": "título", "student": "estudiante",
        "notary": "notaría", "deed": "escritura", "will": "testamento",
        "municipality": "municipalidad", "city": "ciudad", "permit": "permiso",
        "tax": "impuesto", "cemetery": "cementerio", "pension": "pensión",
        "license": "licencia", "identity": "identidad", "driving": "conducir",
    },
}


@dataclass
class Traduccion:
    texto: str
    idioma: str
    parcial: bool = False
    motivo: str = ""


def detectar_idioma(texto: str) -> str:
    """Detecta el idioma por palabras señal, sin depender de servicios externos."""
    tokens = set(re.findall(r"[a-z'ñ]+", normalizar(texto)))
    if not tokens:
        return "es"
    resultados: dict[str, int] = {}
    for idioma in ("qu", "ay", "en"):
        puntos = 3 * len(tokens & FUERTES[idioma]) + 2 * len(tokens & COMPARTIDOS[idioma])
        if puntos:
            resultados[idioma] = puntos
    if not resultados:
        return "es"
    ganador = max(resultados, key=lambda clave: (resultados[clave], clave == "qu"))
    return ganador if resultados[ganador] >= 2 else "es"


def _traducir_local(texto: str, idioma: str) -> str:
    diccionario = LEXICO.get(idioma, {})

    def reemplazar(match: re.Match[str]) -> str:
        palabra = match.group(0)
        return diccionario.get(palabra, palabra)

    return re.sub(r"[a-z'ñ]+", reemplazar, normalizar(texto))


def nombre_idioma(codigo: str | None) -> str:
    return POR_IDIOMA.get(codigo or "es", "Español")


def a_espanol(texto: str, usar_openai: bool = True) -> Traduccion:
    idioma = detectar_idioma(texto)
    if idioma == "es":
        return Traduccion(texto.strip(), "es")

    if usar_openai and openai_client.disponible():
        try:
            resultado = openai_client.chat_json(
                "Traduces al español sencillo textos de quechua peruano, aymara o inglés. "
                "Conservas siglas, nombres de entidades y lugares. Devuelves solo JSON con "
                "la clave 'traduccion'.",
                f"Texto: {texto}",
            )
            traduccion = str(resultado.get("traduccion", "")).strip()
            if traduccion:
                return Traduccion(traduccion, idioma)
        except Exception:
            pass

    return Traduccion(
        _traducir_local(texto, idioma),
        idioma,
        parcial=True,
        motivo=(
            "Modo gratuito: se reconocieron términos conocidos. El texto oficial de los "
            "requisitos se muestra en español."
        ),
    )


def a_quechua(texto: str) -> Traduccion:
    """Compatibilidad con código anterior; antes usaba solo quechua."""
    if not openai_client.disponible():
        return Traduccion(
            texto,
            "qu",
            parcial=True,
            motivo="La respuesta se muestra en español. Configure OPENAI_API_KEY para traducirla.",
        )
    try:
        resultado = openai_client.chat_json(
            "Traduces español neutro a quechua peruano comprensible. Conserva siglas, URL, "
            "fechas y nombres propios. Devuelve solo JSON con la clave 'traduccion'.",
            f"Texto: {texto[:6000]}",
        )
        traduccion = str(resultado.get("traduccion", "")).strip()
        if traduccion:
            return Traduccion(traduccion, "qu")
    except Exception:
        pass
    return Traduccion(texto, "qu", parcial=True, motivo="No se pudo completar la traducción.")


TEXTS: dict[str, dict[str, str]] = {
    "es": {
        "bienvenida": "Tramita Fácil. Asistente de trámites de Arequipa y servicios públicos en línea del Perú. Todo lo que informo sale de páginas oficiales.",
        "menu": "Menú principal",
        "comandos": "Comandos disponibles",
        "ayuda": "Escribe tu pregunta o elige una categoría. Siempre damos la fuente oficial y la fecha de consulta.",
        "categorias": "Categorías",
        "requisitos": "Requisitos y documentos",
        "pasos": "Pasos indicados en la fuente",
        "oficina": "Atención presencial",
        "direccion": "Dirección",
        "horario": "Horario",
        "telefono": "Teléfono",
        "fuentes": "Fuentes oficiales",
        "consulta": "Consulta",
        "aviso": "Orientación basada en fuentes oficiales. No reemplaza a la entidad competente. Verifica la vigencia.",
        "sin_fuente": "No encontré información oficial suficiente. Puedo orientarte sobre trámites de Arequipa (MPA, TUPA, licencias de edificación) y servicios nacionales en línea: DNI, RUC, licencia de conducir, pensión, bono y reclamos de luz.",
        "sin_oficina": "No se encontró una sede publicada para tu distrito. Usa el canal oficial.",
        "no_entiendo": "No entendí tu consulta. ¿Puedes volver a escribirla? Soy Tramita Fácil, te ayudo con trámites de Arequipa y servicios nacionales en línea: DNI, RUC, licencia de conducir, pensión, Bono 600 y reclamos de luz. ¿En qué te ayudo?",
        "procesando": "Un momento, estoy buscando la información oficial...",
        "audio_muy_largo": "La nota de voz es muy larga. Máximo 60 segundos. Envía un audio más corto o escribe tu consulta.",
        "idioma_cambiado": "Idioma actualizado",
        "ubigeo_pregunta": "Indica el número de la región, provincia y distrito, o escribe el nombre del distrito.",
        "ubigeo_guardado": "Ubicación guardada",
        "ubigeo_borrado": "Ubicación eliminada",
        "datos_borrados": "Se eliminaron tus datos de este chat.",
        "suscrito": "Avisos activados",
        "no_suscrito": "Avisos desactivados",
        "avisos": "Tus avisos",
        "texto_oficial": "Texto oficial en español",
        "nota_idioma": "La guía está en tu idioma. Los requisitos legales se muestran en español, como los publicó la entidad.",
        "voz_no": "No pude escuchar tu nota de voz. Intenta de nuevo o escribe tu consulta, por favor.",
        "espera": "Consultando fuentes oficiales…",
        "error": "No pude completar la consulta. Intenta de nuevo.",
        "privacidad": "Privacidad: solo guardo tu idioma y, si lo autorizas, tu distrito. No guardo audios. Escribe /borrar para eliminar tus datos.",
        "aceptar": "Para continuar escribe /aceptar. Escribe /privacidad para conocer el tratamiento de datos.",
        "regiones": "Regiones disponibles",
        "provincias": "Provincias disponibles",
        "distritos": "Distritos disponibles",
        "canal": "Canal oficial",
        "sin_avisos": "No tienes avisos registrados.",
    },
    "qu": {
        "bienvenida": "Tramita Fácil. Peru sapsi llank'aykunaykipaq yanapakuj. Llapan yachachiykunaqa llawta qillqasqamanta hamun.",
        "menu": "Qallariy qillqa",
        "comandos": "Kamachiykuna",
        "ayuda": "Tapuyta qillqay icha ruayta akllay. Llapanpi llawta qillqata, qhawqhayayta qawachiyku.",
        "categorias": "Ruraykun",
        "requisitos": "Qillqakuna",
        "pasos": "Qillqasqapi nisqa pasoskuna",
        "oficina": "Rikch'aqllapi yanapay",
        "direccion": "Tiyanan",
        "horario": "Pacha",
        "telefono": "Yupay",
        "fuentes": "Llawta qillqakuna",
        "consulta": "Qhawqhayay",
        "aviso": "Llawta qillqasqapi yanapay. Manam entidadpa yanapayninta qatiychu. Qallariyninta qhawqhayaykuy.",
        "sin_fuente": "Manam tarirqanchikchu llawta willayta. Arequipa tramitespi, llaqta, DNI, RUC, licencia, pension, bono, kallpa yanapaykayku.",
        "sin_oficina": "Manam tarirqanchikchu llaxa tiyayta. Llawta kamachiyta qatiy.",
        "no_entiendo": "Manam entiychu. Tapuykita aswan sut'ita qillqaykuy. Tramita Fácil Arequipa-kam tramitespi, DNI, RUC, licencia, pension, bono, kallpa yanapayku. Imaynalla yachakuynin?",
        "procesando": "Allin, llawta willayta qhawqhayachiku...",
        "audio_muy_largo": "Uyata aswan p'unchaw. 60 segundopaq. Huk uyata wawqay kuychikuymi u tapuyta qillqaykuy.",
        "idioma_cambiado": "Simiqa hukmanyachisqa",
        "ubigeo_pregunta": "Qillqaykuy suyu, pruwinsya, distritupa yupayninta icha sutinta.",
        "ubigeo_guardado": "Tiyanayqa waqaychasqa",
        "ubigeo_borrado": "Tiyanayqa qichusqa",
        "datos_borrados": "Qillqasqaykunaqa pichasqa.",
        "suscrito": "Willaykuna kichasqa",
        "no_suscrito": "Willaykuna wisq'asqa",
        "avisos": "Willaykuna",
        "texto_oficial": "Llawta qillqa, kastilla simipi",
        "nota_idioma": "Yanapayqa runa simipi. Kamachiykunaqa kastilla simikunapi qawachisqa, entidad qillqasqanman hina.",
        "voz_no": "Manam uyayta qillqaman tukuyta atiychu. Tapuyta qillqaykuy, ama uyachiychu.",
        "espera": "Llawta qillqakunata qhawqhayachiy…",
        "error": "Manam atirqanchikchu. Waqmanta ruwaykuy.",
        "privacidad": "Waqaychayqa: simita, tiyanayta munasqaykiqa waqaychayku. Uyata manam waqaychayku. /borrar qillqaykuy pichanaykipaq.",
        "aceptar": "Qatiyku /aceptar qillqaykuy. /privacidad qillqaykuy willaykunaykipaq.",
        "regiones": "Suyukuna",
        "provincias": "Pruwinsyakuna",
        "distritos": "Distritukuna",
        "canal": "Llawta kamachiy",
        "sin_avisos": "Manam willaykuna kanchu.",
    },
    "ay": {
        "bienvenida": "Tramita Fácil. Peru sapsi llank'anakunaykipay yanapiri. Taqpach yatisqa llawta qillqatata Jamu.",
        "menu": "Qallta qillqa",
        "comandos": "Kamachiykuna",
        "ayuda": "Tapuy qillqam icha luray ajllam. Taqpachpan llawta qillqata, qhawqha pachata uñacht'ayi.",
        "categorias": "Luraykuna",
        "requisitos": "Wakichisqa qillqakuna",
        "pasos": "Qillqasqapi nisqa pasoskuna",
        "oficina": "Uñjaq llapanpi",
        "direccion": "Kawki",
        "horario": "Pacha",
        "telefono": "Yupay",
        "fuentes": "Llawta qillqakuna",
        "consulta": "Qhawqha",
        "aviso": "Llawta qillqasa yanapawi. Entidadpa yanapaynika makichu. Qallta pachata qhawqhaya.",
        "sin_fuente": "Jan llawta willayta jik'i. Arequipa tramites, llaqta, DNI, RUC, licencia, pension, bono, kallpa yanapayi.",
        "sin_oficina": "Jan jik'inti llaxa tiyawi. Llawta kamachiyta arka.",
        "no_entiendo": "Jan amuyi. Tapuykima juk'amp sut'imp qillqam. Tramita Fácil Arequipa, tramites, DNI, RUC, licencia, pension, bono, kallpa yanapayi. May pi jet'aya?",
        "procesando": "Qallta, llawta qillqatata qhawqhayachiy...",
        "audio_muy_largo": "Uyata aswan p'acha. 60 segundopaq. Huk uyata wawqachi u tapuyta qillqam.",
        "idioma_cambiado": "Simixa mayjt'aya",
        "ubigeo_pregunta": "Qillqam suyu, provincia, distritu yupaynita icha sutita.",
        "ubigeo_guardado": "Tiyawixa waqichasxa",
        "ubigeo_borrado": "Tiyawixa apsusxa",
        "datos_borrados": "Qillqasquma pichasxa.",
        "suscrito": "Willaykuna kichasxa",
        "no_suscrito": "Willaykuna wichq'asxa",
        "avisos": "Willaykuna",
        "texto_oficial": "Llawta qillqa kastilla simipi",
        "nota_idioma": "Yanapawiqa aymara simipi. Kamachiykunaqa kastilla simikunapi uñacht'ayi, entidad qillqasqanman hina.",
        "voz_no": "Jan uyata qillqaman tukuyi. Tapuyta qillqam, ama uyacham.",
        "espera": "Llawta qillqakuna qhawqhayachiy…",
        "error": "Jan atikanti. Waqmanta luram.",
        "privacidad": "Waqichawi: simita, tiyawita munasmaxa waqichayi. Uyata jan waqichayi. /borrar qillqam pichañaykipaxa.",
        "aceptar": "Qataya /aceptar qillqam. /privacidad qillqam willaykunaykipaxa.",
        "regiones": "Suyukuna",
        "provincias": "Provinciakuna",
        "distritos": "Distritukuna",
        "canal": "Llawta kamachiy",
        "sin_avisos": "Jan willaykuna utaji.",
    },
    "en": {
        "bienvenida": "Tramita Fácil. Assistant for Arequipa procedures and Peruvian online public services. Every answer comes from official government pages.",
        "menu": "Main menu",
        "comandos": "Available commands",
        "ayuda": "Type your question or choose a category. We always show the official source and its date.",
        "categorias": "Categories",
        "requisitos": "Requirements and documents",
        "pasos": "Steps stated in the source",
        "oficina": "In-person service",
        "direccion": "Address",
        "horario": "Opening hours",
        "telefono": "Phone",
        "fuentes": "Official sources",
        "consulta": "Checked",
        "aviso": "Guidance based on official sources. It does not replace the competent entity. Check that the procedure is still valid.",
        "sin_fuente": "I could not find enough official information. I can help with Arequipa procedures (MPA, TUPA, building permits) and national online services: DNI, RUC, driver's license, pension, bonus and electricity complaints.",
        "sin_oficina": "No published office was found for your district. Use the official channel below.",
        "no_entiendo": "I did not understand. Can you write it again? I'm Tramita Fácil; I help with Arequipa procedures and national online services: DNI, RUC, driver's license, pension, Bonus 600 and electricity complaints. How can I help you?",
        "procesando": "One moment, I'm searching for the official information...",
        "audio_muy_largo": "The voice note is too long. Maximum 60 seconds. Send a shorter audio or type your query.",
        "idioma_cambiado": "Language updated",
        "ubigeo_pregunta": "Enter the number of the region, province and district, or type the district name.",
        "ubigeo_guardado": "Location saved",
        "ubigeo_borrado": "Location removed",
        "datos_borrados": "Your chat data was deleted.",
        "suscrito": "Alerts enabled",
        "no_suscrito": "Alerts disabled",
        "avisos": "Your alerts",
        "texto_oficial": "Official text in Spanish",
        "nota_idioma": "This guide is in your language. Legal requirements are shown in Spanish, exactly as published by the entity.",
        "voz_no": "I could not hear your voice note. Please try again or type your question.",
        "espera": "Checking official sources…",
        "error": "I could not complete your request. Please try again.",
        "privacidad": "Privacy: I store your language and, if you agree, your district. I do not store audio. Type /borrar to delete your data.",
        "aceptar": "Type /aceptar to continue. Type /privacidad for details.",
        "regiones": "Available regions",
        "provincias": "Available provinces",
        "distritos": "Available districts",
        "canal": "Official channel",
        "sin_avisos": "You have no alerts.",
    },
}


def textos(idioma: str | None) -> dict[str, str]:
    return TEXTS.get(idioma or "es", TEXTS["es"])


def texto(idioma: str | None, clave: str) -> str:
    return textos(idioma).get(clave, TEXTS["es"].get(clave, clave))
