# Task 04 — Tables and seed data

Read `docs/04-DATA-MODEL.md`. Do only this task.

## Build

- Add SQLAlchemy 2, Alembic, and psycopg to `apps/api/requirements.txt`.
- Read `DATABASE_URL` from the environment. Copy `.env.example` to `apps/api/.env` for local use and keep `.env` gitignored.
- Create every table in the data model.
- Add the first Alembic migration and apply it to the local database.
- Seed departments, the six products, two PIN codes, two delivery slots, and the staff user.
- Password for the staff user comes from `DEV_STAFF_PASSWORD`. Store only the hash.
- Seeding twice must not duplicate rows.

## Checks

- The database has 6 products, 3 departments, 2 PIN codes, 2 slots, and 1 staff user.
- Restarting the API and running the seed again still shows 6 products.
- `GET /health` still returns ok.

## Stop

Commit, then task 05.
