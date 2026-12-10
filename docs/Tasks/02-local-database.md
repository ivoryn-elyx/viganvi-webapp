# Task 02 — Local database

Read the stack doc. Do only this task.

## Create `docker-compose.yml`

Services:

- `postgres` image `postgres:16`, database `vegshop`, user `veg`, password `veg`, port `5432:5432`, volume `veg_pg`.
- `redis` image `redis:7`, port `6379:6379`.

Add a short "Local database" section to `README.md`:

```bash
docker compose up -d
docker compose ps
```

## Checks

- `docker compose up -d` succeeds.
- `docker compose ps` shows postgres and redis running.
- No API code yet.

## Stop

Commit, then task 03.
