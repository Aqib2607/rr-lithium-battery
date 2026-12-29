# 08. Connect Your Database — MySQL 8 (`utf8mb4`) Schema & Operations

**Database:** MySQL 8.x (`InnoDB`, `utf8mb4` / `utf8mb4_unicode_ci`)  
**Client Choice (1-line justification):** **Laravel 12 Eloquent ORM over PDO MySQL** — native to the chosen backend, parameterized queries by default (SQLi protection), built-in migrations/rollbacks, transactions with `lockForUpdate()`, and zero extra ORM complexity.  
**Timezone Rule:** Store all `TIMESTAMP`/`DATETIME` columns in **`UTC`**; convert strictly to **`Asia/Dhaka` (`UTC+6`)** in API display formatters, PDF invoices, and Admin date filters.

---

## 1. Environment Variables (Names Only — Add to `backend/.env.example`, Never Commit Real Values)

```env
APP_TIMEZONE=UTC
APP_DISPLAY_TIMEZONE=Asia/Dhaka

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=rrlb_dev
DB_USERNAME=rrlb_app
DB_PASSWORD=
DB_CHARSET=utf8mb4
DB_COLLATION=utf8mb4_unicode_ci
DB_SSL_MODE=prefer

# Test DB (isolated for PHPUnit & Playwright)
# Set inside backend/.env.testing or phpunit.xml
# DB_DATABASE=rrlb_test

# Object Storage (Cloudflare R2 — S3-compatible)
FILESYSTEM_DISK=r2
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=auto
AWS_BUCKET=rrlb-media-dev
AWS_ENDPOINT=
AWS_URL=

# Auth / CORS / Security
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DRIVER=database
SESSION_SECURE_COOKIE=false
SESSION_DOMAIN=localhost
CORS_ALLOWED_ORIGINS=http://localhost:5173
TURNSTILE_SECRET_KEY=
```

*(Note: Production MUST set `SESSION_SECURE_COOKIE=true`, strong `DB_PASSWORD`, `DB_SSL_MODE=required` when connecting over network, and least-privilege DB user without `DROP`/`SUPER` grants.)*

---

## 2. Normalized Entity Schema (InnoDB, `utf8mb4_unicode_ci`)

All primary keys use `BIGINT UNSIGNED AUTO_INCREMENT`. Money uses `DECIMAL(12,2)` (never `FLOAT`/`DOUBLE`). User-facing records store `*_en` and `*_bn` columns for fast single-query bilingual reads. Soft deletes (`deleted_at`) protect catalog/orders/users from accidental hard loss.

| Table | Key Columns & Types | Relations & Constraints | Hot-Query Indexes |
| :--- | :--- | :--- | :--- |
| **`users`** | `id`, `name`, `email` (unique), `phone` (nullable), `password` (`Argon2id`), `role` ENUM(`customer`,`staff`,`admin`) default `'customer'`, `is_active` bool default `1`, `email_verified_at`, `two_factor_secret` (encrypted text), `two_factor_confirmed_at`, `timestamps`, `deleted_at` | Owns `carts`, `orders`, `wishlists`, `bookings`, `testimonials` | `UNIQUE(email)`, `INDEX(role, is_active)` |
| **`password_reset_tokens` / `sessions` / `personal_access_tokens` / `jobs` / `failed_jobs`** | Standard Laravel 12 schema | `sessions.user_id` FK nullable | `INDEX(last_activity)`, `INDEX(user_id)` |
| **`brands`** | `id`, `slug` (unique), `name`, `logo_url`, `is_authorized_badge` bool default `0`, `evidence_document_url` nullable, `sort_order`, `is_active`, `timestamps` | Has many `products`; backend blocks `is_authorized_badge=1` without `evidence_document_url` | `UNIQUE(slug)`, `INDEX(is_active, sort_order)` |
| **`categories`** | `id`, `slug` (unique), `name_en`, `name_bn`, `type` ENUM(`battery`,`panel`,`inverter`,`accessory`), `sort_order`, `is_active`, `timestamps` | Has many `products` | `UNIQUE(slug)`, `INDEX(type, is_active)` |
| **`products`** | `id`, `category_id` FK, `brand_id` FK, `sku` (unique), `slug` (unique), `name_en`, `name_bn`, `summary_en`, `summary_bn`, `description_en`, `description_bn`, `price_bdt` `DECIMAL(12,2)` nullable, `price_updated_at`, `request_quote_only` bool default `0`, `stock_qty` `INT UNSIGNED` default `0`, `low_stock_threshold` `INT UNSIGNED` default `3`, `energy_kwh` `DECIMAL(8,3)` nullable, `nominal_voltage` `DECIMAL(6,2)` nullable, `rated_power_w` `INT UNSIGNED` nullable, `warranty_summary_en/bn`, `is_verified_spec` bool default `0`, `sreda_listed` bool default `0`, `datasheet_url` nullable, `primary_image_url`, `gallery_json` nullable, `status` ENUM(`draft`,`published`,`archived`), `timestamps`, `deleted_at` | Belongs to `category`, `brand`; has many `product_specs`, `order_items`, `wishlists`, `testimonials` | `UNIQUE(sku)`, `UNIQUE(slug)`, `INDEX(status, category_id, brand_id)`, `INDEX(status, nominal_voltage)`, `INDEX(status, price_bdt)`, `FULLTEXT(name_en, summary_en)` *(optional)* |
| **`product_specs`** | `id`, `product_id` FK, `spec_key`, `label_en`, `label_bn`, `value_en`, `value_bn`, `is_verified` bool, `sort_order` | Cascades on product delete | `INDEX(product_id, sort_order)` |
| **`compatibility_rules`** | `id`, `battery_product_id` FK, `inverter_product_id` FK, `status` ENUM(`verified`,`conditional`,`incompatible`,`untested`), `protocol` ENUM(`CAN`,`RS485`,`OPEN_LOOP`,`NONE`), `baud_rate` nullable, `pinout_note_en/bn`, `notes_en/bn`, `evidence_url` nullable, `timestamps` | `UNIQUE(battery_product_id, inverter_product_id)` | `INDEX(battery_product_id, status)`, `INDEX(inverter_product_id, status)` |
| **`services`** | `id`, `slug` (unique), `title_en/bn`, `summary_en/bn`, `body_en/bn`, `icon_key`, `cover_image_url`, `meta_pill_en/bn`, `sort_order`, `is_published`, `timestamps` | Public read / Admin CRUD | `UNIQUE(slug)`, `INDEX(is_published, sort_order)` |
| **`projects`** | `id`, `slug` (unique), `title_en/bn`, `district`, `system_type` ENUM(`on_grid`,`hybrid`,`off_grid`), `capacity_kwp` `DECIMAL(8,2)` nullable, `battery_kwh` `DECIMAL(8,2)` nullable, `hardware_used_en/bn`, `description_en/bn`, `images_json`, `customer_consent` bool default `0`, `completed_on` date nullable, `is_published`, `timestamps`, `deleted_at` | Never expose exact customer street address | `UNIQUE(slug)`, `INDEX(is_published, district)` |
| **`reels`** | `id`, `title_en/bn`, `category`, `facebook_url` (validated HTTPS `facebook.com`), `thumbnail_url`, `captured_views` int nullable, `sort_order`, `is_published`, `timestamps` | Lightweight thumbnails only | `INDEX(is_published, sort_order)` |
| **`testimonials`** | `id`, `user_id` FK nullable, `product_id` FK nullable, `customer_display_name`, `role_or_district`, `rating` TINYINT UNSIGNED (1–5), `comment_en/bn`, `source` ENUM(`website`,`facebook`), `source_url` nullable, `consent_to_publish` bool default `0`, `consent_at` nullable, `status` ENUM(`pending`,`published`,`rejected`), `timestamps`, `deleted_at` | Public only when `status='published' AND consent_to_publish=1` | `INDEX(status, product_id)`, `INDEX(status, created_at)` |
| **`faqs`** | `id`, `category`, `question_en/bn`, `answer_en/bn`, `sort_order`, `is_published`, `timestamps` | — | `INDEX(is_published, sort_order)` |
| **`delivery_zones`** | `id`, `district` (unique), `is_core_service_area` bool, `fee_bdt` `DECIMAL(10,2)` nullable (`null` = quote required), `free_site_visit` bool default `0`, `wzpdcl_enlisted` bool default `0`, `wzpdcl_evidence_url` nullable, `estimated_days_en/bn`, `is_active`, `timestamps` | Referenced by `orders` & `bookings` | `UNIQUE(district)`, `INDEX(is_active)` |
| **`site_settings`** | `id`, `setting_key` (unique), `value_json`, `is_public` bool default `0`, `updated_by` FK nullable, `timestamps` | Holds `solar_calc_constants`, `mfs_instructions`, `contact_info`, feature flags | `UNIQUE(setting_key)`, `INDEX(is_public)` |
| **`carts` & `cart_items`** | `carts`: `id`, `user_id` FK (unique), `timestamps`. `cart_items`: `id`, `cart_id` FK, `product_id` FK, `qty` INT UNSIGNED | `UNIQUE(cart_id, product_id)` | `INDEX(cart_id)` |
| **`wishlists`** | `id`, `user_id` FK, `product_id` FK, `created_at` | `UNIQUE(user_id, product_id)` | `INDEX(user_id)` |
| **`orders`** | `id`, `order_no` (unique e.g. `RRLB-2026-0001`), `user_id` FK, `idempotency_key` (unique per user), `customer_name`, `customer_phone`, `district`, `shipping_address`, `subtotal_bdt`, `delivery_fee_bdt`, `total_bdt` (`DECIMAL(12,2)`), `payment_method` ENUM(`cod`,`manual_bkash`,`manual_nagad`), `status` ENUM(`awaiting_payment_verification`,`pending_confirmation`,`processing`,`shipped`,`delivered`,`cancelled`), `notes`, `timestamps`, `deleted_at` | Snapshot pricing at purchase time; belongs to `user`; has many `order_items`, `payments` | `UNIQUE(order_no)`, `UNIQUE(user_id, idempotency_key)`, `INDEX(user_id, created_at)`, `INDEX(status, created_at)` |
| **`order_items`** | `id`, `order_id` FK, `product_id` FK, `sku_snapshot`, `name_en_snapshot`, `name_bn_snapshot`, `unit_price_bdt`, `qty`, `line_total_bdt` | Protects historical invoices from future price edits | `INDEX(order_id)`, `INDEX(product_id)` |
| **`payments`** | `id`, `order_id` FK, `provider` ENUM(`cod`,`manual_bkash`,`manual_nagad`,`bkash_api`,`nagad_api`,`sslcommerz`), `amount_bdt`, `sender_number` nullable, `trx_id` nullable, `status` ENUM(`unpaid_cod`,`pending_verification`,`verified`,`rejected`,`refunded`), `verified_by` FK nullable, `verified_at` nullable, `rejection_note` nullable, `raw_gateway_payload` JSON nullable, `timestamps` | `UNIQUE(provider, trx_id)` *(NULL allowed multiple times in MySQL)* | `INDEX(order_id)`, `INDEX(status, provider)` |
| **`bookings`** | `id`, `booking_no` (unique), `user_id` FK nullable, `name`, `phone`, `district`, `area_address`, `property_type` ENUM(`residential`,`commercial`,`industrial`), `service_type`, `monthly_bill_bdt` nullable, `preferred_date` date, `status` ENUM(`requested`,`scheduled`,`completed`,`cancelled`), `assigned_note` nullable, `consent_pdpa_at`, `timestamps`, `deleted_at` | Policy: owner or staff/admin | `UNIQUE(booking_no)`, `INDEX(status, preferred_date)`, `INDEX(user_id)` |
| **`quote_leads`** | `id`, `user_id` FK nullable, `name`, `phone`, `district`, `customer_type` ENUM(`residential`,`commercial`,`installer`), `system_interest`, `monthly_bill_bdt` nullable, `estimated_load_kw` nullable, `estimated_battery_kwh` nullable, `message` nullable, `locale` ENUM(`en`,`bn`), `consent_pdpa_at`, `status` ENUM(`new`,`contacted`,`quoted`,`won`,`closed`), `timestamps` | Conditional on `D-03=b` | `INDEX(status, created_at)`, `INDEX(district)` |
| **`audit_logs`** | `id`, `actor_user_id` FK nullable, `actor_role`, `action`, `entity_type`, `entity_id`, `ip_hash` (SHA-256 salted), `meta_json` (scrubbed — zero passwords/secrets/raw PII), `created_at` | Append-only (no `UPDATE`/`DELETE` endpoints) | `INDEX(entity_type, entity_id)`, `INDEX(actor_user_id, created_at)` |

---

## 3. Migration & Rollback Strategy

Every migration MUST implement a clean, reversible `down()` method dropping foreign keys before dropping tables:

1. `0001_create_users_sessions_jobs_tables.php` → `down()`: drops in reverse order.
2. `0002_create_catalog_tables.php` (`brands`, `categories`, `products`, `product_specs`, `compatibility_rules`) → `down()` drops rules → specs → products → categories → brands.
3. `0003_create_content_and_zones_tables.php` (`services`, `projects`, `reels`, `faqs`, `delivery_zones`, `site_settings`) → `down()` drops all 6.
4. `0004_create_commerce_tables.php` (`carts`, `cart_items`, `wishlists`, `orders`, `order_items`, `payments`) → `down()` drops payments → order_items → orders → wishlists → cart_items → carts.
5. `0005_create_engagement_and_audit_tables.php` (`testimonials`, `bookings`, `quote_leads`, `audit_logs`) → `down()` drops all 4.

Verify rollbacks locally during Step A4/A5:
```bash
php artisan migrate
php artisan migrate:rollback --step=1
php artisan migrate
```
**Never** edit a committed migration after deployment — create a new forward migration.

---

## 4. Typed Query Helper Pattern (No Raw SQL in Controllers/Components)

Centralize queries in domain repositories / services (`app/Services/` or `app/Queries/`), returning typed DTOs/Resources:
- `ProductQuery::publishedFiltered(ProductFilterData $filter): LengthAwarePaginator`
- `OrderService::placeOrder(User $user, StoreOrderData $data, string $idempotencyKey): Order`
- `PaymentService::verifyManual(Payment $payment, User $admin, VerifyPaymentData $data): Payment`
- **Zero raw SQL string concatenation anywhere.** Use Eloquent bindings or query builder parameters exclusively.

---

## 5. Access Rules / Multi-Tenant Check

RR Lithium Battery is a **single-business storefront** (not multi-tenant SaaS), so MySQL **Row-Level Security (RLS) is Not Applicable**. Data isolation between customers is enforced strictly at the **application layer** via Laravel Policies (`OrderPolicy`, `PaymentPolicy`, `BookingPolicy`, `InvoicePolicy`, `WishlistPolicy`) scoped by `$model->user_id === $user->id || $user->role === 'admin'`. Public endpoints scope via `->published()` Eloquent local scopes.

---

## 6. Connection Pooling & Performance Notes

- On a persistent PHP-FPM VPS/managed host, standard Laravel PDO per-request connections with a tuned `max_connections` (e.g., 100–150) suffice; **avoid** serverless connection exhaustion by using persistent poolers only if moving to serverless/edge PHP or managed MySQL proxies (e.g., ProxySQL / TiDB Cloud Serverless pool).
- Set `DB_TIMEOUT` and graceful connection retry handling only on idempotent reads — never blindly retry non-idempotent checkout writes without `Idempotency-Key`.
- Automated daily `mysqldump --single-transaction --routines --triggers` compressed & encrypted off-host (R2 backup bucket) with a **tested restore drill** before launch.

---

## 7. Connection Smoke Test (Run on Step A1/A4 — Seed One Row, Read It Back, Clean Up)

```bash
php artisan tinker --execute="
  \DB::connection()->getPdo();
  \$cat = \App\Models\Category::firstOrCreate(
    ['slug' => 'smoke-test-battery'],
    ['name_en' => 'LiFePO4 Test', 'name_bn' => 'লিথিয়াম ব্যাটারি পরীক্ষা', 'type' => 'battery', 'sort_order' => 999, 'is_active' => false]
  );
  echo \$cat->fresh()->name_bn . PHP_EOL;
  \$cat->delete();
"
```
Expected output: exact UTF-8 string `লিথিয়াম ব্যাটারি পরীক্ষা` (no `???` mojibake), then row removed.
