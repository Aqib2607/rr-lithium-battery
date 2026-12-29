# 01. Product Requirements Document (PRD) — RR Lithium Battery

**Document ID:** `RRLB-PRD-001`  
**Feature / Product:** Full Bilingual Storefront, Solar Engineering Tools & Self-Serve Admin CMS  
**Users:** Residential homeowners, commercial buyers, solar installers/wholesale buyers, registered customers, optional staff editors, business owner/admin  
**Stack:** React + TypeScript + Vite + Tailwind + shadcn/ui (Lovable → Cloudflare Pages) · Laravel 12 + MySQL 8 + Cloudflare R2  
**Target Timeline:** 1 month ASAP (Dec 29, 2026 → ~Jan 29, 2027) · **Budget Status:** `TBD` (`D-10`, original `৳6,000` estimate covered static 5-page site only)  
**Status:** Draft for Stage 4 Approval — **no coding until `Approved`**

---

## 1. Problem Statement & Success Metrics

RR Lithium Battery currently operates via a Facebook Page (~599 followers, founded March 1, 2026, Shonadanga, Khulna) covering 6 districts (Khulna, Jashore, Satkhira, Bagerhat, Narail, Kushtia). Buyers cannot browse verified fixed prices, compare `৳/kWh` lithium storage options, confirm BMS/inverter compatibility, estimate backup loads, place tracked orders, or verify services outside fragmented Facebook posts and DMs. Meanwhile, the owner has no self-serve dashboard to update products, stock, reels, projects, or bookings.

**Success Metrics (first 90 days post-launch — baselines TBD at launch):**

| Metric | Target / Signal | How Measured |
| :--- | :--- | :--- |
| WhatsApp Quote Builder clicks | ≥ 15% increase in qualified inquiries vs DM baseline | Server `quote_leads` count (if `D-03=b`) or owner log |
| Self-serve Admin publishing | 100% of new SKUs/projects/reels posted by owner without developer | Admin `audit_logs` |
| Completed orders / bookings | Tracked end-to-end with zero stock oversells or unverified TrxID approvals | MySQL `orders` / `bookings` / `audit_logs` |
| Local Search visibility | Indexed EN + BN routes for Khulna solar/LiFePO4 queries | Google Search Console |
| Core Web Vitals (p75 mobile) | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 | Lighthouse CI + CrUX / GSC |
| Availability & Security | 0 critical OWASP 2025 findings; 0 unauthorized cross-user access bugs | Security audit + Playwright E2E |

## 2. User Stories & Acceptance Criteria (High-Level)

1. **Residential/Commercial Visitor — Discover & Estimate:** *As a Khulna buyer, I want to toggle EN/BN, run the Solar & LiFePO4 Load Estimator, read Net Metering Guidelines 2025 eligibility, and send a prefilled WhatsApp quote request so I get an accurate estimate without guessing wattage.*
   - **AC:** Estimator calculates daily kWh, backup hours, suggested inverter kW & battery kWh using configurable constants, labels results *estimate only*, and generates `https://wa.me/8801615920367?text=...` with no `+`/dashes.
2. **Buyer / Installer — Compare & Verify Compatibility:** *As a technical buyer, I want to filter batteries/panels/inverters, compare specs (`৳/kWh`, cycle life, warranty), check CAN/RS485 inverter–battery compatibility, and download verified datasheet PDFs.*
   - **AC:** Catalog filters by category, brand, voltage, wattage, and in-stock status; `৳/kWh` auto-computes from fixed BDT price ÷ kWh; unconfirmed specs display *"Confirm on enquiry"*.
3. **Registered Customer — Purchase & Track:** *As a customer, I want to add fixed-price items to cart, checkout with district-wise delivery fee using COD or manual bKash/Nagad Send Money (TrxID), track my order, download a Bengali-safe PDF invoice, save wishlists, book a site visit, and submit a review.*
   - **AC:** Backend recalculates totals via `bcmath`; stock decrements atomically under `lockForUpdate()`; TrxID is unique and stays `pending_verification` until Admin approves; `/orders/{id}` enforces ownership (403 for other users).
4. **Owner / Admin — Self-Serve CMS & Operations:** *As the business owner, I want an intuitive dashboard to manage EN/BN products, prices (`updated_at` badge), compatibility rules, services, projects, curated Facebook Reels, FAQs, reviews (with consent flag), verification badges (WZPDCL district / Authorized Dealer), quote leads, site-visit bookings, orders, and TrxID verification.*
   - **AC:** Non-admin roles receive `403` on `/api/v1/admin/*`; verification badges default to `off` until evidence file is attached; every mutating admin action writes an `audit_logs` entry.
5. **Staff / Editor *(Optional — `D-02`)*:** *As an assigned helper, I can draft catalog items and update booking notes without deleting records, verifying payments, or editing security/settings.*

## 3. Scope: What Ships in v1 (Phase 1) vs What Does Not (Phase 2 / Out)

**Ships in Phase 1 (Proposed — pending `D-01` & `D-10` sign-off):**
- Public EN (default) + BN (`/bn/...`) storefront modeled on cleaned **Sunvane** visual architecture (`#F2F3F0`, `#FFFFFF`, `#08505E`, `#0B6F82`, `#D6F53B`, `#0E1B1E`, `#5E6B6D`, `#DFE3E0`, `#C2412D`).
- Pages: Home, Products + Product Detail, Solutions/Services (On-Grid + Net Metering 2025, Hybrid, Off-Grid, Installation), Projects/Gallery, Reels strip/page, Calculator, Compatibility Matrix, Spec Comparison, About, Contact/WhatsApp Quote Builder, FAQ, Privacy Policy (PDPA 2026), Terms & Disclaimers, Cart, Checkout, Order Tracking, Customer Auth/Account, Admin CMS Dashboard.
- Fixed BDT pricing (`request_quote_only` toggle per SKU), district-wise delivery fees (6 core districts + nationwide quote), **COD + manual bKash/Nagad Send Money with TrxID verification**, atomic stock tracking, mPDF invoice download.
- Roles (`visitor`, `customer`, optional `staff`, `admin`), Sanctum auth, email verification, password reset, optional Admin TOTP 2FA, Turnstile on public write/auth forms, Cloudflare `_headers`, R2 media uploads.
- SEO: prerendered static routes + Cloudflare Pages Functions edge Open Graph meta injection, XML sitemap, `robots.txt`, GSC verification, `Organization`/`areaServed` JSON-LD (upgrade to `LocalBusiness` once exact office address/hours confirmed).

**Does NOT Ship in Phase 1 (Deferred to Phase 2 / Non-Goals):**
- Automated bKash/Nagad/SSLCommerz merchant APIs *(payment adapter interface built; live keys need trade license & approval)*
- Courier API auto-booking (Pathao/SteadFast) & SMS/OTP login or Google OAuth
- WhatsApp Business Cloud API bot, AI case-study writer, Google Sheets auto-sync
- Meta Pixel, Conversions API (CAPI), GA4 *(deferred per `5B`)*
- Multi-branch inventory warehouses, multi-vendor marketplace, full dark-mode toggle *(unless requested)*
- Native mobile app & legacy Facebook Messenger Chat Plugin *(retired May 2024)*

## 4. Data Model Summary (See `docs/08-database-connection.md` for Full DDL)

Core MySQL 8 (`utf8mb4_unicode_ci`) tables: `users`, `personal_access_tokens`/sessions, `brands`, `categories`, `products`, `product_specs`, `compatibility_rules`, `services`, `projects`, `reels`, `testimonials`, `faqs`, `delivery_zones`, `site_settings`, `carts`, `cart_items`, `wishlists`, `orders`, `order_items`, `payments`, `bookings`, `quote_leads`, `audit_logs`, `jobs`/`failed_jobs`.

## 5. Edge Cases & Failure States

- **Race condition on last unit in stock:** Concurrent checkouts lock product row (`FOR UPDATE`); loser receives `409 Conflict` with updated stock count.
- **Duplicate/fake bKash/Nagad TrxID:** Unique constraint on `(provider, trx_id)` + Admin manual verification; rejected orders restore stock cleanly inside a DB transaction.
- **Price/duty change during checkout:** Checkout re-prices from DB inside transaction; mismatch returns `409` prompting customer confirmation.
- **Missing Bengali PDF glyphs:** mPDF uses bundled Bengali TTF; startup smoke test asserts rendered invoice contains readable conjuncts.
- **Unverified claims:** WZPDCL enlistment (per-district) and 5-brand dealer badges default `false` until document uploaded; `LocalBusiness` schema waits for verified holding/hours.
- **API down during WhatsApp quote:** Client-side builder still opens `wa.me/8801615920367` with formatted message even if optional lead logging (`D-03=b`) times out.
- **No physical map pin yet:** Fallback renders Khulna Service Area card until exact Shonadanga/Sonadanga holding coordinates are confirmed.
- **In-app Facebook browser:** Test sticky header, horizontal track fallback, and `wa.me` handoff inside FB/Messenger mobile WebView.

## 6. Open Questions (Require Owner / User Answer Before Stage 5 Coding)

- **`D-01`:** Confirm Phase 1 = COD + manual bKash/Nagad TrxID (automated gateway deferred) and confirm all modules above?
- **`D-02`:** Include `staff` role and mandatory Admin TOTP 2FA?
- **`D-03`:** Quote Builder: pure client-side redirect (`a`) or best-effort DB lead save + redirect (`b`)?
- **`D-04`:** Canonical address (`Shonadanga` vs `Sonadanga`), holding/floor no., legal entity name, trade license, DBID, opening hours?
- **`D-05`:** Exact WZPDCL enlisted district(s) & dealer authorization PDFs for Solis, LVTopSun, Growatt, Deye, Jinko Solar?
- **`D-06`:** Real initial SKU list, prices, warranties, datasheets, installation photos, and customer review consent?
- **`D-07b`:** Keep exact Sunvane Teal+Lime palette (`#08505E`/`#0B6F82`/`#D6F53B`) or shift teals toward RR's blue/navy logo? Original logo SVG/PNG?
- **`D-08`:** GitHub repo owner (yours vs client's) and approved modest paid backend/MySQL host?
- **`D-09`:** Domain choice (`.com.bd` via BTCL vs `.com`, registered in owner's name)?
- **`D-10`:** Revised development & hosting fee replacing original `৳6,000` static estimate?
