# Veg shop

## Local URLs

- API: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`
- Website: `http://localhost:3000`
- PostgreSQL: `localhost:5432`, database `vegshop`, user `veg`, password from `.env`
- Redis: `localhost:6379`

Build tasks live in docs/tasks. Do one task at a time.

## Local database

```bash
docker compose up -d
docker compose ps
```

## API

```bash
cd apps/api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

On macOS or Linux the activate command is `source .venv/bin/activate`.

## Website

```bash
cd apps/web
npm run dev
```
