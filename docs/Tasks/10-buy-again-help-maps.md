# Task 10 — Buy again, Help, and the maps message

## API

- `POST /orders/{id}/buy-again` from the contract
- Do not add a new table

## Website

- Buy again button on the order page
- Show skipped product names
- `/help` with three short FAQ lines: delivery slots, the cutoff at 8 pm, and that the shop does not show a live map
- WhatsApp link uses `https://wa.me/WHATSAPP_NUMBER` and the prefilled text includes the order id when the page has one
- Put `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.example`. Use `910000000000` as the example. No WhatsApp API call and no paid message

The maps link already exists from task 08. On the staff order row, label it "Open in Google Maps".

## Checks

- Buy again from the dosa batter order puts dosa batter back in the cart.
- Mark that product out of stock, buy again, and see it listed under skipped.
- Help opens a WhatsApp link whose text contains the order id.

## Stop

Commit, then task 11.
