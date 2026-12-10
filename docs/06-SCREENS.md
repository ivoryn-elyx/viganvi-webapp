# Screens

Build the website screens in the task order. Use a plain, readable layout. Phone width and desktop width must both work. Tailwind only. No component library unless a task asks for one.

## Customer website

1. **Home.** Three department names, a search box, and a featured row. Then the product grid. Each card shows name, local name, unit, rupee price, and an Add button. Convert paise to rupees in the UI only: `price_paise / 100`.
2. **Product.** Name, price, unit, in-stock state, quantity, Add to cart.
3. **Cart.** Lines, quantities, total, button to sign in or to choose an address.
4. **Register and sign in.** Name, phone, password. The token is stored in the browser.
5. **Addresses.** List saved addresses. Form to add another. Default badge. PIN code error text. Optional latitude and longitude number fields. A button labeled "Use my current location" may fill those two fields from the browser and must not submit the form by itself.
6. **Slot.** Date and Morning or Evening, then place the order.
7. **Orders.** List with status. Order detail shows the copied address, maps link, items, and total.
8. **Buy again.** Button on an order. Shows any skipped sold-out names.
9. **Help.** Three FAQ lines and a WhatsApp link. If an order is open, the link text includes the order id.

## Staff desk

A page at `/staff` with the order list, status buttons, the maps link, and a short product list with in-stock and featured toggles.

## Phone app

The same customer screens, in Flutter, starting at task 16. The staff desk stays on the website.
