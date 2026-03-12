from __future__ import annotations

import os
from datetime import datetime
from pathlib import Path
from typing import Any, Dict
from uuid import uuid4

import requests
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from content_policy import POLICY_HINTS, check_prompt
from db import JobStore

BASE_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = Path(__file__).resolve().parent
WEB_DIR = BASE_DIR / "web"
DB = JobStore(BASE_DIR / "data" / "jobs.db")

load_dotenv(BACKEND_DIR / ".env")

app = FastAPI(title="LovelyNSFW MVP", version="0.1.0")

app.mount("/static", StaticFiles(directory=WEB_DIR), name="static")


class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=5, max_length=2000)
    duration_seconds: int = Field(ge=3, le=12)
    aspect_ratio: str = Field(pattern=r"^(1:1|16:9|9:16|4:3|3:4)$")
    seed: int | None = Field(default=None, ge=0, le=2_147_483_647)


class GenerateResponse(BaseModel):
    job_id: str
    status: str


def _runpod_configured() -> bool:
    return bool(os.getenv("RUNPOD_ENDPOINT_ID") and os.getenv("RUNPOD_API_KEY"))


def _submit_runpod_job(payload: Dict[str, Any]) -> str | None:
    endpoint_id = os.getenv("RUNPOD_ENDPOINT_ID")
    api_key = os.getenv("RUNPOD_API_KEY")
    if not endpoint_id or not api_key:
        return None

    # RunPod Serverless endpoint API
    url = f"https://api.runpod.ai/v2/{endpoint_id}/run"
    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
    resp = requests.post(url, json={"input": payload}, headers=headers, timeout=30)
    if resp.status_code >= 300:
        raise HTTPException(
            status_code=502,
            detail={
                "code": "runpod_error",
                "message": "Failed to submit job to RunPod.",
                "details": resp.text[:500],
            },
        )
    data = resp.json()
    return data.get("id")

def _get_runpod_status(runpod_job_id: str) -> Dict[str, Any] | None:
    endpoint_id = os.getenv("RUNPOD_ENDPOINT_ID")
    api_key = os.getenv("RUNPOD_API_KEY")
    if not endpoint_id or not api_key:
        return None

    url = f"https://api.runpod.ai/v2/{endpoint_id}/status/{runpod_job_id}"
    headers = {"Authorization": f"Bearer {api_key}"}
    resp = requests.get(url, headers=headers, timeout=30)
    if resp.status_code >= 300:
        return {"status": "unknown", "error": resp.text[:500]}
    return resp.json()

@app.get("/", include_in_schema=False)
def index() -> FileResponse:
    return FileResponse(WEB_DIR / "index.html")


@app.get("/api/health")
def health() -> Dict[str, str]:
    return {"status": "ok"}


@app.get("/api/policy")
def policy() -> Dict[str, str]:
    return {"policy": POLICY_HINTS}


@app.post("/api/generate", response_model=GenerateResponse)
def generate(req: GenerateRequest) -> GenerateResponse:
    policy = check_prompt(req.prompt)
    if not policy.ok:
        raise HTTPException(
            status_code=400,
            detail={"code": "prompt_rejected", "reason": policy.reason, "policy": POLICY_HINTS},
        )

    job_id = str(uuid4())

    payload = {
        "prompt": req.prompt,
        "duration_seconds": req.duration_seconds,
        "aspect_ratio": req.aspect_ratio,
        "seed": req.seed,
        "mode": "text_to_image_to_video",
        "model_image": "kandinsky-3",
        "model_video": "ltx-2b-distilled",
    }

    runpod_job_id = None
    if _runpod_configured():
        runpod_job_id = _submit_runpod_job(payload)

    job = {
        "job_id": job_id,
        "status": "queued",
        "created_at": datetime.utcnow().isoformat() + "Z",
        "prompt": req.prompt,
        "duration_seconds": req.duration_seconds,
        "aspect_ratio": req.aspect_ratio,
        "seed": req.seed,
        "runpod_job_id": runpod_job_id,
        "result": None,
    }
    DB.create_job(job)

    return GenerateResponse(job_id=job_id, status="queued")


@app.get("/api/job/{job_id}")
def job_status(job_id: str) -> JSONResponse:
    job = DB.get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail={"code": "not_found"})
    if job.get("runpod_job_id") and _runpod_configured():
        job["runpod"] = _get_runpod_status(job["runpod_job_id"])
        if job["runpod"] is not None:
            DB.update_job(job_id, {"runpod": job["runpod"]})
            output = job["runpod"].get("output") if isinstance(job["runpod"], dict) else None
            if output and not job.get("result"):
                DB.update_job(job_id, {"result": output, "status": "completed"})
                job = DB.get_job(job_id) or job
    return JSONResponse(job)
