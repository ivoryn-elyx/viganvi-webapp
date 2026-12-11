# Instructions for the coding AI

You are writing a small grocery ordering shop. The human is new to coding. Follow these rules on every task.

## Read first

- `docs/02-PRODUCT-RULES.md`
- `docs/03-TECH-STACK.md`
- `docs/04-DATA-MODEL.md`
- `docs/05-API-CONTRACT.md`
- `docs/08-BEST-PRACTICES.md`
- The one task file the human names, for example `docs/tasks/01-repo-skeleton.md`

## How to work

- Do only that task. Do not start the next task.
- Use the file names, field names, and status words exactly as written in the docs.
- Money is an integer number of paise. ₹40 is `4000`. Never store money as a float.
- Order status words are only `placed`, `dispatched`, `delivered`, `cancelled`.
- Payment status words are only `unpaid` and `paid`.
- Keep one open cart per user.
- A customer may have many addresses. Copy the chosen address onto the order at checkout. Later edits to the saved address must not change old orders.
- Save `latitude` and `longitude` only when the customer provides them. Never overwrite an address with GPS unless the task says the customer tapped "Use my current location".
- Version 1 has no live map, no rider tracking, and no in-app navigation. Delivery opens a normal Google Maps link.
- Use one FastAPI app and one PostgreSQL database. Do not add microservices or a second API.
- Do not add AWS, Kubernetes, Flutter, payment, or WhatsApp until the task file for that work is the one you were given.
- Do not put real passwords, Razorpay keys, or tokens in git. Use `.env` and commit only `.env.example`.
- After coding, run the checks in the task file and fix failures before you stop.

## When you finish

Reply with:

1. Which task you completed.
2. Files created or changed.
3. Commands the human should run.
4. The result of each check in the task file.
