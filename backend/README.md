# Regulatory Pulse API

FastAPI service for regulatory collection, intelligence, and dashboard APIs.

## Local development

1. Copy the root `.env.example` to `.env` and set secure local values.
2. From the repository root, run `docker compose up --build`.
3. Open `http://localhost:8000/docs` for the API documentation.

In development, the login screen authenticates the seeded compliance officer through
`POST /api/v1/auth/development-login`. The endpoint only operates when
`ENVIRONMENT=development` and must remain disabled in production. The default demo
credentials are `compliance.officer@demo-bank.local` / `RegPulse!2026`; override the
password through `DEVELOPMENT_DEMO_PASSWORD`.

`POST /api/v1/ingestion/publications` is the first collection hand-off: it registers
extracted document text, creates versions idempotently by content hash, and writes an
audit event. It is intended for collection agents or analyst tooling, not browser uploads.

For host-based development, run `uv sync --dev`, then `uv run fastapi dev app/main.py`.

Apply the initial schema with `docker compose exec api alembic upgrade head`.
