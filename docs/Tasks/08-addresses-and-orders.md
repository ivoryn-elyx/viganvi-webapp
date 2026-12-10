# Task 08 — Addresses and place order

Read the address and checkout parts of the API contract, and screens 5 and 6.

## API

- Address list, create, and update
- Only one default address per user
- Reject PIN codes other than the seeded active codes
- `GET /slots`
- `POST /orders` with the server rules in the contract, including the 20:00 Asia/Kolkata cutoff
- `GET /orders` and `GET /orders/{id}`
- Build `maps_url` as specified

## Website

- `/addresses` list and form, including optional latitude and longitude
- "Use my current location" fills the two coordinate fields only. It does not replace other saved addresses
- Checkout asks for an address, a date, and a slot, then places the order
- `/orders` and `/orders/[id]`

## Checks

- Save a Home address with PIN `560038` and an Office address with the same PIN.
- Saving PIN `999999` shows "We do not deliver to this PIN code yet".
- Place an order for 1 kg dosa batter on a date the cutoff allows. Status is `placed`, payment is `unpaid`, and the cart is empty.
- The order still shows the old address after the saved Home address is edited.
- The order detail page has a Google Maps link.

## Stop

Commit, then task 09.
