# 04. Spec-Driven Development — Module Specifications

> **Authority Rule:** After Stage 4 `Approved`, implement **EXACTLY** these specs. If reality forces a deviation, **stop**, update this spec, obtain approval, then continue. The spec is the source of truth, not the code.

**API Base:** `/api/v1` · **Content-Type:** `application/json` (except `multipart/form-data` for uploads) · **Auth:** Laravel Sanctum (`HttpOnly`, `Secure`, `SameSite=Lax` cookie session + CSRF) · **Currency:** BDT (`DECIMAL(12,2)`, `bcmath` math, formatted `৳12,500`) · **Timestamps:** Stored `UTC`, rendered `Asia/Dhaka` (`UTC+6`).

### Standard Error Envelope (All Non-2xx Responses)

```json
{
  "error": {
    "code": "OUT_OF_STOCK",
    "message": "Insufficient stock for LVTS-512100.",
    "details": { "product_id": 42, "available": 1, "requested": 2 },
    "request_id": "req_01J..."
  }
}
```

Standard HTTP status codes: `200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `413 Payload Too Large`, `422 Unprocessable Entity`, `429 Too Many Requests`, `500 Internal Server Error`.

---

## Spec 1: Bilingual Catalog, Comparison & Compatibility (`catalog`)

**Context:** Residential, commercial, and installer buyers browse fixed-price lithium batteries, solar panels, and inverters in EN/BN, compare `৳/kWh`, check CAN/RS485 inverter pairings, and download manufacturer PDFs.

### Behavior (Given / When / Then)
- **Happy:** Given published products exist, when visitor calls `GET /api/v1/products?category=battery&voltage=51.2&in_stock=1&lang=bn`, then returns paginated published products with `name_bn`/`name_en`, `price_bdt`, `price_updated_at`, computed `bdt_per_kwh`, `warranty_summary`, `is_verified_spec`, `stock_status`.
- **Edge (quote-only SKU):** Given `request_quote_only = true` (e.g., volatile duty/custom pack), when rendered on UI, then price displays *"Request latest price"* (BN: *"সর্বশেষ দাম জানতে যোগাযোগ করুন"*), Add-to-Cart is disabled, and prefilled WhatsApp CTA takes focus.
- **Edge (missing spec/datasheet):** Given `datasheet_url = null` or unconfirmed spec, then UI renders *"Confirm on enquiry"* — never invents values.
- **Happy (compatibility):** Given a battery ID and inverter ID, when queried via `GET /api/v1/compatibility?battery_id=&inverter_id=`, then returns compatibility status (`verified`, `conditional`, `incompatible`, `untested`), protocol (`CAN`/`RS485`/`Open-Loop`), baud rate, cable/pinout note, and disclaimer.
- **Failure (draft/unpublished slug):** Given a draft product slug and non-admin user, when `GET /api/v1/products/{slug}` is requested, then returns `404 Not Found`.

### API Contract
- `GET /api/v1/products` — Query: `q`, `category`, `brand`, `voltage`, `min_price`, `max_price`, `in_stock`, `sort` (`newest|price_asc|price_desc|bdt_per_kwh`), `page`, `per_page` (max 48). `200`.
- `GET /api/v1/products/{slug}` — Returns product, `specs[]`, `compatible_inverters[]` / `compatible_batteries[]`, `reviews_summary`, `datasheet_url`. `200 | 404`.
- `GET /api/v1/products/compare?ids=1,2,3` — Max 4 IDs; `422` if >4 or invalid. `200`.
- `GET /api/v1/compatibility` — Lists verified matrix rows (`battery_id`, `inverter_id`, `protocol`, `status`). `200`.
- `GET /api/v1/brands`, `GET /api/v1/categories`, `GET /api/v1/services`, `GET /api/v1/projects`, `GET /api/v1/reels`, `GET /api/v1/faqs`, `GET /api/v1/site-meta` — Public read-only published records (`200`).

### Data & Migrations
`brands`, `categories`, `products`, `product_specs`, `compatibility_rules`, `services`, `projects`, `reels`, `faqs`, `site_settings`.

### UI States
- **Loading:** Card skeletons matching exact image aspect ratio (zero CLS).
- **Empty:** *"No matching products. Clear filters or ask us on WhatsApp."* + reset CTA.
- **Error:** Retry banner with `request_id`.
- **Success:** Crisp `#FFFFFF` cards with `#DFE3E0` border, `tabular-nums` price, `৳/kWh` pill, stock badge, Add-to-Cart / WhatsApp buttons.

### Non-Goals
No live supplier ERP stock sync, no multi-warehouse stock, no automatic currency conversion in Phase 1.

### Acceptance Checklist
- [ ] Draft items never leak to public endpoints (`404`).
- [ ] `৳/kWh` divides server `price_bdt` by `energy_kwh` (hidden cleanly if `energy_kwh <= 0` or `request_quote_only`).
- [ ] Brand `"Authorized Dealer"` and `"WZPDCL Enlisted"` badges default to hidden (`is_verified = false`).
- [ ] Dynamic `/products/:slug` returns valid Open Graph `<title>`, `<meta description>`, `og:image` via Pages Function.
- [ ] Both EN and BN payloads render without missing keys or broken conjuncts.

---

## Spec 2: Solar Load Estimator & WhatsApp Quote Builder (`calculator` / `leads`)

**Context:** Buyers need a quick realistic sizing check and frictionless handoff to `+880 1615-920367` without waiting for email backends or hitting US-hosted form processors.

### Behavior (Given / When / Then)
- **Happy:** Given user enters district, buyer type (`residential|commercial|installer`), appliances (`watt`, `qty`, `hours_day`, `backup_hours`), optional monthly bill & grid phase, when submitting, then deterministic client formula computes:
  - Daily energy (`Wh = Σ watt × qty × hours_day`),
  - Peak running load (`W = Σ watt × qty`),
  - Recommended inverter size (`kW = ceil((peak_load × 1.25) / 1000)` minimum standard step),
  - Recommended LiFePO4 capacity (`kWh = (backup_wh) / (0.85 DoD × 0.90 inverter_eff)` — conservative factor adjustable in `site_settings`),
  - Approximate solar array (`kWp = (daily_kwh) / (4.5 PSH × 0.75 derate)` — clearly labeled *Khulna estimate*),
  and builds `https://wa.me/8801615920367?text=<encoded EN or BN summary>`.
- **Edge (`D-03 = b` save-then-redirect):** Given user checks privacy consent and clicks *Send Quote via WhatsApp*, when `POST /api/v1/leads` succeeds (`201`) OR times out after 3s, then app still opens the prefilled `wa.me` link without blocking the buyer.
- **Edge (invalid inputs):** Negative watts, >100 qty, empty phone (when logging lead) → inline field errors (`422` server-side).
- **Failure (bot flood):** Missing/invalid Turnstile token or >5 submissions/min/IP on `POST /api/v1/leads` → `429 Too Many Requests`.

### API Contract
- `POST /api/v1/leads` *(conditional on `D-03=b`; rate-limited `5/min/IP`)* — Body: `{ name, phone, district, customer_type, system_interest, monthly_bill_bdt?, estimated_load_kw?, estimated_battery_kwh?, message?, locale, consent_pdpa, turnstile_token, hp_company? }`. Never name any honeypot `message`! Response: `201 { id, created_at }` | `422` | `429`.

### Data & Migrations
`quote_leads` (with `status`: `new|contacted|quoted|won|closed`, `consent_pdpa_at`, `locale`).

### UI States
Loading (button spinner ≤3s on optional lead log), Empty (pre-populated starter appliance presets: Fan, LED Light, TV, Fridge, Router, 1.5T Inverter AC, Water Pump), Error (graceful fallback: *"Could not log copy, opening WhatsApp directly"*), Success (summary copy + Open WhatsApp + Copy Message buttons).

### Non-Goals
No guaranteed electricity-bill savings calculator, no PDF engineering SLD output, no automated WhatsApp Cloud API send in Phase 1.

### Acceptance Checklist
- [ ] Generated WhatsApp URL strictly matches `^https://wa\.me/8801615920367\?text=.+` (no `+`, spaces, or dashes).
- [ ] Disclaimer clearly states calculations are indicative estimates pending on-site inspection.
- [ ] No honeypot field collides with real field names (`name`, `phone`, `message`, etc.).
- [ ] Works seamlessly with zero backend when `D-03=a` or when API is unreachable.

---

## Spec 3: Authentication, RBAC & Account Security (`auth`)

**Context:** Supports customer order/booking history, wishlist, reviews, and owner/staff Admin CMS with strong cross-user isolation.

### Behavior (Given / When / Then)
- **Happy (register/login):** Given valid name, email, password (≥10 chars, mixed), when `POST /api/v1/auth/register` or `/login` succeeds, then sets `HttpOnly`, `Secure`, `SameSite=Lax` session cookie; rotates session ID; returns user profile + `role` (never password/secret).
- **Happy (Admin 2FA — if `D-02` enabled):** Given `role = admin` with `two_factor_enabled = true`, when password succeeds, then returns `202 { two_factor_required: true }` until valid TOTP code (`POST /api/v1/auth/2fa/verify`) completes session escalation.
- **Failure (brute force):** Given 5 failed logins within 1 minute for email+IP, then returns `429` with `Retry-After` and logs event.
- **Failure (deactivated user):** Given `is_active = false`, then invalidates all sessions/tokens immediately (`401`).
- **Failure (URL jumping / IDOR):** Given `customer` requests `/api/v1/admin/*` or another customer's `/orders/{id}` or `/invoices/{id}`, then returns `403 Forbidden` (no data leak).
- **Failure (Back button after logout):** All `/auth/*`, `/account/*`, and `/admin/*` responses carry `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` + `Pragma: no-cache` (`PreventBackHistory`).

### API Contract
- `POST /api/v1/auth/register` (`5/min/IP`) → `201` | `422`
- `POST /api/v1/auth/login` (`5/min/email+IP`) → `200` | `202` (2FA) | `401` | `429`
- `POST /api/v1/auth/logout` → `204` (invalidates session & clears cookie)
- `GET /api/v1/auth/me` → `200` | `401`
- `POST /api/v1/auth/forgot-password` / `POST /api/v1/auth/reset-password` → `200` (non-enumerating message on forgot-password!) | `422`
- `POST /api/v1/auth/email/verify` → `200` | `403`
- `POST /api/v1/auth/2fa/enable` | `/confirm` | `/verify` *(optional `D-02`)*

### Data & Migrations
`users` (`role`: `customer|staff|admin`, `is_active`, `two_factor_secret` encrypted, `two_factor_confirmed_at`), `password_reset_tokens`, `sessions`.

### UI States
Loading (submit spinner + disabled inputs), Error (generic *"Invalid credentials"* to prevent enumeration), Success (redirect strictly to allowlisted internal paths — no `?next=https://evil.com` open redirects!).

### Non-Goals
No Google OAuth, passkeys, SSO, or SMS OTP in Phase 1.

### Acceptance Checklist
- [ ] Self-registration cannot supply `role=admin` (strict `$fillable` + hardcoded `'customer'`).
- [ ] Open redirect protection restricts post-login redirects to relative `/` paths only.
- [ ] Password reset returns identical `200` copy whether email exists or not.
- [ ] `PreventBackHistory` header confirmed on `/api/v1/auth/me`, `/orders`, `/admin/*`.

---

## Spec 4: Cart, Fixed-Price Checkout, COD / Manual bKash-Nagad TrxID & PDF Invoices (`orders` / `payments`)

**Context:** Allows customers (and guest checkout if enabled — provisional: **authenticated required for tracked orders** or guest with signed order-lookup token; see `D-01`!) to buy fixed-price items reliably.

### Behavior (Given / When / Then)
- **Happy (COD checkout):** Given authenticated customer with non-empty cart of published, in-stock, non-quote-only products, valid district in `delivery_zones`, and `payment_method = 'cod'`, when `POST /api/v1/orders` runs with `Idempotency-Key`, then inside `DB::transaction`: locks products ordered by `id` (`FOR UPDATE`), verifies stock, recalculates subtotal + district delivery fee using `bcmath`, inserts `orders` (`status=confirmed_cod` or `pending_confirmation`), `order_items` (price snapshot!), `payments` (`status=unpaid_cod`), decrements `stock_qty`, clears cart, returns `201`.
- **Happy (Manual bKash/Nagad):** Same as above with `payment_method = 'manual_bkash' | 'manual_nagad'`, `sender_number`, `trx_id` (normalized uppercase trimmed). Inserts `payments` (`status=pending_verification`), `orders` (`status=awaiting_payment_verification`), reserves stock, returns `201`. Admin later approves (`verified` → `processing`) or rejects (`rejected` → `cancelled` + restores `stock_qty` atomically + writes `audit_logs`).
- **Edge (duplicate `Idempotency-Key`):** Retrying exact same checkout request returns original `200/201` order without double-charging/double-decrementing stock.
- **Failure (concurrent oversell):** Two buyers buy the last battery simultaneously → first gets `201`, second gets `409 OUT_OF_STOCK`.
- **Failure (duplicate TrxID):** Reusing an existing `(provider, trx_id)` returns `422 DUPLICATE_TRX_ID` (never reveals whose order owns it!).
- **Failure (tampered price/fee):** Any `price`, `total`, `delivery_fee`, or `status` fields sent by client are ignored/rejected; DB prices win.
- **Happy (Bengali Invoice PDF):** `GET /api/v1/orders/{order_no}/invoice` streams mPDF PDF (`Content-Disposition: attachment`, `X-Content-Type-Options: nosniff`) only for owning customer or `admin`.

### API Contract
- `GET /api/v1/cart` · `POST /api/v1/cart/items` · `PATCH /api/v1/cart/items/{id}` · `DELETE /api/v1/cart/items/{id}`
- `GET /api/v1/delivery-zones` (returns 6 core districts + nationwide quote rule + fee BDT)
- `POST /api/v1/orders` (requires `Idempotency-Key` header; `10/min/user`) → `201` | `409` | `422`
- `GET /api/v1/orders` (owner's orders only) · `GET /api/v1/orders/{order_no}` (Policy checked!)
- `GET /api/v1/orders/track?order_no=&phone=` *(public lookup, strict `5/min/IP` throttle, returns masked status only — no full PII/address!)*
- `GET /api/v1/orders/{order_no}/invoice` (`application/pdf`, Policy checked!)
- `POST /api/v1/admin/orders/{id}/verify-payment` (Admin only; `{ action: 'approve|reject', note }`) → `200` | `409`
- `PATCH /api/v1/admin/orders/{id}/status` (Admin only; strict state-machine transitions)

### Data & Migrations
`delivery_zones`, `carts`, `cart_items`, `orders`, `order_items`, `payments` (unique `(provider, trx_id)`), `audit_logs`, `idempotency_keys` (or column on `orders`).

### UI States
Cart Loading/Empty (*"Your cart is empty"* + Browse Products), Checkout Submitting (disables button, sends same `Idempotency-Key` on retry), Out-of-Stock `409` banner highlighting affected SKU, Payment Pending Verification badge, Invoice Downloading spinner.

### Non-Goals
Automated bKash/Nagad/SSLCommerz callbacks (`PaymentAdapterInterface` only in Phase 1), coupon/discount engine, automated courier dispatch, partial refunds.

### Acceptance Checklist
- [ ] All monetary totals computed server-side with `bcmath` (`DECIMAL(12,2)`).
- [ ] Concurrent test on `stock_qty = 1` produces exactly one `201` and one `409`.
- [ ] Rejecting manual MFS payment restores `stock_qty` exactly once (idempotent transition guard).
- [ ] Invoice PDF renders Bengali characters cleanly with zero missing conjuncts/tofu boxes.
- [ ] User A cannot fetch User B's order or invoice (`403`).

---

## Spec 5: Site-Visit Bookings, Moderated Reviews & Wishlist (`bookings` / `reviews` / `wishlist`)

### Behavior (Given / When / Then)
- **Happy (booking):** Authenticated customer (or consented visitor with Turnstile + throttle) submits district, address/area, property type (`residential|commercial|industrial`), preferred date/slot, service type (`on_grid|hybrid|off_grid|net_metering|maintenance`), monthly bill → `bookings` (`status=requested`). Admin updates to `scheduled|completed|cancelled` with assigned technician note.
- **Happy (review):** Authenticated customer submits rating `1–5`, comment, optional product/project link, `consent_to_publish = true` → saved as `status=pending`. Appears publicly **only after Admin approves** (`status=published`).
- **Happy (wishlist):** Authenticated customer toggles saved product IDs (`POST /api/v1/wishlist/{product_id}`, `DELETE`).

### API Contract
- `POST /api/v1/bookings` (`5/min/IP`) · `GET /api/v1/bookings` (own) · `GET /api/v1/bookings/{id}` (Policy)
- `POST /api/v1/reviews` (`auth:sanctum`, `3/hour/user`) · `GET /api/v1/reviews` (published only)
- `GET /api/v1/wishlist` · `POST /api/v1/wishlist/{product_id}` · `DELETE /api/v1/wishlist/{product_id}`
- Admin routes: `PATCH /api/v1/admin/bookings/{id}`, `PATCH /api/v1/admin/reviews/{id}` (`approve|reject`).

### Non-Goals
No automated SMS/WhatsApp reminders (Phase 2), no technician GPS tracking, no star-rating fabrication in seeds.

### Acceptance Checklist
- [ ] Unapproved reviews (`pending|rejected`) never appear on public endpoints or JSON-LD.
- [ ] Past dates rejected (`422`) on booking requests (`Asia/Dhaka` date boundary).
- [ ] Customer consent flag stored with timestamp before publishing any testimonial name/photo.

---

## Spec 6: Self-Serve Admin CMS & Curated Reels (`admin`)

**Context:** Owner posts products, prices, compatibility rows, projects, reels, FAQs, services, and reviews directly without developer intervention.

### Behavior (Given / When / Then)
- **Happy (file upload):** Admin uploads product image (`jpg|png|webp`, max `5 MB`) or datasheet PDF (`application/pdf`, max `15 MB`) → backend inspects magic bytes (`finfo`), rejects SVG/PHP/HTML/double extensions, stores under randomized UUID key on Cloudflare R2, returns HTTPS URL.
- **Happy (badge verification gate):** Admin toggles `is_authorized_badge = true` on a brand or `is_wzpdcl_enlisted = true` on a district → backend **rejects (`422`)** unless `evidence_document_url` is present!
- **Happy (Reels CRUD):** Admin adds Facebook Reel URL (`https://www.facebook.com/...` allowlisted host only!), EN/BN title, category, compressed thumbnail image, display order → renders as lightweight thumbnail + click-to-open link (never heavy auto-loading embeds).
- **Failure (staff restriction — `D-02`):** If `role = staff`, attempting `DELETE`, payment verify, role edits, or `site_settings` changes returns `403`.

### API Contract
- Full REST CRUD under `/api/v1/admin/`: `products`, `brands`, `categories`, `compatibility-rules`, `services`, `projects`, `reels`, `faqs`, `testimonials`, `delivery-zones`, `quote-leads`, `bookings`, `orders`, `settings`, `audit-logs` (read-only), `uploads` (`POST`, `20/min/admin`).

### Acceptance Checklist
- [ ] Disallowed MIME types (`.svg`, `.php`, `.html`, fake `.jpg` containing PHP) rejected with `422`.
- [ ] Reel URL validation rejects `javascript:` / non-HTTPS / non-Facebook domains (prevents stored XSS/redirect abuse).
- [ ] Every mutating `/admin/*` call records actor ID, action, entity type/ID, IP hash, before/after diff (PHI/secrets stripped) in `audit_logs`.
- [ ] Search, filter, sort, and pagination work across Admin tables.

---

## Spec 7: SEO, Dynamic OG Metadata & Legal/Compliance (`seo` / `legal`)

### Behavior
- Static routes (`/`, `/bn`, `/about`, `/solutions`, `/calculator`, `/compatibility`, `/compare`, `/faq`, `/contact`, `/privacy`, `/terms`) ship full HTML at build time with EN/BN `<title>`, meta description, canonical, and `hreflang="en|bn|x-default"`.
- Dynamic routes (`/products/:slug`, `/projects/:slug`, `/bn/products/:slug`) pass through a **Cloudflare Pages Function** middleware that fetches published metadata from `/api/v1/seo-meta?path=...` (cached 5 min at edge, graceful fallback on timeout) and injects `<title>`, `og:title`, `og:description`, `og:image`, and JSON-LD `Product` / `BreadcrumbList`.
- Emit `Organization` + `areaServed` JSON-LD globally; emit full `LocalBusiness` with `PostalAddress` & `openingHours` **only once** `D-04` address spelling/holding/hours are verified.
- Bilingual **Privacy Policy (`গোপনীয়তা নীতি`)** satisfies BD **PDPA 2026** Section 15 notice elements (collected data, purpose, processors: Cloudflare + backend host, retention, access/correction/erasure rights within 30 days, contact `rrlithiumbattery@gmail.com`).

### Acceptance Checklist
- [ ] Sharing a `/products/:slug` URL in Meta Sharing Debugger displays product photo, title, and BDT price (never blank SPA shell).
- [ ] `/sitemap.xml` includes published EN + BN pages; excludes `/admin`, `/account`, `/cart`, `/checkout`.
- [ ] Privacy & Terms pages reachable in footer from every screen in both EN and BN.
