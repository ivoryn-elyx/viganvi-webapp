# Task 06 — Website home

Read `docs/06-SCREENS.md`. Do only the home page.

## Build `apps/web`

- Next.js App Router, TypeScript, Tailwind, ESLint.
- Read the API base URL from `NEXT_PUBLIC_API_URL`. Default `http://localhost:8000`.
- Home page loads departments and products.
- Show the three department names, a search box that calls `q`, and the product cards.
- Show the price in rupees with two decimals.
- A featured product shows a small "Featured" label.
- An out-of-stock product shows "Out of stock".
- Do not build the cart, login, or product detail page in this task. The Add button can be visible and disabled, with the text "Next task".

README: how to run the API and `npm run dev` in `apps/web`.

## Checks

- `http://localhost:3000` shows all six products while the API is running.
- Searching `maavu` shows the two batters.
- The page is readable on a narrow phone width and on a desktop width.

## Stop

This is the first milestone. The human looks at the page and commits before task 07.
