# 11. E2E Test Your Application — Playwright Strategy & CI Plan

**Stack:** Playwright (`@playwright/test`) driving React/TS/Vite frontend + Laravel 12 API + isolated MySQL test DB (`rrlb_test`).  
**CI:** GitHub Actions (`.github/workflows/ci.yml`) — headless in CI, headed locally (`npx playwright test --headed`) for debugging.  
**Artifacts:** Screenshots, videos, and traces saved **on failure only** (`trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`).

---

## 1. Core Principles

- **Money paths first:** Auth/Checkout/TrxID/Admin Verify/Invoice before cosmetic pages.
- **Test what the user sees**, not React component state or CSS classes.
- **Resilient selectors:** Use `getByRole()`, `getByLabel()`, `getByPlaceholder()`, and explicit text — **never** brittle `.css-1a2b3 > div:nth-child(3)` chains.
- **Independent tests:** Zero shared mutable state between specs; tests run in any order, each seeding or resetting its own uniquely prefixed data via a **test-only** helper (disabled in production!).
- **At least 1 unhappy path per flow:** bad input, duplicate TrxID, insufficient stock, expired session, unauthorized `/admin` jump, IDOR `403`, or simulated network `500`.

---

## 2. Test Suite Matrix (EN + BN Coverage)

| Spec File | Flow (Happy Path) | Required Unhappy Path(s) |
| :--- | :--- | :--- |
| `01-auth-rbac.spec.ts` | Register customer → verify email stub → login → reload preserves session → logout | Wrong password shows generic error; 6th rapid login hits `429`; customer visiting `/admin` gets blocked (`403`/redirect); logout + Back button cannot view `/account` or `/admin` |
| `02-catalog-bilingual.spec.ts` | Browse `/products`, filter by category/voltage/in-stock, toggle `EN → বাংলা` (`<html lang="bn">`), compare 2 products (`৳/kWh`), inspect compatibility matrix | Invalid slug shows 404 screen; comparing >4 items blocked; quote-only SKU disables Add-to-Cart |
| `03-calculator-whatsapp.spec.ts` | Add Fan + Fridge + Backup hours → verify non-zero kW & kWh estimate → check generated `wa.me/8801615920367?text=...` URL (no `+`/dashes) | Negative wattage inline error; API `500` on optional lead log (`D-03=b`) still opens WhatsApp directly |
| `04-checkout-cod-mfs.spec.ts` *(Money Path)* | Login → Add fixed-price battery → select `Khulna` delivery zone → place **COD** order → verify order appears in `/account` → download PDF invoice (`Content-Type: application/pdf`) | Out-of-stock / concurrent `409` displays updated stock error; **duplicate bKash TrxID** returns `422` |
| `05-admin-cms-verify.spec.ts` *(Money Path)* | Admin logs in → creates EN/BN product with valid WebP + PDF → verifies pending manual bKash TrxID → order moves to `processing` → product visible on `/products` | Admin toggling `"Authorized Dealer"` **without** evidence PDF fails `422`; fake `.jpg` (text/PHP content) upload rejected `422`; Staff role (`D-02`) blocked from payment verify (`403`) |
| `06-idor-isolation.spec.ts` | Customer A owns Order A & Booking A | Customer B navigating directly to Order A URL or invoice endpoint gets `403` and sees zero Order A text |
| `07-bookings-reviews.spec.ts` | Submit site-visit booking → Admin marks `scheduled`; submit review with consent → hidden publicly until Admin approves → visible after approval | Past booking date rejected `422`; unapproved review absent on public product page |
| `08-responsive-a11y.spec.ts` | Render Home + Products + Checkout at `375×812`, `810×1024`, `1280×800`; verify zero horizontal overflow, keyboard FAQ accordion, mobile drawer, skip-link | Keyboard Tab/Escape traps absent; focus ring visible |

---

## 3. Target `playwright.config.ts` Skeleton

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false, // Enable true once per-worker DB isolation configured
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://127.0.0.1:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium-desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-android', use: { ...devices['Pixel 7'] } },
  ],
});
```

## 4. Run Commands & Completion Report

- Local headed debug: `npx playwright test --headed --project=chromium-desktop`
- Full CI run: `npx playwright test`
- View failure trace: `npx playwright show-trace test-results/.../trace.zip`
- After running, report actual passed/failed/skipped counts, fix failures, and log output in `docs/memory.md`.

## 5. What This E2E Suite Does NOT Cover (Explicit Blind Spots)

- Real-world bKash/Nagad app transfer execution or automated merchant gateway callbacks (deferred to Phase 2).
- Live availability or playback inside Facebook's third-party Reels player / Facebook in-app WebView quirks (manual Android device smoke check required pre-launch).
- Physical solar hardware, BMS CAN/RS485 cable pinouts, or WZPDCL net-metering utility approval.
- Visual pixel-perfection of Bengali conjunct ligatures inside rendered mPDF invoices (requires human visual check in Step A1/A9).
- Distributed load/DDoS resilience and manual penetration testing (separate pre-launch/post-launch activities).
