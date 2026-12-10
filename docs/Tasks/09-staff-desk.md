# Task 09 — Staff desk

Read the staff section of the API contract and the staff screen.

## API

- `GET /staff/orders`
- `POST /staff/orders/{id}/status` with the allowed status moves only
- `PATCH /staff/products/{id}` for `is_in_stock` and `is_featured`
- A customer token receives 403 on these routes

## Website

- `/staff` for a staff user
- A customer who opens `/staff` sees "Staff only"
- Each order shows the customer address, status, total, and maps link
- Buttons mark Dispatched, Delivered, and Cancelled when that move is allowed
- Product toggles for stock and featured

## Checks

- Log in as the seeded staff user.
- Move the test order from placed to dispatched to delivered.
- A second click on Delivered does not change it.
- Mark Tomato out of stock. The home page shows Out of stock, and the API refuses to add it to a cart.

## Stop

Commit, then task 10.
