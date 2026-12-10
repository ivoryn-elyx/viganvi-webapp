# Data model

All of these tables live in the one PostgreSQL database named `vegshop`. Use UUID primary keys. Use timezone-aware timestamps.

## department

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| code | text | Unique. `fresh`, `cut`, or `batter` |
| name | text | Fresh vegetables, Cut vegetables, or Batter |

## product

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| department_id | uuid | Required |
| name | text | Required |
| local_name | text | Optional search name |
| unit | text | `kg`, `piece`, or `pack` |
| price_paise | integer | Required. ₹40 stored as 4000 |
| image_url | text | Optional |
| is_featured | boolean | Default false |
| is_in_stock | boolean | Default true |
| needs_cutoff | boolean | True for cut vegetables and batter |

## user

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| full_name | text | Required |
| phone | text | Unique, required |
| password_hash | text | Required |
| role | text | `customer` or `staff` |

## address

A user has many addresses.

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | Required |
| label | text | Home, Office, or Other |
| recipient_name | text | Required |
| recipient_phone | text | Required |
| line1 | text | Flat or house |
| area | text | Street or area |
| landmark | text | Required |
| pincode | text | Required |
| latitude | numeric | Null when the customer did not drop a pin |
| longitude | numeric | Null when the customer did not drop a pin |
| is_default | boolean | Only one default per user |

## service_pincode

| Column | Type | Notes |
|---|---|---|
| pincode | text | Primary key |
| is_active | boolean | Default true |

## delivery_slot

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| code | text | `morning` or `evening` |
| name | text | Morning or Evening |
| start_time | time | Morning 06:00, Evening 17:00 |
| end_time | time | Morning 09:00, Evening 20:00 |

## cart

One row per user.

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | Unique |

## cart_item

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| cart_id | uuid | Required |
| product_id | uuid | Required |
| quantity | integer | Greater than 0. Unique together with cart and product |

## order

The address columns are a copy. Do not use a foreign key as the only address record.

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | Required |
| status | text | `placed`, `dispatched`, `delivered`, `cancelled` |
| payment_status | text | `unpaid` or `paid` |
| slot_code | text | `morning` or `evening` |
| slot_date | date | Required |
| recipient_name | text | Copied |
| recipient_phone | text | Copied |
| line1 | text | Copied |
| area | text | Copied |
| landmark | text | Copied |
| pincode | text | Copied |
| latitude | numeric | Copied, nullable |
| longitude | numeric | Copied, nullable |
| maps_url | text | Filled when the order is placed |
| total_paise | integer | Sum of line totals at order time |
| razorpay_order_id | text | Null until the payment task |

## order_item

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| order_id | uuid | Required |
| product_id | uuid | Nullable, in case the product is later removed |
| product_name | text | Copy of the name |
| unit | text | Copy |
| quantity | integer | Required |
| unit_price_paise | integer | Price at order time |

## Seed data

Departments: fresh, cut, batter.

Products:

| Name | Local name | Department | Unit | Paise | Featured | Cutoff |
|---|---|---|---|---|---|---|
| Tomato | Thakkali | fresh | kg | 4000 | yes | no |
| Onion | Vengayam | fresh | kg | 3000 | yes | no |
| Beans | Beans | cut | pack | 4500 | no | yes |
| Carrot | Carrot | cut | pack | 5000 | no | yes |
| Dosa batter | Dosa maavu | batter | kg | 8000 | yes | yes |
| Idli batter | Idli maavu | batter | kg | 7000 | no | yes |

Service PIN codes: `560038` and `560001`.

One staff user from `DEV_STAFF_PHONE` and `DEV_STAFF_PASSWORD`.

Slots: morning 06:00-09:00, evening 17:00-20:00.
