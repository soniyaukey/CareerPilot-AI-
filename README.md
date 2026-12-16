# CareerPilot AI

A compact full-stack career assistant with a React dashboard and FastAPI backend.

## Features

- Responsive career dashboard
- Job search and explainable skill matching
- Resume upload and improvement suggestions
- Mock interview practice
- AI assistant chat interface
- Profile and learning roadmap

## Run locally

### Frontend

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Backend

```bash
py -m venv backend/.venv
backend/.venv/Scripts/python -m pip install -r backend/requirements.txt
backend/.venv/Scripts/python -m uvicorn backend.main:app --reload
```

Open `http://127.0.0.1:8000/docs`.
#

CareerPilot AI is built and running:

App (Frontend): https://3000-i4w61fnohwe708r4knv57-79af01fd2d014b1d.preview.raccoonai.tech

Backend API & Docs: https://8000-i4w61fnohwe708r4knv57-79af01fd2d014b1d.preview.raccoonai.tech/docs (health check at /health)
