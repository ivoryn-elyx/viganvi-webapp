# Task 03 — API health

Do only this task.

## Create the FastAPI app in `apps/api`

- `requirements.txt` with pinned current versions of `fastapi` and `uvicorn[standard]`.
- `app/main.py` with `GET /health` returning `{ "status": "ok" }`.
- CORS allows `http://localhost:3000`.
- A Python virtual environment inside `apps/api/.venv`. That folder stays gitignored.

README commands:

```bash
cd apps/api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

On macOS or Linux the activate command is `source .venv/bin/activate`.

## Checks

- Open `http://localhost:8000/health` and get `{"status":"ok"}`.
- Open `http://localhost:8000/docs` and see the health route.
- Database tables are still not created.

## Stop

Commit, then task 04.
