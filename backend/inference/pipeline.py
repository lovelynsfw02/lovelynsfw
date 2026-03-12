from __future__ import annotations

from pathlib import Path
from typing import Optional

import torch
from diffusers import Kandinsky3Pipeline, LTXPipeline
from diffusers.utils import export_to_video
from PIL import Image

from .utils import frames_for_duration


class ModelPipeline:
    def __init__(self) -> None:
        self._kandinsky: Optional[Kandinsky3Pipeline] = None
        self._ltx: Optional[LTXPipeline] = None

    def _load_kandinsky(self) -> Kandinsky3Pipeline:
        if self._kandinsky is None:
            pipe = Kandinsky3Pipeline.from_pretrained(
                "kandinsky-community/kandinsky-3",
                variant="fp16",
                torch_dtype=torch.float16,
            )
            if torch.cuda.is_available():
                pipe.enable_model_cpu_offload()
            else:
                pipe.to("cpu")
            self._kandinsky = pipe
        return self._kandinsky

    def _load_ltx(self) -> LTXPipeline:
        if self._ltx is None:
            pipe = LTXPipeline.from_pretrained(
                "Lightricks/LTX-Video",
                torch_dtype=torch.bfloat16,
            )
            if torch.cuda.is_available():
                pipe.enable_model_cpu_offload()
            else:
                pipe.to("cpu")
            self._ltx = pipe
        return self._ltx

    def generate_image(
        self,
        prompt: str,
        width: int,
        height: int,
        seed: Optional[int],
    ) -> Image.Image:
        pipe = self._load_kandinsky()
        generator = None
        if seed is not None:
            device = "cuda" if torch.cuda.is_available() else "cpu"
            generator = torch.Generator(device=device).manual_seed(seed)
        result = pipe(prompt=prompt, height=height, width=width, generator=generator)
        return result.images[0]

    def generate_video(
        self,
        prompt: str,
        init_image: Image.Image,
        width: int,
        height: int,
        duration_seconds: int,
        fps: int,
        output_path: Path,
    ) -> Path:
        pipe = self._load_ltx()
        num_frames = frames_for_duration(duration_seconds, fps=fps)
        result = pipe(
            prompt=prompt,
            image=init_image,
            height=height,
            width=width,
            num_frames=num_frames,
        )
        frames = result.frames[0]
        export_to_video(frames, str(output_path), fps=fps)
        return output_path