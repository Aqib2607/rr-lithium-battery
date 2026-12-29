# 10. Debug an Error Fast — Evidence-First Protocol & RR Failure Playbook

**Rule:** Never guess. Never apply shotgun fixes. Prove or kill every hypothesis with logs or a minimal reproducing test before editing production code.

---

## 1. Copy-Ready Debugging Prompt (8-Step PDF Protocol)

```text
Debug this error. Do NOT guess.
Error: [PASTE FULL ERROR + STACK TRACE + request_id]
When it happens: [EXACT STEPS TO REPRODUCE + ENV (local/staging/prod) + USER ROLE + LOCALE]

1. Read the stack trace and open the exact files involved.
2. State expected vs actual behavior in 1 line.
3. List 3 hypotheses, ranked by likelihood.
4. Prove or kill each hypothesis with logs or a tiny test — evidence, not vibes.
5. Fix the root cause, not the symptom.
6. Search the repo for the same pattern — if it can break here, it breaks elsewhere.
7. Add a regression test that fails without the fix and passes with it.
8. Summarize in 2 lines why it broke and why it cannot break this way again.
Then update docs/memory.md.
```

---

## 2. RR Lithium Battery — Likely Failure Modes & Fast Triage

| Symptom | Top Hypotheses to Test First | Evidence Command / Inspection | Regression Test |
| :--- | :--- | :--- | :--- |
| **HTTP `419 Page Expired` / `401` right after login** | 1. Missing `/sanctum/csrf-cookie` call before POST. 2. `SANCTUM_STATEFUL_DOMAINS` / `SESSION_DOMAIN` mismatch between FE & API. 3. Missing `withCredentials: true` or `supports_credentials: true` in CORS. | Inspect browser `Set-Cookie` + `X-XSRF-TOKEN` header; run `php artisan config:show sanctum` & `cors`. | Playwright login + reload `/account` session check |
| **Bengali PDF invoice shows boxes (`□□□`) or broken conjuncts** | 1. Wrong PDF library (`DomPDF` instead of `mPDF`). 2. Missing Bengali TTF in `fontDir` or `autoLangToFont=false`. 3. DB column not `utf8mb4`. | Render single sample string `খুলনা সোনাডাঙ্গা লিথিয়াম` to PDF; check `SHOW FULL COLUMNS FROM orders`. | Feature test asserting `PDF` generated non-empty + manual visual check |
| **WhatsApp link fails or drops text on Android** | 1. Number contains `+`, `-`, or spaces (`+880 1615-...`). 2. Unencoded `&` or newlines in message text. | Log exact output href from `buildWhatsAppUrl()`; verify regex `^https://wa\.me/8801615920367\?text=`. | Vitest unit test covering Bengali + `&` + `%` + newline inputs |
| **Shared Facebook/WhatsApp link shows blank preview** | 1. Request hit static SPA shell bypassing Pages Function. 2. Function threw timeout calling API. 3. `og:image` blocked or relative path. | `curl -A "facebookexternalhit/1.1" -sS https://DOMAIN/products/SLUG \| grep -i "og:"` | Smoke check in Meta Sharing Debugger + CI `curl` check |
| **Two orders buy last unit (`stock_qty` goes negative)** | 1. Missing `DB::transaction` or `lockForUpdate()`. 2. `stock_qty` checked outside transaction. | Check MySQL `SHOW ENGINE INNODB STATUS` + inspect `OrderService::placeOrder()`. | Parallel checkout feature test expecting `1×201, 1×409` |
| **BDT invoice totals off by 0.01** | 1. JS float math used for total instead of backend `bcmath`. 2. Rounding applied per line inconsistently. | Compare `bcadd`/`bcmul` outputs against stored `DECIMAL(12,2)` columns. | PHPUnit test with fractional quantity/discount edge cases |
| **Admin R2 upload fails with `403` / `422` / CORS** | 1. `finfo` rejected valid WebP/PDF due to temp path. 2. R2 bucket CORS missing FE origin. 3. Missing `storage`/`aws` env var. | Check Laravel log by `request_id` + test `curl` preflight `OPTIONS`. | Feature test uploading valid JPG/WebP/PDF + rejecting fake PHP-as-JPG |
| **User sees cached Admin screen after logout + Back button** | 1. `PreventBackHistory` middleware missing on route group. 2. Browser bfcache restored stale SPA state without re-checking `/auth/me`. | Check `curl -I` for `Cache-Control: no-store`; trigger `pageshow` listener in SPA. | Playwright logout → `page.goBack()` → redirected to `/login` |

---

## 3. Structured Logging & Triage Conventions

- Every API response returns `X-Request-Id` header matching `error.request_id` in JSON and Laravel's structured JSON log context.
- **Never log:** passwords, `XSRF-TOKEN`, session cookies, API secrets, full customer addresses, or raw `Authorization` headers.
- Log TrxIDs masked (`****4F2A`) in general logs; keep full value strictly in `payments` table visible only to authorized Admin.

## 4. Two-Line Post-Mortem Template (Paste Into `docs/memory.md` / Commit Body)

```text
Root cause: [1 exact line explaining WHY it failed]
Prevention: [1 exact line citing the regression test / guardrail preventing recurrence]
```
