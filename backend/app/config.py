import os
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent
BACKEND_DIR = APP_DIR.parent
PROJECT_DIR = BACKEND_DIR.parent


def _cargar_env() -> None:
    """Lee .env sin dependencias adicionales (python-dotenv es opcional)."""
    archivo = PROJECT_DIR / ".env"
    if not archivo.exists():
        return
    for linea in archivo.read_text(encoding="utf-8", errors="replace").splitlines():
        linea = linea.strip()
        if not linea or linea.startswith("#") or "=" not in linea:
            continue
        clave, valor = linea.split("=", 1)
        clave = clave.strip()
        valor = valor.strip().strip('"').strip("'")
        if clave and clave not in os.environ:
            os.environ[clave] = valor


_cargar_env()

DATA_DIR = PROJECT_DIR / "data"
STATIC_DIR = APP_DIR / "static"
DATA_DIR.mkdir(parents=True, exist_ok=True)

CORPUS_PATH = DATA_DIR / "corpus.json"
OFICINAS_PATH = DATA_DIR / "oficinas.json"
UBIGEO_PATH = APP_DIR / "data" / "ubigeo.json"
DB_PATH = Path(os.getenv("HDT_DB_PATH", str(DATA_DIR / "hdt.db")))

USER_AGENT = os.getenv("USER_AGENT", "tramitafacil-asistente/1.0 (+https://www.gob.pe)")
# Algunos portales municipales rechazan agentes personalizados. Para esos
# dominios se usa un agente de navegador y se mantiene la pausa entre descargas.
BROWSER_AGENT = os.getenv(
    "BROWSER_AGENT",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
)
REQUEST_DELAY = float(os.getenv("REQUEST_DELAY", "1.0"))
ALERT_INTERVAL_SECONDS = int(os.getenv("ALERT_INTERVAL_SECONDS", "1800"))

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()
OPENAI_ENABLED = bool(OPENAI_API_KEY)
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
OPENAI_TRANSCRIBE_MODEL = os.getenv("OPENAI_TRANSCRIBE_MODEL", "whisper-1")
OPENAI_TTS_MODEL = os.getenv("OPENAI_TTS_MODEL", "gpt-4o-mini-tts")
OPENAI_TTS_VOICE = os.getenv("OPENAI_TTS_VOICE", "alloy")

GROQ_API_KEY = os.getenv("GROQ_API_KEY", "").strip()
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")
GROQ_STT_MODEL = os.getenv("GROQ_STT_MODEL", "whisper-large-v3-turbo")
LLM_ENABLED = bool(GROQ_API_KEY)

WAHA_URL = os.getenv("WAHA_URL", "").strip().rstrip("/")
WAHA_API_KEY = os.getenv("WAHA_API_KEY", "").strip()
WAHA_SESSION = os.getenv("WAHA_SESSION", "default")
WAHA_WEBHOOK_TOKEN = os.getenv("WAHA_WEBHOOK_TOKEN", "").strip()

# El bot de WhatsApp usa el corpus local y no necesita servicios de pago.
WHATSAPP_MAX_MENSAJE = int(os.getenv("WHATSAPP_MAX_MENSAJE", "3500"))
WHATSAPP_MAX_POR_MINUTO = int(os.getenv("WHATSAPP_MAX_POR_MINUTO", "12"))
