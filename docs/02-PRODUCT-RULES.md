# Product rules

Version 1 is one shop in one city. The client has already agreed this scope.

## Shoppers can

- Browse three departments: Fresh vegetables, Cut vegetables, Batter.
- Search by product name or local name.
- See featured products on the home page.
- Open a product and add it to the cart.
- Create an account and sign in.
- Save more than one address, with a label such as Home or Office.
- Choose one saved address at checkout.
- Enter a written address: name, phone, flat or house, area, landmark, PIN code.
- Optionally save a map pin (`latitude`, `longitude`) for that address.
- Be blocked when the PIN code is outside the delivery area.
- Pick a delivery date and a slot: Morning or Evening.
- Pay in Razorpay test mode.
- See their orders and the status: Placed, Dispatched, Delivered.
- Buy again from a past order. Prices are read again from the current product. Sold-out items are skipped and named.
- Open Help. Help shows a short FAQ and a WhatsApp link that includes the order number when an order is open.

## Shop staff can

- Sign in on the website staff desk.
- See today's orders.
- Mark an order Dispatched, then Delivered.
- Mark a product in stock or out of stock.
- Mark a product featured or not featured.
- Copy a Google Maps link for the delivery person. The link uses the pin when the order has one, otherwise the written address.

## Shop rules

- Fresh vegetables are sold by kg or piece. Cut vegetables and batter are sold by pack or kg.
- Cut vegetables and batter have a daily cutoff. If the local time is 20:00 or later, the earliest delivery date for those items is tomorrow. Fresh vegetables can use today while a slot is still open.
- The customer-visible status path is Placed, then Dispatched, then Delivered. Staff may also Cancel an unpaid or paid order. Cancelling a paid order marks it for a manual Razorpay refund in version 1. Do not build an automatic refund flow yet.
- There is no live tracking and no map inside the app.
- "Use my current location" fills only the address form the customer is editing, and only after they tap that button.

## Out of version 1

Live map tracking, wallets, subscriptions, coupons, a second shop, a native chat agent, SMS, and phone OTP. Accounts in the first build use name, phone, and password. OTP is a later project.
