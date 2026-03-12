from __future__ import annotations

from typing import Tuple

ASPECT_SIZE = {
    "1:1": (512, 512),
    "16:9": (704, 384),
    "9:16": (384, 704),
    "4:3": (640, 480),
    "3:4": (480, 640),
}


def size_for_ratio(aspect_ratio: str) -> Tuple[int, int]:
    return ASPECT_SIZE.get(aspect_ratio, (512, 512))


def frames_for_duration(duration_seconds: int, fps: int = 12) -> int:
    frames = max(12, duration_seconds * fps)
    # LTX prefers 8n+1 frames
    if (frames - 1) % 8 != 0:
        frames = frames + (8 - ((frames - 1) % 8))
    return frames