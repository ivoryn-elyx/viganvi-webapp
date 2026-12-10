# Task 12 — Mobile app

Start this only after the website can place an order and the staff desk can mark it delivered.

## Build `apps/mobile`

- Flutter app named veg_shop.
- Packages: `go_router`, `flutter_riverpod`, `dio`.
- `API_URL` points at the same FastAPI base URL.
- Screens, in this order, each calling the existing API:
  1. Home, search, featured, departments
  2. Product and cart
  3. Register and login, token stored securely
  4. Addresses, including many addresses and "Use my current location" via `geolocator`
  5. Slot and place order
  6. Orders, maps link through `url_launcher`, buy again, help
- Do not add a map widget. Open the `maps_url` from the API.
- Do not build a second backend.

## Checks

- The Android emulator or a phone shows the six products.
- A customer can place an order and see it on the website staff desk.
- iOS uses the same Flutter project after Android works.

## Stop

This is the end of the version-1 coding tasks. Deployment to AWS is a separate instruction pack.
