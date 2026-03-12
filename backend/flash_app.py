from __future__ import annotations

import tempfile
from pathlib import Path
from typing import Any, Dict
from uuid import uuid4

from runpod_flash import Endpoint, GpuGroup
from dotenv import load_dotenv

from content_policy import POLICY_HINTS, check_prompt
from inference.pipeline import ModelPipeline
from inference.utils import size_for_ratio
from storage import upload_file

load_dotenv(Path(__file__).resolve().parent / ".env")

PIPELINE = ModelPipeline()
FPS = 12


@Endpoint(name="lovelynsfw-infer", gpu=GpuGroup.ANY, workers=1)
def run_inference(
    prompt: str,
    duration_seconds: int = 5,
    aspect_ratio: str = "1:1",
    seed: int | None = None,
) -> Dict[str, Any]:
    policy = check_prompt(prompt)
    if not policy.ok:
        return {
            "error": "prompt_rejected",
            "reason": policy.reason,
            "policy": POLICY_HINTS,
        }

    width, height = size_for_ratio(aspect_ratio)
    job_id = str(uuid4())

    try:
        with tempfile.TemporaryDirectory() as tmp_dir:
            tmp_path = Path(tmp_dir)
            image_path = tmp_path / f"{job_id}.png"
            video_path = tmp_path / f"{job_id}.mp4"

            image = PIPELINE.generate_image(prompt, width, height, seed)
            image.save(image_path)

            PIPELINE.generate_video(
                prompt=prompt,
                init_image=image,
                width=width,
                height=height,
                duration_seconds=duration_seconds,
                fps=FPS,
                output_path=video_path,
            )

            image_url = upload_file(image_path, f"images/{job_id}.png")
            video_url = upload_file(video_path, f"videos/{job_id}.mp4")

        return {
            "status": "ok",
            "mode": "text_to_image_to_video",
            "model_image": "kandinsky-3",
            "model_video": "ltx-2b-distilled",
            "duration_seconds": duration_seconds,
            "aspect_ratio": aspect_ratio,
            "image_url": image_url,
            "video_url": video_url,
        }
    except Exception as exc:
        return {"error": "inference_failed", "message": str(exc)}
