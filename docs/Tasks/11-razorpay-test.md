# Task 11 — Razorpay test payment

Do this only after task 09 works. Use Razorpay test keys. Never commit the keys.

## API

- Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to `.env.example` with empty values.
- `POST /orders/{id}/pay` creates a Razorpay order for `total_paise` and stores `razorpay_order_id`.
- `POST /payments/razorpay/webhook` checks the signature and sets `payment_status` to `paid` only when the signature matches.
- A failed or missing signature returns 400 and leaves the order unpaid.
- Do not build automatic refunds.

## Website

- On an unpaid order, a Pay button opens Razorpay test checkout.
- After success, the page reloads the order and shows Paid.
- Staff can still move a paid order through Dispatched and Delivered.

## Checks

- Use Razorpay test card or test UPI from their docs.
- The order changes from unpaid to paid.
- A fake webhook with a bad signature does not mark it paid.
- `.env` is still gitignored.

## Stop

Commit, then task 12. AWS deployment is still not part of this task.
