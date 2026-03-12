from __future__ import annotations

import os
from pathlib import Path
from typing import Optional

import boto3


def _content_type(path: Path) -> str:
    ext = path.suffix.lower()
    if ext == ".png":
        return "image/png"
    if ext == ".jpg" or ext == ".jpeg":
        return "image/jpeg"
    if ext == ".mp4":
        return "video/mp4"
    return "application/octet-stream"


def upload_file(path: Path, key: str) -> str:
    endpoint = os.getenv("S3_ENDPOINT")
    bucket = os.getenv("S3_BUCKET")
    access_key = os.getenv("S3_ACCESS_KEY")
    secret_key = os.getenv("S3_SECRET_KEY")
    region = os.getenv("S3_REGION", "us-east-1")
    public_prefix = os.getenv("S3_PUBLIC_URL_PREFIX")

    if not endpoint or not bucket or not access_key or not secret_key:
        raise RuntimeError("S3 is not configured. Set S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY, S3_SECRET_KEY.")

    s3 = boto3.client(
        "s3",
        endpoint_url=endpoint,
        aws_access_key_id=access_key,
        aws_secret_access_key=secret_key,
        region_name=region,
    )

    s3.upload_file(
        str(path),
        bucket,
        key,
        ExtraArgs={"ContentType": _content_type(path)},
    )

    if public_prefix:
        return f"{public_prefix.rstrip('/')}/{key}"

    return s3.generate_presigned_url(
        "get_object",
        Params={"Bucket": bucket, "Key": key},
        ExpiresIn=3600,
    )