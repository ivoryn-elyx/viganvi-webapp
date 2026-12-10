# Task 07 — Accounts, product page, and cart

Read the API contract sections Auth and Cart, and screens 2, 3, and 4. Do only this task.

## API

- `POST /auth/register`
- `POST /auth/login`
- `GET /me`
- Cart routes from the contract
- Reject a quantity below 1 on add
- One cart per user, created the first time they add an item

## Website

- `/register` and `/login`
- Store the token in `localStorage` under the key `veg_token`
- `/products/[id]` with quantity and Add to cart
- `/cart` shows lines and the total for the signed-in user
- A visitor who clicks Add is sent to login, then back

## Checks

- Register a new phone, log in, open Tomato, add quantity 2.
- Cart total is ₹80 (`8000` paise).
- Increase to 3, then remove the line. The cart total is ₹0.
- Wrong password returns 401 and the page says the phone or password is wrong.

## Stop

Commit, then task 08.
