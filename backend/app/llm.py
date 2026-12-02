"""Cliente del LLM y del transcriptor de voz (Groq, con capa gratuita).

Groq expone una API compatible con OpenAI. Sirve para conversar con Llama y para
transcribir notas de voz con Whisper. Sin GROQ_API_KEY el bot no usa IA.
"""

from __future__ import annotations

import httpx

from .config import GROQ_API_KEY, GROQ_MODEL, GROQ_STT_MODEL

BASE_URL = "https://api.groq.com/openai/v1"


def disponible() -> bool:
    return bool(GROQ_API_KEY)


def conversar(mensajes: list[dict], temperatura: float = 0.3, timeout: float = 60) -> str:
    if not GROQ_API_KEY:
        raise RuntimeError("GROQ_API_KEY no configurada")
    respuesta = httpx.post(
        f"{BASE_URL}/chat/completions",
        headers={"Authorization": f"Bearer {GROQ_API_KEY}"},
        json={"model": GROQ_MODEL, "messages": mensajes, "temperature": temperatura},
        timeout=timeout,
    )
    respuesta.raise_for_status()
    return respuesta.json()["choices"][0]["message"]["content"].strip()


AUDIO_MIME = {
    ".ogg": "audio/ogg",
    ".oga": "audio/ogg",
    ".opus": "audio/ogg",
    ".mp3": "audio/mpeg",
    ".mp4": "audio/mp4",
    ".m4a": "audio/mp4",
    ".wav": "audio/wav",
    ".webm": "audio/webm",
}


def _normalizar_audio(nombre: str) -> tuple[str, str]:
    limpio = (nombre or "nota.ogg").strip() or "nota.ogg"
    base, _, ext = limpio.rpartition(".")
    extension = f".{ext.lower()}" if _ else ".ogg"
    mime = AUDIO_MIME.get(extension, "audio/ogg")
    # Groq Whisper rechaza .oga aunque sea contenedor OGG/Opus estándar de WhatsApp.
    if extension == ".oga":
        limpio = f"{base or 'nota'}.ogg"
    elif not _:
        limpio = f"{limpio}.ogg"
    return limpio, mime


def transcribir(audio: bytes, nombre: str = "nota.ogg", idioma: str = "es") -> str:
    if not GROQ_API_KEY:
        raise RuntimeError("GROQ_API_KEY no configurada")
    archivo, mime = _normalizar_audio(nombre)
    respuesta = httpx.post(
        f"{BASE_URL}/audio/transcriptions",
        headers={"Authorization": f"Bearer {GROQ_API_KEY}"},
        files={"file": (archivo, audio, mime)},
        data={"model": GROQ_STT_MODEL, "language": idioma, "response_format": "json"},
        timeout=90,
    )
    respuesta.raise_for_status()
    return respuesta.json().get("text", "").strip()
