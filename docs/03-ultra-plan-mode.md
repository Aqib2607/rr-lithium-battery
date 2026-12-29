# 03. Ultra Plan Mode — Playbook & High-Risk Slice Plan

Use this document **before** any non-trivial or sensitive task during Antigravity execution. Never write code in Plan Mode. Stop and wait for explicit approval before editing a single file.

---

## Part A: Reusable Ultra Plan Mode Prompt (Copy-Ready for Future Tasks)

```text
Enter plan mode. Do NOT write any code yet.
Task: [DESCRIBE TASK — e.g., Implement Checkout + Manual bKash/Nagad TrxID + Atomic Stock]
Constraints: 1-month ASAP sprint | React+TS+Vite+Tailwind + Laravel 12+MySQL 8 | Branch agent/rr-lithium-battery | Max 20 files/cycle | No changes to committed migrations/.env/prod config without sign-off.

1. Read docs/memory.md, relevant specs in docs/04-spec-driven-development.md, and every file this task touches; list each file with 1 line on what it does today.
2. Map current behavior vs target behavior.
3. Propose 2–3 approaches with real tradeoffs: complexity, risk, blast radius.
4. Pick one and justify it in 3 lines.
5. Break it into steps small enough to verify one at a time, each with its own check.
6. List risks + the exact rollback for each.
7. Flag anything touching [AUTH / PAYMENTS / PROD DATA] for explicit sign-off.
Then stop. Show the plan and wait for approval before touching a single file.
```

---

## Part B: Pre-Build Ultra Plan — Highest-Risk Slice (`AUTH + RBAC + ORDERS + ATOMIC STOCK + MANUAL bKash/Nagad TrxID`)

**Task:** Build and verify the transactional core of RR Lithium Battery before UI polish.  
**Constraints:** Target launch ~Jan 29, 2027 · Laravel 12 + MySQL 8 + React/TS · Branch `agent/rr-lithium-battery` · No live payment gateway keys in Phase 1 · Zero overselling, zero IDOR, zero client-trusted pricing.

### 1. Target Files Touched (Pre-Implementation Map — Verify Actual Paths After Scaffold)

*(No repo exists yet; each entry describes its planned responsibility.)*

- `backend/database/migrations/*_create_users_and_auth_tables.php` — Users, roles, password resets, sessions/tokens, 2FA columns.
- `backend/database/migrations/*_create_orders_and_payments_tables.php` — `orders`, `order_items`, `payments`, `delivery_zones`, `audit_logs`.
- `backend/app/Models/User.php`, `Order.php`, `OrderItem.php`, `Payment.php`, `Product.php`, `AuditLog.php` — Explicit `$fillable`, casts, relationships.
- `backend/app/Policies/OrderPolicy.php`, `PaymentPolicy.php`, `BookingPolicy.php` — Strict RBAC & owner-only read rules.
- `backend/app/Http/Middleware/PreventBackHistory.php` — Adds `Cache-Control: no-store` on auth/admin responses.
- `backend/app/Http/Requests/StoreOrderRequest.php`, `SubmitManualPaymentRequest.php`, `VerifyPaymentRequest.php` — Strict allowlist validation.
- `backend/app/Services/OrderService.php` — Atomic `DB::transaction` + `lockForUpdate()` stock & `bcmath` pricing.
- `backend/app/Services/PaymentService.php` — `PaymentAdapterInterface` + `CodAdapter` + `ManualMfsAdapter` (ready for Phase 2 SSLCommerz/bKash API).
- `backend/app/Services/InvoiceService.php` — mPDF Bengali-safe invoice renderer.
- `backend/app/Http/Controllers/Api/V1/OrderController.php`, `Admin/OrderAdminController.php` — Thin API controllers.
- `backend/routes/api.php` — Versioned `/api/v1` routes with `auth:sanctum`, `throttle`, and role middleware.
- `frontend/src/features/checkout/*` — Cart review, district fee preview, COD/TrxID form, error/retry UI.

### 2. Current Behavior vs Target Behavior

| Dimension | Current Behavior | Target Behavior |
| :--- | :--- | :--- |
| Accounts & Roles | None (Facebook DMs only) | `visitor`, `customer`, optional `staff`, `admin` via Laravel Sanctum + Policies |
| Pricing & Fees | Negotiated manually via DM | Fixed BDT catalog price + district delivery fee computed server-side (`bcmath`) |
| Stock Control | Manual mental tracking | Atomic InnoDB `SELECT ... FOR UPDATE` decrement on order placement; atomic restock on cancel/reject |
| Payments | Screenshots in Messenger | `cod` or `manual_bkash` / `manual_nagad` with unique `(provider, trx_id)` + Admin verify/reject audit trail |
| Invoices | Hand-written / none | Server-generated Bengali-safe PDF (`mPDF`) accessible strictly to order owner or admin |
| Cross-User Access | N/A | `403` / `404` enforced on `/orders/{id}`, `/invoices/{id}`, `/bookings/{id}`, `/admin/*` |

### 3. Approaches & Tradeoffs

| Approach | Complexity | Risk | Blast Radius |
| :--- | :--- | :--- | :--- |
| **A. Direct controller logic + Eloquent saves** | Low | **High** (race conditions, duplicated price math, messy Phase 2 gateway rewrite) | Wide across controllers |
| **B. Service layer + `PaymentAdapterInterface` + InnoDB `lockForUpdate()`** | Medium | **Low** (centralized invariants, easy unit/feature testing, clean Phase 2 gateway swap) | Contained in `app/Services/` |
| **C. Event-sourced queue ledger (Redis + Horizon + Workers)** | High | Medium-High (infra cost, worker failures, overkill for single-shop launch volume inside 1 month) | Full infra footprint |

### 4. Selected Approach (3-Line Justification)

**Pick Approach B (Service layer + `PaymentAdapterInterface` + InnoDB `lockForUpdate()`).**  
It enforces server-side pricing, unique TrxID handling, and oversell prevention with zero extra infrastructure (no Redis/Horizon required on launch).  
When RR acquires a trade license and merchant API keys in Phase 2, automated bKash/Nagad/SSLCommerz plugs cleanly into the same adapter interface.

### 5. Small, Independently Verifiable Steps

1. **DB Migrations + Models:** Create users/roles/orders/payments/audit migrations; run `migrate` & `migrate:rollback --step=1` → verify schema & rollback.
2. **Auth + Policies + `PreventBackHistory`:** Wire Sanctum login/register/logout/reset; run PHPUnit tests proving unauthenticated `401`, wrong-role `403`, cross-user IDOR `403`.
3. **B2B/District Pricing & Stock `OrderService`:** Write transactional checkout with `bcmath` + `lockForUpdate()`; test concurrent double-purchase of last unit (1 succeeds `201`, 1 fails `409`).
4. **Manual MFS Payment Adapter + Unique TrxID:** Implement `CodAdapter` & `ManualMfsAdapter` + Admin verify/reject; test duplicate TrxID returns `422`/`409` and reject restores stock.
5. **Invoice PDF Spike (`mPDF` Bengali):** Render 1 sample invoice with Bengali customer name + address + `৳` amount; visually inspect conjunct rendering before integrating.
6. **Frontend Checkout Integration:** Connect React checkout form to `/api/v1/orders`; test unhappy paths (price changed `409`, out of stock, expired session `401`).

### 6. Risks & Exact Rollbacks

| Risk | Likelihood / Impact | Exact Rollback |
| :--- | :--- | :--- |
| Stock lock deadlock under burst traffic | Low / Medium | Retry transaction once with deterministic product-ID sort order (`orderBy('id')`); if migration needed, revert code commit + `php artisan migrate:rollback --step=1` |
| Duplicate TrxID accepted due to casing/whitespace | Medium / High | Normalize `strtoupper(trim($trxId))` before validation & unique DB index; reverse bad verification via compensating admin refund/cancel entry |
| Sanctum cookie CSRF failure on cross-subdomain prod | High / High | Test staging with exact prod subdomain pairing (`www.` vs `api.`). Rollback: revert `config/sanctum.php` & CORS commit to prior verified state |
| mPDF memory spike or broken Bengali shaping | Medium / Medium | Bundle single-weight/subset TTF + cap request memory; fallback: HTML print-optimized invoice view served cleanly with `Hind Siliguri` webfont |

### 7. Explicit Sign-Off Gates (Flagged for Owner/User Approval)

- **[AUTH]:** Role matrix (`staff` permissions? mandatory Admin TOTP 2FA?), session TTL, password-reset email provider.
- **[PAYMENTS]:** Official bKash/Nagad Send Money phone numbers to display at checkout (do NOT assume `01615-920367` accepts merchant/personal transfers without owner confirmation!), COD advance-deposit rules for outside Khulna.
- **[PROD DATA]:** Any destructive migration, seeder wipe, manual order cancellation/restock override, or historical PII export.
