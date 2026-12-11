# Best practices

Follow these on every task. The task file says what to build. This file says how to build it.

## Working with the human

- Do the named task only, then stop.
- If a check fails, fix that task. Leave later tasks untouched.
- If something in the docs is unclear, stop and ask. Do not guess a new feature.
- Tell the human the commands to run and the result of each check.

## Git

- One task, one commit, after the checks pass.
- Commit message: `Add product list API` style, naming the task result.
- Commit `.env.example` only. Never commit `.env`, `.venv`, `__pycache__`, `node_modules`, or `.next`.
- Never commit Razorpay keys, JWT secrets, passwords, or access tokens.

## API shape

- One FastAPI app, one PostgreSQL database, one base URL.
- Put each area in its own router file once that area exists: catalog, auth, cart, addresses, orders, payments, staff.
- Validate every request body with Pydantic.
- Return JSON. Use the field names in `docs/05-API-CONTRACT.md`.
- Use these status codes: 200 for a read, 201 for a create, 400 for a rule failure, 401 for a bad login, 403 for a customer calling a staff route, 404 for a missing record.
- Error JSON is `{ "detail": "plain sentence" }`.
- Shop rules live in the API. The website and the phone app only display what the API decides. Cutoff time, PIN code, stock, and who may see an order are API checks.

## Data

- Money is integer paise. Convert to rupees only in the UI.
- Primary keys are UUIDs. Timestamps are timezone-aware.
- Passwords are stored as a bcrypt hash. API responses never include `password_hash`.
- A customer reads and edits only their own cart, addresses, and orders. Staff can read every order.
- Checkout writes the order, the order items, and the emptied cart in one database transaction. A failure leaves the cart as it was.
- Copy the address onto the order. A later edit to a saved address must not change old orders.
- Seed data can run twice and still leave six products, not twelve.
- Change the database with an Alembic migration. Do not edit old migration files.

## Website

- Read the API URL from `NEXT_PUBLIC_API_URL`.
- Store the login token in `localStorage` under `veg_token`.
- Send it as `Authorization: Bearer <token>` on protected calls.
- Show a loading state and the API error text. A failed save stays on the form.
- Layout must work at phone width and desktop width.
- Price text is rupees with two decimals. The value sent to the API stays in paise.

## Security

- Read secrets from the environment.
- Hash passwords before saving them.
- Check the Razorpay webhook signature before marking an order paid.
- Allow CORS from the website origin only.
- "Use my current location" runs only after the customer taps that button, and it fills the open form only.

## What stays out

- A second API, microservices, or a second database.
- A new library when the stack doc already names the tool to use.
- Live maps, rider tracking, wallets, coupons, and phone OTP.
- AWS, Terraform, and Kubernetes during the local tasks.
- Flutter before task 12.
- Sample products beyond the six listed in the data model, unless the human asks.
