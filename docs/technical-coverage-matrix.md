# Technical Coverage Matrix — RR Lithium Battery (Stage 3)

Evaluates **every engineering topic** from the authoritative project workflow across all 5 categories.  
**Classifications:** `Required` (Phase 1 launch blocker) · `Optional` (helpful if budget/time allows) · `Deferred` (Phase 2+) · `Not Applicable` (unnecessary for this architecture).

---

## 1. Infrastructure, Scaling & Networking

| Topic | Classification | Rationale | Related Doc | Phase | Verification Method |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Load balancing | Deferred | Single regional business storefront; modest traffic served by Cloudflare CDN + single PHP-FPM host | `06` | Phase 2 | Cloud infra architecture review |
| Rate limiting | Required | Protect login, forgot-password, TrxID verify, bookings, quote leads, tracking | `04`, `09` | A2 / A5 | PHPUnit `429` burst test |
| Caching | Required | Static immutable `/assets/*` CDN cache + 5-min edge cache for `/seo-meta` + Laravel config/route cache | `05`, `09` | A3 / A11 | `curl -I` `Cache-Control` check |
| CDNs | Required | Cloudflare Pages global edge CDN for React assets & R2 media | `05`, `06` | A11 | Response header `cf-cache-status` |
| Timeouts | Required | 3s client timeout on optional lead log (fail-open to `wa.me`); HTTP/DB timeouts configured | `04`, `10` | A6 / A11 | Simulated delay test |
| Retries | Optional | Idempotent GET retries via TanStack Query (`retry: 1`); **no blind POST retries** without `Idempotency-Key` | `04` | A6 | Frontend API unit test |
| Idempotency | Required | Prevent duplicate orders/stock decrements via `Idempotency-Key` header + unique DB constraint | `03`, `04`, `08` | A5 | Duplicate POST feature test |
| Circuit breakers | Not Applicable | Only 1 optional external API call (Turnstile) in Phase 1; revisit when payment/courier APIs added | `04` | Phase 2 | Architecture review |
| Proxies | Required | Cloudflare reverse proxy + proper Laravel `TrustProxies` so real client IP powers rate limits | `09` | A11 | Verify client IP in test log |
| API gateways | Not Applicable | Single Laravel 12 REST API behind Cloudflare proxy; gateway adds zero Phase 1 value | `AI.md` | N/A | Architecture review |
| Docker | Optional | Useful for reproducible local/VPS backend deploy; skip if managed PHP host is simpler for owner | `06` | A11 | `docker compose config` *(if used)* |
| Queues | Optional | Sync/DB queue driver only if password-reset/order emails slow requests (no Redis required Phase 1) | `08` | A11 | `jobs` table + worker test |
| HTTPS/TLS | Required | Full HTTPS on Cloudflare Pages, R2, and backend API; strict cookie flag | `09` | A11 | `curl -I` TLS + redirect test |
| Webhooks | Deferred | Needed only for Phase 2 automated bKash/Nagad/SSLCommerz & courier callbacks | `03`, `04` | Phase 2 | HMAC signature + replay test |
| Background jobs | Optional | Async email dispatch & daily DB backup dump | `08` | A11 | Log/backup check |
| Cron | Required | Scheduled daily MySQL backup + expired session/cart prune (`schedule:run`) | `08` | A11 | Crontab verify + restore drill |
| Cache invalidation | Required | Purge/short-TTL edge meta cache on product/project edit; hashed Vite assets auto-bust | `04`, `09` | A3 / A8 | Edit product → verify OG refresh |
| Scaling models | Deferred | Vertical VPS scaling handles thousands of daily visits before horizontal scaling needed | `06` | Phase 2 | Monthly metric review |
| Stateless services | Required | FE static bundle stateless; API stateless except MySQL `sessions` table | `08` | A2 | Review controller state |
| Graceful shutdown | Optional | Standard PHP-FPM reload + transaction rollback safety on deploy | `06` | A11 | Zero-downtime deploy smoke |

## 2. Security, Authentication & Privacy

| Topic | Classification | Rationale | Related Doc | Phase | Verification Method |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Environment variables | Required | Zero hardcoded configs/URLs; `.env.example` tracked, `.env` ignored & hook-blocked | `08`, `14` | A0 | Pre-commit secret scan |
| Secrets | Required | Strong DB/APP_KEY/R2/Turnstile secrets in host vault only; never in frontend `VITE_*` | `09`, `14` | A0 / A11 | Built bundle grep + `gitleaks` |
| Authn / Authz | Required | Sanctum authentication + Laravel Policy authorization on every protected endpoint | `04`, `09` | A2 | PHPUnit `401`/`403` suite |
| Input validation | Required | Server Form Requests + client Zod; strict allowlists on `sort`, `district`, `facebook_url` | `04`, `09` | A4 / A5 | `422` validation tests |
| 2FA (TOTP) | Optional | Recommended for `admin` owner account (pending `D-02` confirmation) | `03`, `04`, `09` | A2 | 2FA flow test |
| SQL Injection | Required | Eloquent/PDO bound params only; zero concatenated SQL | `08`, `09` | A4 / A9 | Code grep + quote payload test |
| XSS | Required | React escaping (no `dangerouslySetInnerHTML`), strict CSP, URL scheme allowlist (`https://` / `wa.me`) | `05`, `09` | A6 / A9 | Payload test + CSP header |
| CSRF | Required | Sanctum cookie CSRF (`XSRF-TOKEN`) + `SameSite=Lax` | `04`, `09` | A2 | Missing-token POST returns `419` |
| Dependency vulnerabilities | Required | `npm audit --omit=dev` + `composer audit` in CI | `09`, `12` | A9 / A10 | CI audit exit 0 |
| Least privilege | Required | Restricted DB user, scoped read-only MCP/PAT, private R2 cert prefix, `staff` caps (`D-02`) | `07`, `08`, `09` | A2 / A11 | Permission review |
| Uploads | Required | `finfo` magic bytes, block SVG/PHP/HTML, max sizes (5 MB img / 15 MB PDF), UUID R2 keys | `04`, `09` | A4 / A9 | Fake-JPG/SVG upload returns `422` |
| Privacy | Required | Bilingual PDPA 2026 §15 notice, `consent_pdpa_at` on leads/bookings, review consent flag | `04`, `09` | A6 / A11 | Policy review + DB flag test |
| CSP | Required | Restrict `script-src`, `img-src`, `connect-src`, `frame-src` via `_headers` & Pages Function | `09` | A3 / A11 | Browser console + header scan |
| Security headers | Required | `nosniff`, `DENY`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, `PreventBackHistory` | `09`, `10` | A2 / A11 | `curl -I` inspection |
| Clickjacking | Required | `X-Frame-Options: DENY` + CSP `frame-ancestors 'none'` | `09` | A11 | Header test |
| SSRF | Required | No server-side fetch of user-supplied URLs; Reels use validated links + uploaded thumbnails | `09` | A4 / A9 | Code review + bad-URL test |
| Open redirects | Required | Post-login redirect strictly allowlists relative `/` paths; Reel URLs allowlist `facebook.com` | `04`, `09` | A2 / A4 | `?next=https://evil.com` test |
| Path traversal | Required | UUID R2 keys + disallow `../` in filenames/routes/PDF endpoints | `09` | A4 / A5 | Traversal filename test |
| Command injection | Required | Zero shell `exec`/`system`/`proc_open` calls; pure-PHP mPDF | `09`, `AI.md` | A1 / A9 | Repo grep `exec\|shell_exec` |
| Mass assignment | Required | Explicit `$fillable` on every Model; never `$guarded = []` or `$request->all()` | `04`, `09` | A2 / A4 | Register with `role=admin` stays `customer` |
| IDOR | Required | Policy ownership checks on orders, invoices, bookings, wishlist | `04`, `09`, `11` | A5 / A10 | Cross-user Playwright `403` |
| Brute-force controls | Required | Login/forgot-password throttling + Turnstile on public write/auth forms | `04`, `09` | A2 / A9 | `429` burst test |
| Password resets | Required | Expiring hashed reset token + non-enumerating `200` response | `04` | A2 | Feature test |
| Magic links | Deferred | Password + optional 2FA covers Phase 1 cleanly | `04` | Phase 2 | N/A |
| Passkeys | Deferred | Low priority for initial Khulna retail launch | `04` | Phase 2 | N/A |
| SSO | Not Applicable | Single small-business store; no enterprise IdP | `04` | N/A | N/A |
| RBAC | Required | `visitor`, `customer`, optional `staff` (`D-02`), `admin` enforced server-side | `04`, `08`, `09` | A2 | Role matrix test |
| RLS | Not Applicable | Single-tenant MySQL 8 (no multi-tenant DB); isolation via Laravel Policies | `08` | N/A | Policy test suite |
| API keys | Deferred | No public third-party API consumers in Phase 1 (dev PATs/R2 keys via env only) | `07`, `09` | Phase 2 | N/A |
| Token lifecycle | Required | Sanctum cookie session expiry + immediate kill on logout or `is_active=false` | `04` | A2 | Deactivate-user feature test |
| Cookie flags | Required | `HttpOnly`, `Secure` (prod), `SameSite=Lax` | `08`, `09` | A2 / A11 | `curl -I` `Set-Cookie` check |
| Audit logs | Required | Append-only `audit_logs` on auth/role/price/stock/TrxID/badge mutations | `04`, `08`, `09` | A4 / A5 | Admin audit table check |
| Encryption | Required | TLS in transit; Laravel `encrypted` cast for `two_factor_secret`; encrypted off-host backups | `08`, `09` | A2 / A11 | DB dump inspection |
| Hashing & Salting | Required | `Argon2id` passwords (salted automatically); SHA-256 salted IP hash in `audit_logs` | `08`, `09` | A2 | Unit test password hash check |
| Penetration testing | Optional | Automated ZAP/OWASP check pre-launch; external pen-test deferred until automated payments | `09` | Phase 2 | Audit report |

## 3. Databases

| Topic | Classification | Rationale | Related Doc | Phase | Verification Method |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Indexes | Required | Hot filters (`status`, `category_id`, `brand_id`, `nominal_voltage`, `order_no`, `(provider, trx_id)`) | `08` | A4 / A5 | `EXPLAIN` query check |
| Migrations | Required | Reversible timestamped migrations with tested `down()` | `08` | A1–A5 | `migrate:rollback --step=1` |
| Backups | Required | Automated daily encrypted `mysqldump` to separate R2 bucket | `08` | A11 | **1 tested restore drill** |
| Race conditions | Required | InnoDB `DB::transaction` + deterministic `lockForUpdate()` for stock decrement | `03`, `04`, `08` | A5 | Parallel checkout test |
| Pooling | Optional | Standard PHP-FPM persistent connections; proxy pool only if serverless DB used | `08` | A11 | Load/connection check |
| Normalization | Required | Normalized catalog/order/payment snapshots; `order_items` intentionally denormalize price/name history | `08` | A4 / A5 | Schema review |
| Soft deletes | Required | Protect `users`, `products`, `projects`, `orders`, `bookings`, `testimonials` | `08` | A4 / A5 | Soft-delete test |
| Read replicas | Deferred | Single MySQL 8 instance handles Phase 1 traffic easily | `08` | Phase 2 | N/A |
| Encoding | Required | `utf8mb4` / `utf8mb4_unicode_ci` end-to-end for Bengali text + `৳` | `08`, `AI.md` | A1 | Bengali smoke insert/read |
| Time zones | Required | `UTC` DB storage; `Asia/Dhaka` (`UTC+6`) display/invoice/filter conversion | `08`, `AI.md` | A1 / A5 | Midnight-boundary invoice test |

## 4. DevOps & Quality

| Topic | Classification | Rationale | Related Doc | Phase | Verification Method |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Unit / Feature Tests | Required | Vitest (`bdt`, `whatsapp`, `solarCalc`) + PHPUnit/Pest (auth, stock, TrxID, policies) | `06`, `11` | A2–A10 | CI green |
| E2E Tests | Required | Playwright money paths, unhappy paths, IDOR, EN/BN | `11` | A10 | CI Playwright green |
| Logging | Required | Structured JSON logs with `request_id`; PII/secrets scrubbed | `09`, `10` | A2 / A11 | Inspect log entry |
| Monitoring | Optional | Uptime monitor + basic host CPU/RAM/disk alerts | `06` | A11 | Trigger test alert |
| CI/CD | Required | GitHub Actions lint/typecheck/tests/audits + Cloudflare Pages auto-deploy on `main` | `06`, `11` | A10 | PR check green |
| Health checks | Required | `GET /api/v1/healthz` checking app + DB ping (no version/secret leak) | `06` | A11 | `curl` returns `200 ok` |
| Alerts | Optional | Email/Slack alert on 5xx spikes, failed backup cron, low disk | `06`, `14` | A11 | Test ping |
| Tracing | Deferred | Distributed tracing unnecessary for single FE + single API monolith | `10` | Phase 2 | N/A |
| Error tracking | Optional | Free-tier Sentry (scrubbed PII) or structured log review in Phase 1 | `10` | A11 | Verify test event scrubbed |
| Uptime | Optional | Free external ping monitor on `/` & `/api/v1/healthz` | `06` | A11 | Monitor status check |
| Feature flags | Required | Minimal DB flags in `site_settings` (`feature_online_gateway=false`, `feature_meta_pixel=false`) | `04`, `12` | A4 | Toggle test |
| Staging | Required | Preview Cloudflare Pages URL + separate `rrlb_staging` DB before prod | `06` | A11 | Staging smoke run |
| Infrastructure as Code | Deferred | Simple 1-VPS + Cloudflare Pages setup; Terraform overkill inside 1-month sprint | `06` | Phase 2 | Documented runbook |
| Load testing | Optional | Lightweight k6/wrk smoke on catalog & concurrent checkout before launch | `06` | A9 | Checkout concurrency test |
| Profiling | Optional | Lighthouse + DB query count audit (`N+1` guard with `Model::preventLazyLoading` in dev) | `05`, `08` | A9 | Dev lazy-load check |
| Cost monitoring | Required | Confirm Cloudflare free-tier limits, R2 free allowance, and modest VPS bill cap under owner | `06` | A11 | Monthly invoice alert |
| Disaster recovery | Required | Documented RPO (24h daily backup) & RTO (<2h rebuild) with restore verification | `08` | A11 | Restore drill record |
| Performance budgets | Required | Mobile p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1; subset Bengali font, WebP/AVIF, no heavy FB iframes | `05` | A9 | Lighthouse CI report |

## 5. Core Engineering

| Topic | Classification | Rationale | Related Doc | Phase | Verification Method |
| :--- | :--- | :--- | :--- | :--- | :--- |
| HTTP status codes | Required | Strict semantic codes (`200/201/204/400/401/403/404/409/413/422/429/500`) | `04` | A2–A5 | Feature test assertions |
| Error handling | Required | Central exception envelope + `request_id`; graceful client error boundaries | `04`, `10` | A2 / A6 | Forced-500 test |
| Sessions | Required | MySQL-backed Sanctum cookie sessions, rotate on login, kill on deactivate/logout | `04`, `08` | A2 | Session lifecycle test |
| Code review | Required | PR dry-run diff + human approval before merging `agent/rr-lithium-battery` → `main` | `13` | Every step | PR checklist |
| Branching | Required | `main` (prod) + `agent/rr-lithium-battery` (working) | `13`, `AI.md` | A0 | `git branch` |
| Semantic versioning | Required | `v0.1.0` handoff → `v1.0.0` launch | `13` | A11 | Git tags |
| API versioning / docs | Required | `/api/v1/*` prefix + spec kept in sync in `docs/04-spec-driven-development.md` (optional OpenAPI) | `04` | A2 | Route list review |
| Concurrency | Required | `lockForUpdate()` on stock + idempotency key on checkout | `03`, `08` | A5 | Parallel test |
| Async / await | Required | Clean TanStack Query cancellation/error states + 3s timeout on optional lead POST | `04`, `06` | A6 | Slow-network Playwright test |
| Memory leaks | Required | Cleanup event listeners/intervals/video refs on React unmount; bounded mPDF fonts | `05`, `10` | A6 / A9 | DevTools heap spot-check |
| Accessibility | Required | WCAG 2.2 AA contrast, focus rings, keyboard flows, ARIA, semantic `<em>` (not `<code>`) | `05`, `11` | A6 / A9 | Playwright + Lighthouse a11y |
| Responsiveness | Required | Mobile-first `<810px`, tablet `810–1199px`, desktop `≥1200px` + FB in-app WebView check | `05`, `11` | L1–A11 | Multi-viewport tests |
| Technical debt | Required | Small dead-code commits, remove mocks post-wiring, track deferred Phase 2 items cleanly | `12` | A9 | Cleanup report |
| Documentation research | Required | Verify official 2026 docs before adding deps (mPDF, Sanctum, Cloudflare Pages, MCP) | `07`, `AI.md` | A0 / A1 | Check links in `memory.md` |
| Error analysis | Required | Evidence-first 8-step debugging + 2-line post-mortems in `docs/memory.md` | `10` | Ongoing | `memory.md` log |
