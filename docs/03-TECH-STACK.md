# Tech stack

Use these tools. Do not swap them for another framework.

| Layer | Tool |
|---|---|
| API language | Python 3.12 |
| API | FastAPI, Pydantic v2, Uvicorn |
| Database library | SQLAlchemy 2 and Alembic |
| Database driver | psycopg (the v3 package, imported as `psycopg`) |
| Database | PostgreSQL 16, in Docker on the laptop |
| Queue / OTP later | Redis 7, in Docker. Do not use it before the task that needs it |
| Website and staff desk | Next.js (App Router), React, TypeScript, Tailwind CSS |
| Phone app | Flutter and Dart. Do not create this project before task 12 |
| Money | Integer paise in PostgreSQL and JSON |
| Auth | JWT bearer tokens, password hash with `pwdlib` or `passlib` using bcrypt |
| Local passwords | Loaded from `.env`, never hardcoded in Python or TypeScript |
| Photos in version 1 | A normal image URL string on the product. File upload to S3 comes after the first order works |
| Payments | Razorpay test keys, only in the Razorpay task |
| Maps | A `https://www.google.com/maps/...` link. No Google Maps SDK and no maps API key |
| Containers | Docker Compose for PostgreSQL and Redis only. The API and website run on the laptop, not in AWS |

## Local URLs

- API: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`
- Website: `http://localhost:3000`
- PostgreSQL: `localhost:5432`, database `vegshop`, user `veg`, password from `.env`
- Redis: `localhost:6379`

## Environment variable names

```
DATABASE_URL=postgresql+psycopg://veg:veg@localhost:5432/vegshop
REDIS_URL=redis://localhost:6379/0
JWT_SECRET=change-me-local-only
JWT_EXPIRE_MINUTES=10080
CORS_ORIGINS=http://localhost:3000
DEV_STAFF_PHONE=9000000001
DEV_STAFF_PASSWORD=change-me-staff
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## One API

Use one FastAPI app and one PostgreSQL database. The website and the phone app both call that same API. Do not split the shop into microservices, separate auth/catalog/order services, or extra databases.

10,000 users still fits this shape. Growth means a larger task size or a second copy of the same API, not a rewrite.

Inside `apps/api/app/`, keep one file per area once the routes exist:

```
apps/api/app/
  main.py
  models/
  routers/
    catalog.py
    auth.py
    cart.py
    addresses.py
    orders.py
    payments.py
    staff.py
```

A notification sender may run later as a second process from this same code. It is not a separate service with its own database.

## Repo folders

```
apps/api/         Python FastAPI, the only API
apps/web/         Next.js website and staff desk
apps/mobile/      Flutter, created in task 12
docs/             These instruction files
docker-compose.yml
.env.example
.gitignore
README.md
```

AWS is a later deployment of these same two apps. Do not add Terraform or AWS accounts during the local build tasks.
