# Task 05 — Product APIs

Read `docs/05-API-CONTRACT.md`. Do only the catalog routes.

## Build

- `GET /departments`
- `GET /products` with `department`, `q`, and `featured`
- `GET /products/{id}`
- Search must match `name` and `local_name`, case-insensitive.
- Response fields must match the contract. Do not return SQLAlchemy objects directly if they leak `password_hash` or extra columns. These routes have no user fields.

## Checks

- `GET /products` returns 6 products.
- `GET /products?featured=true` returns Tomato, Onion, and Dosa batter.
- `GET /products?department=batter` returns two batters.
- `GET /products?q=maavu` returns the two batters.
- An unknown id returns 404.
- No cart, login, or website files yet.

## Stop

Commit, then task 06.
