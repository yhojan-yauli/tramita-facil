"""Persistencia del corpus y de los datos mínimos de usuarios."""

from __future__ import annotations

import json
import sqlite3
from contextlib import contextmanager

from .config import CORPUS_PATH, DB_PATH


def save_corpus(records: list[dict]) -> None:
    CORPUS_PATH.write_text(
        json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def load_corpus() -> list[dict]:
    if not CORPUS_PATH.exists():
        return []
    return json.loads(CORPUS_PATH.read_text(encoding="utf-8"))


def connect() -> sqlite3.Connection:
    connection = sqlite3.connect(DB_PATH, check_same_thread=False)
    connection.row_factory = sqlite3.Row
    return connection


@contextmanager
def db():
    connection = connect()
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def init_db() -> None:
    with db() as connection:
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                phone TEXT,
                accepted INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS subscriptions (
                user_id TEXT NOT NULL,
                tramite_id TEXT NOT NULL,
                created_at TEXT NOT NULL,
                PRIMARY KEY (user_id, tramite_id)
            );
            CREATE TABLE IF NOT EXISTS alerts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT NOT NULL,
                tramite_id TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS idx_alerts_user ON alerts(user_id);
            CREATE TABLE IF NOT EXISTS whatsapp_users (
                chat_id TEXT PRIMARY KEY,
                user_id TEXT,
                idioma TEXT NOT NULL DEFAULT 'es',
                ubigeo TEXT,
                dpto TEXT,
                prov TEXT,
                consent_openai INTEGER NOT NULL DEFAULT 0,
                consent_ubigeo INTEGER NOT NULL DEFAULT 0,
                etapa TEXT NOT NULL DEFAULT '',
                accepted INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS whatsapp_messages (
                message_id TEXT PRIMARY KEY,
                chat_id TEXT NOT NULL,
                procesado_en TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS whatsapp_outbox (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                chat_id TEXT NOT NULL,
                texto TEXT NOT NULL,
                intentos INTEGER NOT NULL DEFAULT 0,
                estado TEXT NOT NULL DEFAULT 'pendiente',
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS whatsapp_historial (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                chat_id TEXT NOT NULL,
                rol TEXT NOT NULL,
                contenido TEXT NOT NULL,
                creado_en TEXT NOT NULL
            );
            """
        )
        columnas = {
            fila["name"] for fila in connection.execute("PRAGMA table_info(users)").fetchall()
        }
        if "consent_openai" not in columnas:
            connection.execute(
                "ALTER TABLE users ADD COLUMN consent_openai INTEGER NOT NULL DEFAULT 0"
            )
        if "consent_ubigeo" not in columnas:
            connection.execute("ALTER TABLE users ADD COLUMN consent_ubigeo INTEGER NOT NULL DEFAULT 0")
        if "ubigeo" not in columnas:
            connection.execute("ALTER TABLE users ADD COLUMN ubigeo TEXT")
        columnas_whatsapp = {
            fila["name"]
            for fila in connection.execute("PRAGMA table_info(whatsapp_users)").fetchall()
        }
        if "dpto" not in columnas_whatsapp:
            connection.execute("ALTER TABLE whatsapp_users ADD COLUMN dpto TEXT")
        if "prov" not in columnas_whatsapp:
            connection.execute("ALTER TABLE whatsapp_users ADD COLUMN prov TEXT")
        columnas_alertas = {
            fila["name"]
            for fila in connection.execute("PRAGMA table_info(alerts)").fetchall()
        }
        if "enviado_whatsapp" not in columnas_alertas:
            connection.execute(
                "ALTER TABLE alerts ADD COLUMN enviado_whatsapp INTEGER NOT NULL DEFAULT 0"
            )
