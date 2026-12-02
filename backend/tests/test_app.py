import os
import re
import tempfile
import uuid
from pathlib import Path

os.environ.setdefault(
    "HDT_DB_PATH", str(Path(tempfile.gettempdir()) / f"hdt_test_{os.getpid()}.db")
)

from fastapi.testclient import TestClient

from app import i18n
from app.config import WAHA_WEBHOOK_TOKEN
from app.main import app

client = TestClient(app)
HEADERS = {"x-hdt-token": WAHA_WEBHOOK_TOKEN} if WAHA_WEBHOOK_TOKEN else {}


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["ok"] is True
    assert response.json()["fuentes"] >= 5


def test_tramites_reales():
    response = client.get("/api/tramites")
    assert response.status_code == 200
    data = response.json()
    dominios = {"www.gob.pe", "www.muniarequipa.gob.pe", "www.osinergmin.gob.pe"}
    assert len(data) >= 5
    assert all(re.match(r"^https://(?:www\.)?[\w.-]+/", item["url"]) for item in data)
    assert all(item["url"].split("/")[2] in dominios for item in data)


def test_ask_con_fuente():
    response = client.post("/api/ask", json={"pregunta": "¿Cómo saco el DNI por primera vez?"})
    assert response.status_code == 200
    data = response.json()
    assert "gob.pe" in data["respuesta"]
    assert data["fuentes"]
    assert data["modo"] in {"extractivo", "openai"}


def test_ask_sin_fuente():
    response = client.post("/api/ask", json={"pregunta": "¿Cómo se fabrica una pizza napolitana en Italia?"})
    assert response.status_code == 200
    assert "No encontré información oficial" in response.json()["respuesta"]


def test_consentimiento_y_arco():
    response = client.post("/api/users/consent", json={"accepted": True, "phone": "987654321"})
    assert response.status_code == 200
    user_id = response.json()["user_id"]

    suscripcion = client.post(
        "/api/alerts/subscribe", json={"user_id": user_id, "tramite_id": "dni"}
    )
    assert suscripcion.status_code == 200

    eliminacion = client.delete(f"/api/users/{user_id}")
    assert eliminacion.status_code == 200
    assert client.get(f"/api/alerts/{user_id}").json() == []


def test_deteccion_cuatro_idiomas():
    assert i18n.detectar_idioma("¿Cómo saco el DNI?") == "es"
    assert i18n.detectar_idioma("kallpa reclamo") == "qu"
    assert i18n.detectar_idioma("munisipyu qillqa") == "ay"
    assert i18n.detectar_idioma("luz bill complaint") == "en"
    assert {item["codigo"] for item in i18n.IDIOMAS} == {"es", "qu", "ay", "en"}


def test_bot_whatsapp_flujo_completo():
    chat_id = f"9999{uuid.uuid4().hex[:8]}@c.us"

    def enviar(mensaje: str, tipo: str = "chat") -> dict:
        respuesta = client.post(
            "/api/whatsapp/reply",
            json={
                "chat_id": chat_id,
                "mensaje": mensaje,
                "message_id": str(uuid.uuid4()),
                "tipo": tipo,
            },
            headers=HEADERS,
        )
        assert respuesta.status_code == 200
        return respuesta.json()

    privacidad = enviar("/privacidad")
    assert "/aceptar" in privacidad["texto"]

    bienvenida = enviar("/aceptar")
    assert bienvenida["accion"] == "aceptar"
    assert "Tramita Fácil" in bienvenida["texto"]

    respuesta = enviar("¿Cómo saco el DNI?")
    assert respuesta["accion"] in {"respuesta", "asistente"}
    assert "gob.pe" in respuesta["texto"]
    assert "consulta:" in respuesta["texto"].lower()

    idioma = enviar("/idioma en")
    assert "Language updated" in idioma["texto"]
    assert "1." not in idioma["texto"]

    voz = enviar("", tipo="voice")
    assert voz["accion"] == "voz"
    assert "type your question" in voz["texto"]

    reinicio = enviar("/reiniciar")
    assert reinicio["accion"] == "reiniciar"
    assert "1." not in reinicio["texto"]

    borrado = enviar("/borrar")
    assert borrado["accion"] == "borrar"

    despues = enviar("¿Cómo saco el DNI?")
    assert despues["accion"] == "consentimiento"


def test_nota_de_voz_oga_con_tipo_chat(monkeypatch):
    from app import llm, main

    capturado = {}

    class RespuestaFalsa:
        content = b"OggS-fake-opus"

        def raise_for_status(self):
            return None

    def fake_get(url, headers=None, timeout=None):
        capturado["download_url"] = url
        return RespuestaFalsa()

    def fake_post(url, headers=None, files=None, data=None, json=None, timeout=None):
        if "/audio/transcriptions" in url:
            capturado["stt_file"] = files["file"][0]
            capturado["stt_mime"] = files["file"][2]

            class SttResp:
                def raise_for_status(self):
                    return None

                def json(self):
                    return {"text": "¿Cómo saco el DNI?"}

            return SttResp()
        raise RuntimeError("offline en test")

    monkeypatch.setattr(main, "WAHA_URL", "http://waha:3000")
    monkeypatch.setattr(llm, "GROQ_API_KEY", "test-key")
    monkeypatch.setattr(main.httpx, "get", fake_get)
    monkeypatch.setattr(llm.httpx, "post", fake_post)

    chat_id = f"9666{uuid.uuid4().hex[:8]}@c.us"
    client.post(
        "/api/whatsapp/reply",
        json={"chat_id": chat_id, "mensaje": "/aceptar", "message_id": str(uuid.uuid4())},
        headers=HEADERS,
    )
    respuesta = client.post(
        "/api/whatsapp/reply",
        json={
            "chat_id": chat_id,
            "mensaje": "",
            "message_id": str(uuid.uuid4()),
            "tipo": "chat",
            "media_url": "http://localhost:3000/api/files/default/ABC123.oga",
        },
        headers=HEADERS,
    )
    assert respuesta.status_code == 200
    datos = respuesta.json()
    assert capturado["download_url"] == "http://waha:3000/api/files/default/ABC123.oga"
    assert capturado["stt_file"] == "ABC123.ogg"
    assert capturado["stt_mime"] == "audio/ogg"
    assert datos["accion"] in {"respuesta", "asistente"}
    assert "gob.pe" in datos["texto"]


def test_idempotencia_whatsapp():
    chat_id = f"9888{uuid.uuid4().hex[:8]}@c.us"
    message_id = str(uuid.uuid4())
    cuerpo = {"chat_id": chat_id, "mensaje": "/menu", "message_id": message_id}

    primero = client.post("/api/whatsapp/reply", json=cuerpo, headers=HEADERS).json()
    segundo = client.post("/api/whatsapp/reply", json=cuerpo, headers=HEADERS).json()

    assert primero["duplicado"] is False
    assert segundo["duplicado"] is True
    assert segundo["texto"] == ""
