# LovelyNSFW MVP

Minimal MVP for a fictional-adult-only generator with an 18+ age gate, prompt policy enforcement, and a text-to-image-to-video pipeline stub.

## What is included
- 18+ age gate before any interaction
- Prompt policy enforcement (no real persons, no minors, no face swaps, no clothing removal)
- Free starter pack (1 image + 1 video @ 5s)
- Serverless GPU-ready API stub for RunPod
- Bilingual UI (EN/AR)

## Run locally

### Backend
```powershell
cd backend
copy .env.example .env
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app:app --reload
```

Open `http://127.0.0.1:8000`.

### RunPod (optional)
Set the environment variables to connect to a RunPod Serverless endpoint:

```powershell
$env:RUNPOD_ENDPOINT_ID = "your_endpoint_id"
$env:RUNPOD_API_KEY = "your_api_key"
```

The backend will submit jobs to the endpoint when configured. Otherwise it will return a queued job locally.

### RunPod Flash (recommended for MVP)
Flash runs serverless GPU code without a Docker build, ideal for a fast MVP.

```powershell
cd backend
copy .env.example .env
pip install -r requirements.flash.txt
flash run flash_app.py
```

Deploy the Flash endpoint:

```powershell
flash deploy flash_app.py
```

Flash uses `flash_app.py` in `backend` and returns a simple JSON payload to confirm connectivity. Model inference is a follow-up step.

### Storage (required for real outputs)
Configure S3-compatible storage so the worker can upload image/video results:

```powershell
$env:S3_ENDPOINT = "https://your-s3-endpoint"
$env:S3_BUCKET = "your-bucket"
$env:S3_ACCESS_KEY = "your-access-key"
$env:S3_SECRET_KEY = "your-secret-key"
$env:S3_REGION = "us-east-1"
# Optional: public URL prefix for direct links
$env:S3_PUBLIC_URL_PREFIX = "https://cdn.yourdomain.com"
```

## Models (Flash worker)
The Flash worker uses:
- Kandinsky-3 for text-to-image
- LTX-Video for image-to-video

These models require GPU and large dependencies. Expect a long first start while weights are downloaded.

### Database (jobs)
Jobs are stored in a local SQLite file at `backend/data/jobs.db`.

## Content policy (summary)
Allowed: fictional adult characters only.
Not allowed: real persons, minors, face swaps, clothing removal, or non-consensual content.

## Notes
- This MVP does not include payment processing.
- The free pack is enforced client-side only and is intended as a demo gate.
