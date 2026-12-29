# 06. Implementation Plan — 4-Week ASAP Build Sequence

**Rule:** Every single step leaves the app **compiling and runnable**. Put the **riskiest unknowns first**. Maximum **20 changed files per cycle**. **Wait for explicit `"go"` between major gates.**  
**Target Window:** Dec 29, 2026 → ~Jan 29, 2027 (4 weeks, contingent on Stage 4 `Approved`, `D-01`–`D-10`, and owner-supplied assets).

**Legend:** Size `[S]` (<0.5 day) · `[M]` (0.5–1.5 days) · `[L]` (1.5–3 days) · `MIGRATION` = schema change · `DEP` = new package · `GATE` = stop for sign-off.

---

## Track 1: Lovable Free-Tier Frontend Foundation (Days 1–3)

*(Lovable handles frontend ONLY with typed mock boundaries in `src/api/mocks/` — expect free-tier credit limit around Phase L2/L3; Antigravity resumes seamlessly from repo state.)*

1. **[L1 — `M`] Design Tokens, Fonts & Shell (`DEP`):** Initialize React+TS+Vite+Tailwind+shadcn/ui, `tokens.css` (cleaned Sunvane tokens), `Instrument Sans`/`Instrument Serif`/`Inter`/`Fragment Mono` + `Hind Siliguri`, EN/BN context, Fixed Pill Navbar, Footer, Mobile Drawer. *Verify:* `npm run build` passes; EN/BN toggle switches `<html lang>` cleanly with zero broken conjuncts.
2. **[L2 — `M`] Home Page Marketing Sections (Mock Data):** Hero (poster-first + pause toggle), Why Solar & LiFePO4 bento, Solutions track (desktop pin / mobile stack), How It Works stepped cards, Verified Snapshot, Stacked Projects, Reels thumbnails, Testimonials (3 placeholder-flagged slots), FAQ accordion, WhatsApp Quote Builder (`wa.me/8801615920367`). *Verify:* Responsive at `375px`, `810px`, `1280px`; click-to-chat URL matches regex.
3. **[L3 — `M`] Storefront & Tool Views (Mock Data):** Products list/filters, Product detail, Load Estimator, Spec Comparison, Compatibility Matrix, Cart drawer, Checkout mock UI, Account & Admin shell routes. *Verify:* Zero console errors; `npm run build` & `tsc --noEmit` green; push to GitHub. **`GATE` — Lovable Handoff to Antigravity.**

---

## Track 2: Antigravity Onboarding & Risk-First Backend (Days 4–12)

4. **[A0 — `S`] Repo Audit, Restructure & Memory Init:** Read `docs/memory.md`, inspect actual Lovable export, create branch `agent/rr-lithium-battery`, relocate Lovable Vite app into `frontend/` (if staying monorepo), remove leftover Framer/unused mock bloat, initialize `backend/` (Laravel 12) + `docs/memory.md` baseline. *Verify:* Both `frontend` (`npm run build`) and `backend` (`php artisan --version`) run cleanly. **`GATE`: Show dry-run plan first.**
5. **[A1 — `M`] Risk Spike #1 — Bengali Invoice PDF (`mPDF`) + MySQL `utf8mb4` (`DEP`, `MIGRATION`):** Verify PHP 8.3+, `ext-bcmath`, install `mpdf/mpdf` *(pending sign-off)*, configure `MySQL 8 utf8mb4_unicode_ci`, render 1 Bengali+English invoice PDF test containing conjuncts & `৳12,500`. *Verify:* Visual inspection confirms crisp Bengali shaping; `php artisan migrate:status` works.
6. **[A2 — `M`] Risk Spike #2 — Sanctum Cookie Auth, CORS, CSRF & `PreventBackHistory` (`MIGRATION`):** Run users/sessions/resets/audit migrations + `down()` rollback check; wire register/login/logout/me/forgot/reset + `role` middleware + `PreventBackHistory` + optional Admin 2FA (`D-02`). *Verify:* Feature tests pass (`401`, `403` role mismatch, `429` brute-force, `200`/`204` cookie flow). **`GATE [AUTH]`.**
7. **[A3 — `M`] Risk Spike #3 — Cloudflare Pages SEO/OG Function:** Create `frontend/functions/_middleware.ts` (or route handler) for `/products/:slug` & `/projects/:slug` meta/OG injection + build-time prerendering for static EN/BN routes (`vite-react-ssg` or static snapshot script). *Verify:* `curl` preview shows populated `<title>` & `og:image` in raw HTML (not empty `<div id="root">`).
8. **[A4 — `L`] Core Catalog, Compatibility & Content Schema + API (`MIGRATION`):** Migrate `brands`, `categories`, `products`, `product_specs`, `compatibility_rules`, `services`, `projects`, `reels`, `faqs`, `site_settings`, `delivery_zones`. Build public read + Admin CRUD controllers, Form Requests, R2 upload service (`DEP` `league/flysystem-aws-s3-v3`), badge evidence gate (`422` without doc). *Verify:* Feature tests + `php artisan db:seed --class=DemoCatalogSeeder` (dev only) + rollback test.
9. **[A5 — `L`] Cart, Checkout, Atomic Stock & Manual bKash/Nagad TrxID (`MIGRATION`):** Migrate `carts`, `cart_items`, `wishlists`, `orders`, `order_items`, `payments`, `idempotency_keys`, `bookings`, `quote_leads`, `testimonials`. Implement `OrderService` (`lockForUpdate`, `bcmath`), `PaymentAdapterInterface` (`CodAdapter`, `ManualMfsAdapter`), unique TrxID guard, `OrderPolicy`/`BookingPolicy`/`InvoicePolicy`, `InvoiceService`. *Verify:* Concurrent last-unit test (`1×201, 1×409`), duplicate TrxID `422`, reject restores stock, IDOR `403`. **`GATE [PAYMENTS]`.**

---

## Track 3: Frontend Completion, Integration & Admin CMS (Days 13–21)

10. **[A6 — `L`] Wire Frontend Public Storefront & Tools to Real API:** Complete any screens unfinished by Lovable free tier; replace `src/api/mocks/` with typed `src/api/client.ts` (TanStack Query, CSRF handshake, standardized error handling). Wire Products, Detail, Compare, Compatibility, Calculator, Quote Builder (`D-03`), Projects, Reels, Reviews, FAQ, Privacy/Terms. *Verify:* Network tab shows real `/api/v1/*` data; zero mocks left in prod paths.
11. **[A7 — `M`] Wire Cart, Checkout, Tracking & Customer Account:** Connect Auth pages, Cart drawer, Checkout (COD/TrxID + `Idempotency-Key`), public masked Order Tracking, Account Orders + mPDF Download, Bookings, Wishlist, Review submit. *Verify:* Manual end-to-end purchase + Bengali PDF download passes.
12. **[A8 — `L`] Build Self-Serve Admin Dashboard CMS:** Overview KPIs, searchable/sortable/paginated tables for Products/Datasheets, Orders + TrxID Verify/Reject, Bookings, Quote Leads, Brands/Badges (evidence upload), Compatibility, Services, Projects, Reels, Testimonials (consent toggle), FAQs, Delivery Zones, Settings, Audit Log. *Verify:* Non-admin hits `403`; owner posts a test product in EN+BN and views it live immediately.

---

## Track 4: Hardening, QA, Launch & Handover (Days 22–30)

13. **[A9 — `M`] Security, Accessibility, Performance & Dead-Code Pass:** Run full `docs/09-security-audit.md` checks (`npm audit`, `composer audit`, `_headers` CSP/HSTS/`nosniff`, secret scan, Turnstile test); run `docs/12-dead-code-cleanup.md` (remove unused mocks/shadcn/assets); verify Lighthouse mobile p75 budgets + WCAG 2.2 AA keyboard/contrast audit. *Verify:* Clean audit report + build passes.
14. **[A10 — `M`] Playwright E2E Suite & GitHub Actions CI (`DEP`):** Write tests per `docs/11-e2e-testing.md` (happy + unhappy paths + IDOR + TrxID + calculator + EN/BN); configure CI (lint, typecheck, PHPUnit, Vitest, Playwright, build). *Verify:* CI green on `agent/rr-lithium-battery`.
15. **[A11 — `M`] Staging → Production Deploy, Domain & Owner Training (`GATE [PROD DATA]`):** Deploy FE to Cloudflare Pages (`frontend/`), BE + MySQL 8 to approved paid host, configure R2 bucket + HTTPS + backups + cron (daily DB backup + queue if needed); verify `/healthz`, OG tags via Meta Sharing Debugger, XML sitemap in GSC; run clean `ProdSeeder` (zero demo items); connect owner's chosen domain (`D-09`); hand over credentials + brief BN owner guide for self-posting & TrxID verification. *Verify:* Live smoke test across Android Chrome + FB in-app WebView.

---

## Checkpoints Summary

| Week | Target Milestone | Blocker to Watch |
| :--- | :--- | :--- |
| Week 1 | Lovable handoff + `A0–A3` spikes green | Free-tier credit limit, mPDF Bengali font, Sanctum CORS |
| Week 2 | `A4–A5` complete API + DB + atomic orders | Concurrent stock locking, R2 bucket credentials |
| Week 3 | `A6–A8` full live FE + Admin CMS | Missing real SKUs/photos (`D-06`), EN/BN copy polish |
| Week 4 | `A9–A11` security, E2E, deploy, owner handover | Domain approval (`D-09`), paid backend host (`D-08`), final fee (`D-10`) |
