from __future__ import annotations

import json
import sqlite3
from pathlib import Path
from typing import Any, Dict, Optional


class JobStore:
    def __init__(self, db_path: Path) -> None:
        db_path.parent.mkdir(parents=True, exist_ok=True)
        self._conn = sqlite3.connect(str(db_path), check_same_thread=False)
        self._conn.row_factory = sqlite3.Row
        self._init_schema()

    def _init_schema(self) -> None:
        self._conn.execute(
            """
            CREATE TABLE IF NOT EXISTS jobs (
                job_id TEXT PRIMARY KEY,
                status TEXT NOT NULL,
                created_at TEXT NOT NULL,
                prompt TEXT NOT NULL,
                duration_seconds INTEGER NOT NULL,
                aspect_ratio TEXT NOT NULL,
                seed INTEGER,
                runpod_job_id TEXT,
                result_json TEXT,
                runpod_json TEXT
            )
            """
        )
        self._conn.commit()

    def create_job(self, job: Dict[str, Any]) -> None:
        self._conn.execute(
            """
            INSERT INTO jobs (
                job_id, status, created_at, prompt, duration_seconds, aspect_ratio, seed, runpod_job_id, result_json, runpod_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                job["job_id"],
                job["status"],
                job["created_at"],
                job["prompt"],
                job["duration_seconds"],
                job["aspect_ratio"],
                job.get("seed"),
                job.get("runpod_job_id"),
                _to_json(job.get("result")),
                _to_json(job.get("runpod")),
            ),
        )
        self._conn.commit()

    def get_job(self, job_id: str) -> Optional[Dict[str, Any]]:
        row = self._conn.execute("SELECT * FROM jobs WHERE job_id = ?", (job_id,)).fetchone()
        if not row:
            return None
        return _row_to_job(row)

    def update_job(self, job_id: str, updates: Dict[str, Any]) -> None:
        if not updates:
            return
        fields = []
        values = []
        for key, value in updates.items():
            if key in ("result", "runpod"):
                fields.append(f"{key}_json = ?")
                values.append(_to_json(value))
            else:
                fields.append(f"{key} = ?")
                values.append(value)
        values.append(job_id)
        sql = f"UPDATE jobs SET {', '.join(fields)} WHERE job_id = ?"
        self._conn.execute(sql, tuple(values))
        self._conn.commit()


def _to_json(value: Any) -> Optional[str]:
    if value is None:
        return None
    return json.dumps(value)


def _row_to_job(row: sqlite3.Row) -> Dict[str, Any]:
    job = dict(row)
    job["result"] = json.loads(job["result_json"]) if job.get("result_json") else None
    job["runpod"] = json.loads(job["runpod_json"]) if job.get("runpod_json") else None
    job.pop("result_json", None)
    job.pop("runpod_json", None)
    return job