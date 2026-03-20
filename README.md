# testfullstack

A dummy full-stack project connecting a **SolidJS** frontend with a **FastAPI** backend and a **SQLite** database.

## Stack

| Layer    | Technology                  |
|----------|-----------------------------|
| Frontend | SolidJS + Vite (TypeScript) |
| Backend  | FastAPI + Uvicorn (Python)  |
| Database | SQLite via SQLAlchemy ORM   |

## Features

- List, add and delete **items** stored in the database
- FastAPI CRUD REST API (`GET /items`, `POST /items`, `DELETE /items/{id}`)
- SolidJS reactive UI with Vite dev-server proxy to the backend

## Quick Start

### With Docker Compose (recommended)

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API docs: http://localhost:8000/docs

### Manual

**Backend**

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend** (in a separate terminal)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.
