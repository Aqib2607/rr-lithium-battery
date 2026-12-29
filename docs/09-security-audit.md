# 09. Find Security Gaps — Threat Model, OWASP Top 10:2025 & Audit Plan

> **Audit Status:** Pre-implementation baseline (zero repository findings exist yet — never fabricate `file:line` bugs before code exists!). Re-run this full checklist during **Step A9** before production launch and log real findings in the table at the bottom.

---

## 1. Adversarial Audit Prompt (Copy-Ready for Step A9 in Antigravity)

```text
Audit this codebase for security gaps. Attack it like you want in.
Focus areas: AUTH / RBAC / MANUAL bKash-Nagad TrxID PAYMENTS / STOCK / FILE UPLOADS / USER PII.
Check:
- Secrets in code, config, Vite bundles, or git history
- Injection: SQL, XSS (EN/BN & markdown/URLs), command injection, path traversal, mass assignment
- Auth: routes missing middleware, weak sessions, open redirects, PreventBackHistory, 2FA bypass, deactivated user session kill
- IDOR: can Customer A read Customer B's order, invoice PDF, booking, or wishlist?
- File uploads + input validation on every form (magic bytes, SVG block, double extensions, R2 keys)
- Dependency CVEs (npm audit + composer audit — read actual output)
- Rate limiting on auth, TrxID verify, leads, bookings, reviews, order tracking
- What leaks through error messages, stack traces, and logs
Rank findings by severity with exact file:line, fix Critical/High now, and list remaining items as tickets with effort estimates.
```

---

## 2. OWASP Top 10:2025 Control Map (Tailored to RR Lithium Battery)

| OWASP 2025 | RR Risk Surface | Mandatory Control | Verification |
| :--- | :--- | :--- | :--- |
| **A01:2025 Broken Access Control** *(incl. SSRF)* | URL jumping to `/admin`, reading other users' `/orders/{no}` or `/invoice`, SSRF if fetching remote Reel thumbnails | Server-side Laravel Policies on every resource; `role` middleware on `/admin/*`; **never** fetch arbitrary user-supplied URLs server-side (allowlist `facebook.com` link only, upload thumbnails directly!) | PHPUnit + Playwright IDOR (`403`) & SSRF unit check |
| **A02:2025 Security Misconfiguration** | Missing CSP/HSTS headers, `APP_DEBUG=true` in prod, permissive CORS `*`, open directory listing | Cloudflare Pages `_headers` (see §3); `APP_DEBUG=false`; exact `CORS_ALLOWED_ORIGINS`; disabled unused PHP extensions | `curl -I` header check + env audit |
| **A03:2025 Software Supply Chain Failures** | Compromised npm/composer packages, unpinned scripts | Committed `package-lock.json` & `composer.lock`; `npm audit --omit=dev` + `composer audit` in CI; ban unnecessary dependencies | CI audit step |
| **A04:2025 Cryptographic Failures** | Plaintext passwords, unencrypted 2FA secrets, HTTP traffic, exposed TrxIDs | `Argon2id` password hashing (`Hash::make`); Laravel `encrypted` cast on `two_factor_secret`; HTTPS/TLS everywhere; `SESSION_SECURE_COOKIE=true`; mask phone/address in public order-track | Code review + SSL Labs / curl |
| **A05:2025 Injection** | SQLi in product filters, DOM XSS in EN/BN titles or `wa.me` previews, command injection in PDF/image processing, path traversal in filenames | Eloquent parameterized queries + allowlisted `sort` enum; React auto-escaping (ban `dangerouslySetInnerHTML`); pure-PHP mPDF (no shell `exec`); UUID R2 storage keys; strict Form Request validation | Static grep + malicious payload tests |
| **A06:2025 Insecure Design** | Client-trusted prices/totals, overselling last battery, duplicate TrxID reuse, fake "Authorized Dealer" badges | `bcmath` DB-price recomputation; `lockForUpdate()`; unique `(provider, trx_id)`; evidence-doc gate (`422`) on verification badges | Feature concurrency & tampering tests |
| **A07:2025 Authentication Failures** | Brute-force login, user enumeration, weak passwords, stale sessions on deactivate | Rate limits (`5/min` login); non-enumerating forgot-password; min 10-char passwords; optional Admin TOTP 2FA; delete sessions on `is_active=false`; `PreventBackHistory` header | PHPUnit auth suite |
| **A08:2025 Software or Data Integrity Failures** | Unsigned third-party JS/CDNs, untrusted external datasheet PDFs | Host fonts/assets or use trusted Google Fonts + strict CSP; R2 uploads validated by `finfo` magic bytes; lockfiles pinned | CSP check + upload test |
| **A09:2025 Security Logging & Alerting Failures** | Silent TrxID fraud, unnoticed repeated 401/403 spikes | Append-only `audit_logs` on auth/role/price/payment/badge changes; structured JSON logs with `request_id` (PII/secrets scrubbed!) | Verify `audit_logs` rows in feature tests |
| **A10:2025 Mishandling of Exceptional Conditions** | Stack traces leaked to buyers, partial stock decrement on crash, unhandled API timeout on quote | Central exception handler returning generic `500` JSON + `request_id`; DB transactions rollback atomically on error; WhatsApp builder fails open to direct `wa.me` | Force-throw test (`APP_DEBUG=false`) |

---

## 3. Cloudflare Pages Security & Caching Headers (`frontend/public/_headers`)

*(Remember: Cloudflare `_headers` do NOT apply to Pages Functions responses — set matching headers inside `functions/_middleware.ts` too!)*

```text
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://*.r2.dev https://*.rrlithiumbattery.com; frame-src https://challenges.cloudflare.com https://www.google.com; connect-src 'self' https://api.REPLACE_DOMAIN; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://wa.me

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate
```

*(Replace `REPLACE_DOMAIN` and R2 custom domain during Step A11; do NOT enable HSTS `preload` until all subdomains serve verified HTTPS permanently. Test Turnstile + Google Maps iframes with CSP in staging before launch.)*

---

## 4. Rate Limiting Table

| Endpoint | Limit | Key |
| :--- | :--- | :--- |
| `POST /api/v1/auth/login` | `5 / minute` | `email + IP` |
| `POST /api/v1/auth/register` | `5 / minute` | `IP` |
| `POST /api/v1/auth/forgot-password` | `3 / minute` | `email + IP` |
| `POST /api/v1/leads` | `5 / minute` | `IP` (+ Turnstile) |
| `POST /api/v1/bookings` | `5 / minute` | `IP` (+ Turnstile) |
| `GET /api/v1/orders/track` | `5 / minute` | `IP` |
| `POST /api/v1/orders` | `10 / minute` | `user_id` |
| `POST /api/v1/reviews` | `3 / hour` | `user_id` |
| `POST /api/v1/admin/uploads` | `20 / minute` | `admin user_id` |
| General public reads | `120 / minute` | `IP` |

---

## 5. File Upload Hardening Checklist

- Allowed images: `image/jpeg`, `image/png`, `image/webp` (max `5 MB`). Reject `.svg`, `.html`, `.php`, `.js`, double extensions (`.php.jpg`).
- Allowed datasheets/certificates: `application/pdf` (max `15 MB`). Store authorization certificates in a **private R2 prefix** served only to admins (never expose confidential license PDFs publicly!).
- Verify real MIME via server-side `finfo` magic bytes (never trust client `Content-Type` header).
- Re-encode/strip EXIF metadata from uploaded customer/project images where feasible.
- Force `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff` on PDF downloads.

---

## 6. Bangladesh Legal & Privacy Compliance (2026)

- **Personal Data Protection Act, 2026 (Law 63 of 2026):** Section 15 notice obligations — publish tailored EN + BN Privacy Policy (`গোপনীয়তা নীতি`) disclosing collected fields, purpose, third-party processors (Cloudflare, backend/DB host, R2), retention period, consent withdrawal, and data-subject rights (access, correction within 30 days, erasure, complaint pathway). Store `consent_pdpa_at` on `quote_leads`, `bookings`, and `consent_to_publish` on `testimonials`.
- **Cyber Protection Act, 2026:** Follow breach containment, logging, and lawful-processing practices (replaces repealed Cyber Security Ordinance 2025).
- **Consumers' Right Protection Act, 2009:** Keep prices, warranties, net-metering disclaimers, and product specs truthful; honor stated return/warranty policy; retain order/invoice records auditable server-side (remember 30-day statutory consumer complaint window).
- **DBID (`dbid.gov.bd`):** Free government registration available once the website is live; display DBID in footer once issued.

---

## 7. Security Findings Register (Populate During Step A9)

| ID | Severity | OWASP Cat | File : Line | Issue Summary | Fix / Ticket | Effort | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| *—* | *—* | *—* | *Pre-code* | *No repository audited yet. Run Step A9 audit after Track 3.* | *—* | *—* | *Pending* |
