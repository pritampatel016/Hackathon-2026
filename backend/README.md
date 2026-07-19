# Regulatory Pulse API

FastAPI service for regulatory collection, intelligence, and dashboard APIs.

## Local development

1. Copy the root `.env.example` to `.env` and set secure local values.
2. From the repository root, run `docker compose up --build`.
3. Open `http://localhost:8000/docs` for the API documentation.

For host-based development, run `uv sync --dev`, then `uv run fastapi dev app/main.py`.

Apply the initial schema with `docker compose exec api alembic upgrade head`.
