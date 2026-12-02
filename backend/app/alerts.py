"""Detección de cambios en las fuentes y avisos para usuarios suscritos."""

from __future__ import annotations

import threading
import time
from datetime import datetime, timezone

from .config import ALERT_INTERVAL_SECONDS
from .scraper import chunk_text, fetch_text, hash_text
from .store import db, load_corpus, save_corpus


def check_updates() -> list[str]:
    records = load_corpus()
    changes: list[str] = []
    now = datetime.now(timezone.utc).isoformat()

    for record in records:
        try:
            text = fetch_text(record["url"])
        except Exception:
            continue

        nuevo_hash = hash_text(text)
        if nuevo_hash == record.get("content_hash"):
            continue

        record["content_hash_anterior"] = record.get("content_hash")
        record["content_hash"] = nuevo_hash
        record["texto"] = text
        record["chunks"] = chunk_text(text)
        record["fetched_at"] = now
        changes.append(record["id"])

        with db() as connection:
            usuarios = connection.execute(
                "SELECT user_id FROM subscriptions WHERE tramite_id = ?", (record["id"],)
            ).fetchall()
            mensaje = f"La información oficial de «{record['titulo']}» cambió. Revisa la fuente: {record['url']}"
            for usuario in usuarios:
                connection.execute(
                    "INSERT INTO alerts (user_id, tramite_id, message, created_at) VALUES (?, ?, ?, ?)",
                    (usuario["user_id"], record["id"], mensaje, now),
                )

    if changes:
        save_corpus(records)
    return changes


def start_worker() -> None:
    def loop() -> None:
        while True:
            time.sleep(max(ALERT_INTERVAL_SECONDS, 60))
            try:
                check_updates()
            except Exception:
                pass

    threading.Thread(target=loop, daemon=True, name="hdt-alerts").start()
