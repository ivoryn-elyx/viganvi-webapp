# API contract

Base URL: `http://localhost:8000`

Send JSON. Protected routes require `Authorization: Bearer <token>`.

Prices in the JSON are integers named `price_paise` or `total_paise`.

## Health

`GET /health` → `{ "status": "ok" }`

## Catalog

`GET /departments` → list of `{ id, code, name }`

`GET /products`

Query params, all optional:

- `department` = `fresh`, `cut`, or `batter`
- `q` = search text matched against `name` and `local_name`
- `featured` = `true` to return only featured in-stock products

Each product:

```json
{
  "id": "uuid",
  "department_code": "fresh",
  "name": "Tomato",
  "local_name": "Thakkali",
  "unit": "kg",
  "price_paise": 4000,
  "image_url": null,
  "is_featured": true,
  "is_in_stock": true,
  "needs_cutoff": false
}
```

`GET /products/{id}` returns one product or 404.

## Auth

`POST /auth/register`

```json
{ "full_name": "Priya", "phone": "9811111111", "password": "secret123" }
```

Returns the user without `password_hash`, plus `{ "access_token": "..." }`.

`POST /auth/login` with `phone` and `password`. Same token response. Wrong password returns 401.

`GET /me` returns the signed-in user.

## Cart

All cart routes require a customer token.

`GET /cart` returns `{ "items": [ ... ], "total_paise": 0 }`

Each item includes `product_id`, `name`, `unit`, `quantity`, `unit_price_paise`, `line_total_paise`, `is_in_stock`.

`POST /cart/items` with `{ "product_id": "uuid", "quantity": 1 }` adds or increases that product.

`PATCH /cart/items/{product_id}` with `{ "quantity": 2 }`. Quantity `0` removes the line.

`DELETE /cart/items/{product_id}` removes the line.

## Addresses

`GET /addresses`

`POST /addresses` with label, recipient_name, recipient_phone, line1, area, landmark, pincode, optional latitude, optional longitude, is_default.

`PATCH /addresses/{id}` updates one address owned by the user.

If `is_default` is true, clear the flag on that user's other addresses.

Reject a PIN code that is not an active row in `service_pincode` with 400 and `{ "detail": "We do not deliver to this PIN code yet" }`.

## Checkout

`GET /slots` returns the two slots.

`POST /orders`

```json
{
  "address_id": "uuid",
  "slot_code": "morning",
  "slot_date": "2026-12-11"
}
```

Server rules:

- The cart must contain at least one in-stock item.
- The address must belong to the user and have an allowed PIN code.
- If any cart item has `needs_cutoff` and the shop local time is 20:00 or later, `slot_date` must be after today. Use timezone `Asia/Kolkata`.
- Copy address fields onto the order.
- Set `maps_url` to `https://www.google.com/maps/dir/?api=1&destination=LAT,LNG` when both coordinates exist. Otherwise set `https://www.google.com/maps/search/?api=1&query=` plus the written address, URL-encoded.
- Set status `placed`, payment_status `unpaid`.
- Copy item names and prices into `order_item`.
- Empty the cart.
- Return the order with its items.

`GET /orders` returns the signed-in user's orders, newest first.

`GET /orders/{id}` returns one order. A customer can read only their own order. Staff can read any order.

`POST /orders/{id}/buy-again` adds the order's items to the cart. Skip products that are missing or out of stock, and return their names in `skipped`.

## Staff

Staff token required.

`GET /staff/orders?status=placed` lists orders.

`POST /staff/orders/{id}/status` with `{ "status": "dispatched" }` or `delivered` or `cancelled`.

Allowed moves: `placed` → `dispatched` or `cancelled`. `dispatched` → `delivered` or `cancelled`. `delivered` cannot move.

`PATCH /staff/products/{id}` with optional `is_in_stock` and `is_featured`.
