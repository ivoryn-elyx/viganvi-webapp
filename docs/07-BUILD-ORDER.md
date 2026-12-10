# Build order

Do these tasks one at a time. After each one, the human runs the checks, then commits.

| Task | File | Visible result |
|---|---|---|
| 01 | `tasks/01-repo-skeleton.md` | Folders and README exist |
| 02 | `tasks/02-local-database.md` | PostgreSQL and Redis running |
| 03 | `tasks/03-api-health.md` | `/health` returns ok |
| 04 | `tasks/04-database-tables-and-seed.md` | Six products are in the database |
| 05 | `tasks/05-product-apis.md` | Product JSON appears in `/docs` |
| 06 | `tasks/06-website-home.md` | Home page shows the six products |
| 07 | `tasks/07-product-page-and-cart.md` | A signed-in user can add tomato to the cart |
| 08 | `tasks/08-addresses-and-orders.md` | An order is placed for PIN code 560038 |
| 09 | `tasks/09-staff-desk.md` | Staff can mark that order delivered |
| 10 | `tasks/10-buy-again-help-maps.md` | Maps link, Help, and Buy again work |
| 11 | `tasks/11-razorpay-test.md` | A ₹1 test payment marks the order paid |
| 12 | `tasks/12-mobile-app.md` | Android app shows the same products |

Stop after task 06 and look at the website before continuing. That is the first real milestone.
