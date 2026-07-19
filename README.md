# Hackathon-2026

This repository contains the source code for a full-stack application composed of a **React Frontend** (`my-app`) and a **FastAPI Backend** (`my-app/backend`).

Below is the list of required software and tools that need to be installed, followed by setup instructions for local development.

---

## Required Software & System Dependencies

To run this application locally, you will need to install the following software based on your preferred setup method:

### 1. Essential Development Tools (All Environments)
*   **Git**: For version control.
*   **Node.js**: Recommended version: **LTS (v18, v20, or v22)**.
    *   Used to run the React frontend.
*   **npm**: Comes bundled with Node.js.
    *   Used to manage frontend dependencies and run commands.

### 2. Option A: Containerized Development (Recommended)
This is the easiest way to run the backend and all services without installing database engines natively.
*   **Docker Desktop** (or Docker Engine with Docker Compose v2+).
    *   Docker Compose manages and runs the FastAPI backend container and the supporting service infrastructure defined in [compose.yaml](file:///Users/pritampatel/Hackathon-2026/my-app/compose.yaml).

### 3. Option B: Native Host-based Development
If you prefer running the python application and dependencies natively on your local system without Docker:
*   **Python**: Version **`>=3.12, <3.15`** (specifically targeted to `Python 3.13`).
*   **`uv`**: A fast Python package installer and resolver.
    *   Used for virtual environment creation and package synchronization (`uv sync --dev`).
*   **PostgreSQL 17** with the [**pgvector**](https://github.com/pgvector/pgvector) extension.
    *   The database service must support vector extensions.
*   **Redis 7**: Used for caching and broker tasks.
*   **MinIO**: An S3-compatible local object storage server.

---

## Setup & Running Instructions

### 1. Configure Environment Variables
Copy the template `.env.example` inside the `my-app` directory to `.env`:
```bash
cp my-app/.env.example my-app/.env
```
Open [my-app/.env](file:///Users/pritampatel/Hackathon-2026/my-app/.env) and update any placeholder credentials as needed.

### 2. Run Backend & Core Services (Docker Compose)
Navigate to the `my-app` directory and start all services via Docker Compose:
```bash
cd my-app
docker compose up --build
```
This will automatically launch:
*   **FastAPI API Server**: `http://localhost:8000` (Swagger UI documentation available at `http://localhost:8000/docs`)
*   **PostgreSQL Vector DB**: Port `5432`
*   **Redis Server**: Port `6379`
*   **MinIO S3 Console**: `http://localhost:9001` (Service at `http://localhost:9000`)

*Note: Database migrations are applied automatically during container startup.*

### 3. Run Frontend App (Local)
In a separate terminal tab/window:
```bash
cd my-app
npm install
npm start
```
This will open the React app at `http://localhost:3000` in your web browser.