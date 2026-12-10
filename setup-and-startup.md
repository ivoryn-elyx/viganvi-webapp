# Viganvi — Setup and Startup Guide

Use this guide to set up **Viganvi** from scratch on a new computer, or to start everything back up after closing/reopening your laptop.

---

## Daily Startup (after closing & reopening your laptop)

1. **Open Docker Desktop** and wait until it says it is running.
2. **Start the database and Redis** (from the repo root `viganvi-webapp`):
   ```powershell
   docker compose up -d
   docker compose ps
   ```
   Verify both `postgres` (port `5432`) and `redis` (port `6379`) show status `Up`.

3. **Start the API** (Terminal 1, from `apps/api`):
   - **Windows PowerShell:**
     ```powershell
     cd apps/api
     .\.venv\Scripts\Activate.ps1
     uvicorn app.main:app --reload --port 8000
     ```
   - **macOS / Linux:**
     ```bash
     cd apps/api
     source .venv/bin/activate
     uvicorn app.main:app --reload --port 8000
     ```
   *(If you just pulled new changes with database updates, run `alembic upgrade head` before starting `uvicorn`.)*

4. **Start the Website** (Terminal 2, from `apps/web`):
   - **Windows PowerShell:**
     ```powershell
     cd apps/web
     npm.cmd run dev
     ```
   - **macOS / Linux (or Windows Command Prompt):**
     ```bash
     cd apps/web
     npm run dev
     ```

5. **Open in your browser:**
   - Website: http://localhost:3000
   - API health check: http://localhost:8000/health
   - API interactive docs: http://localhost:8000/docs

---

## Stopping for the Day

1. Press `Ctrl + C` in the Website terminal and the API terminal.
2. *(Optional)* Pause the Docker containers without deleting your data:
   ```powershell
   docker compose stop
   ```
   > **Note:** Do **not** run `docker compose down -v` unless you want to erase all local database tables and data.

---

## First-Time Setup on a New Computer

### Prerequisites
Install these before starting:
- **Git**
- **Docker Desktop**
- **Python 3.12**
- **Node.js** (includes `npm`)

### 1. Clone the repository
```powershell
git clone <your-repo-url>
cd viganvi-webapp
```

### 2. Start PostgreSQL and Redis
Make sure Docker Desktop is running, then run:
```powershell
docker compose up -d
docker compose ps
```

### 3. Set up the API (`apps/api`)
1. Copy `.env.example` to `apps/api/.env` (never commit `.env` to git):
   - **Windows PowerShell:**
     ```powershell
     Copy-Item .env.example apps\api\.env
     ```
   - **macOS / Linux:**
     ```bash
     cp .env.example apps/api/.env
     ```
   *(You can edit `apps/api/.env` to change local passwords if needed.)*

2. Create a Python 3.12 virtual environment and install dependencies:
   - **Windows PowerShell:**
     ```powershell
     cd apps/api
     py -3.12 -m venv .venv
     .\.venv\Scripts\Activate.ps1
     pip install -r requirements.txt
     ```
   - **macOS / Linux:**
     ```bash
     cd apps/api
     python3.12 -m venv .venv
     source .venv/bin/activate
     pip install -r requirements.txt
     ```

3. Create all database tables and load seed data:
   ```powershell
   alembic upgrade head
   python -m app.seed
   ```
   *(Running `python -m app.seed` more than once is safe and will not create duplicate rows.)*

4. Start the API:
   ```powershell
   uvicorn app.main:app --reload --port 8000
   ```

### 4. Set up the Website (`apps/web`)
Open a second terminal at the repo root:
```powershell
cd apps/web
npm.cmd install
npm.cmd run dev
```
*(Use `npm install` and `npm run dev` on macOS/Linux or Windows Command Prompt.)*

By default, the website connects to `http://localhost:8000`. If you want to override it, create `apps/web/.env.local` with:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Quick Troubleshooting (Windows)

- **`npm.ps1 cannot be loaded because running scripts is disabled`:**
  Use `npm.cmd` instead of `npm` in PowerShell (for example, `npm.cmd install` and `npm.cmd run dev`).
- **`.venv\Scripts\Activate.ps1` blocked by execution policy:**
  Either run `.\.venv\Scripts\activate.bat` in Command Prompt, or run tools directly without activating:
  ```powershell
  .\.venv\Scripts\uvicorn.exe app.main:app --reload --port 8000
  ```
- **Wrong Python version when creating `.venv`:**
  If a newer Python (such as 3.15) is your default `python`, use `py -3.12 -m venv .venv` so all packages use Python 3.12.
- **Database connection failed (`localhost:5432`):**
  Make sure Docker Desktop is running and `docker compose up -d` has started `postgres`.
