# AI.md — RR Lithium Battery Project Agent Instructions

Bilingual (`EN`/`BN`) solar-energy & LiFePO4 battery storefront, engineering tools, and self-serve Admin CMS for RR Lithium Battery (Khulna Division, Bangladesh).
Built as a decoupled **React + TypeScript + Vite + Tailwind** frontend (Lovable handoff → Cloudflare Pages) and **Laravel 12 + MySQL 8** REST API.

> **Repository Status:** Pre-implementation (no codebase scanned yet). Do **not** assume existing files or installed minor versions—inspect `package.json`, `composer.json`, and `git status` before every edit.

## Mandatory Memory Protocol (Antigravity IDE)

1. **Before EVERY task:** Read `docs/memory.md` completely, read the relevant section of `docs/04-spec-driven-development.md` and `docs/06-implementation-plan.md`, run `git status && git branch`, and compare actual code against recorded state.
2. **Never trust memory over code.** If `docs/memory.md` conflicts with repo files or approved specs, stop and report the discrepancy before editing.
3. **After EVERY task/step:** Update `docs/memory.md` with task/phase/step/date/status, files changed, decisions & rationale, actual command/test outputs, errors/blockers/assumptions, branch/commit hash, and exact next step.
4. **End every handoff** with a concise summary confirming `docs/memory.md` matches the verified repository state.

## Target Tech Stack & Versions

| Layer | Technology | Version Rule |
| :--- | :--- | :--- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query, Zod, React Hook Form, `lucide-react` | **Pin from actual `frontend/package.json` after Lovable export** — never invent versions |
| Frontend Host | Cloudflare Pages + Pages Functions (edge meta/OG injection) | Commercial-allowed free tier; **do NOT deploy client site to Vercel Hobby** |
| Backend API | PHP 8.3+, Laravel 12, Laravel Sanctum, Form Requests, Eloquent Policies, `ext-bcmath`, mPDF (for Bengali PDF invoices) | **Verify `backend/composer.json` & PHP version on setup** |
| Database | MySQL 8.x (`utf8mb4_unicode_ci`, InnoDB, UTC storage / `Asia/Dhaka` display) | Strict migrations with tested `down()` rollbacks |
| Media Storage | S3-compatible object storage (Cloudflare R2 preferred; local disk dev only) | Never rely on ephemeral container local disk for prod uploads |
| Testing & QA | Vitest + Testing Library (FE), PHPUnit/Pest (BE), Playwright (E2E), ESLint, TypeScript `tsc`, Laravel Pint, PHPStan/Larastan | Verify installed runners before invoking |

## Commands (Target — Confirm Scripts After Repo Scaffold)

| Action | Frontend (`frontend/`) | Backend (`backend/`) |
| :--- | :--- | :--- |
| Dev server | `npm run dev` | `php artisan serve` |
| Build | `npm run build` | `composer install --no-dev --optimize-autoloader` |
| Typecheck | `npx tsc --noEmit` | `./vendor/bin/phpstan analyse` *(if installed)* |
| Lint / Format | `npm run lint` | `./vendor/bin/pint --test` |
| Unit / Feature tests | `npm run test` *(Vitest)* | `php artisan test` |
| E2E tests | `npx playwright test` *(repo root or `frontend/`)* | Uses isolated test DB (`DB_DATABASE=rrlb_test`) |
| Security audit | `npm audit --omit=dev` | `composer audit` |

## Target Monorepo Architecture

```text
/
├── AI.md                           # This file (agent guardrails)
├── docs/                           # Approved planning specs, matrix, validation, memory.md
├── .AI/skills/                     # Reusable project skills (see docs/15-task-to-skill.md)
├── frontend/                       # Lovable export relocated here on Step A0
│   ├── functions/                  # Cloudflare Pages Functions (dynamic OG/SEO meta injection)
│   ├── public/_headers             # CSP, HSTS, nosniff, frame-ancestors, cache rules
│   └── src/
│       ├── api/                    # Typed API client + error mapping (no raw fetch in views)
│       ├── components/             # ui/ (shadcn), layout/, domain/ (cards, calc, matrix)
│       ├── features/               # catalog, calculator, compatibility, cart, checkout, auth, admin
│       ├── i18n/                   # EN/BN dictionaries + locale helpers (no hard-coded UI strings)
│       ├── lib/                    # bdt.ts, whatsapp.ts, validation.ts, solarCalc.ts
│       ├── pages/                  # Route components (EN default + /bn mirror)
│       └── styles/tokens.css       # Cleaned Sunvane CSS variables (single source of truth)
└── backend/                        # Laravel 12 REST API (/api/v1/*)
    ├── app/Http/Controllers/Api/V1/
    ├── app/Http/Requests/          # Validation allowlists (never trust raw request()->all())
    ├── app/Models/                 # Explicit $fillable — NEVER $guarded = []
    ├── app/Policies/               # Server-side RBAC + ownership checks (IDOR defense)
    ├── app/Services/               # Payment, Invoice (mPDF), Stock, Upload, AuditLog services
    ├── database/migrations/        # Timestamped InnoDB utf8mb4 migrations with down()
    └── database/seeders/           # Demo seeders (local/staging ONLY) + clean ProdSeeder
```

## Repo Conventions

- Enforce UTF-8 everywhere (`utf8mb4_unicode_ci` DB, UTF-8 files). Never split headings into per-character `<span>` tags (breaks Bengali conjuncts).
- Format all currency via one shared helper (`formatBDT`) backed by integer paisa or `bcmath` decimals on backend. Never compute prices with JS floats in checkout totals; backend is authoritative.
- Build all WhatsApp links through one helper producing `https://wa.me/8801615920367?text=<encodeURIComponent(...)>` — no `+`, dashes, spaces, or leading zeroes.
- Use semantic `<em>` / italic serif class for Sunvane-style emphasis words in English only — never `<code>` tags, never italicize Bengali script.
- Apply tokens from `docs/05-ui-ux-design-brief.md` only. Never hardcode `#0000EE`, `#EDF0F3`, `Times New Roman`, or arbitrary radii/colors.
- Keep all controllers thin; authorize via `$this->authorize(...)` / Policies and validate via Form Requests. Return standardized JSON error envelopes (`code`, `message`, `errors`, `request_id`).
- Add `Cache-Control: no-store, no-cache, must-revalidate` (`PreventBackHistory` middleware) to authenticated and `/admin` API responses.
- Keep implementation cycles to **<= 20 changed files** unless explicitly approved.
- Work on branch `agent/rr-lithium-battery` using Conventional Commits (see `docs/13-git-commits.md`).

## Hard Rules (Never Touch Without Explicit Owner Sign-Off)

- **Never** modify `node_modules/`, `vendor/`, `.git/`, `dist/`, or `build/`.
- **Never** edit committed migrations; write a new forward migration with a tested `down()`.
- **Never** hardcode or commit `.env`, API keys, DB credentials, payment keys, or customer PII.
- **Never** run destructive DB commands (`migrate:fresh`, `DROP TABLE`, bulk deletes) on staging/production without explicit sign-off.
- **Never** install new dependencies, alter production config (`_headers`, `wrangler.toml`, CORS, Sanctum domains), or change auth/payment/stock logic without showing a dry-run plan and diff preview first.
- **Never** fabricate business facts, customer reviews, authorized-dealer claims, WZPDCL district approvals, product specs, or test success. Always report actual command output.
- **Never** expose demo seed data (`DemoCatalogSeeder`) in production.
- **Never** allow frontend-supplied totals, delivery fees, stock counts, or payment verification flags to override server values.
- **Stop and ask** if reality forces any deviation from `docs/04-spec-driven-development.md`.

## Week-1 Gotchas

1. **Bengali PDF Invoices:** `barryvdh/laravel-dompdf` mishandles complex Bengali conjuncts (যুক্তাক্ষর) in many builds. Use **mPDF** (with `Hind Siliguri` / `SolaimanLipi` TTF + `autoScriptToLang`/`autoLangToFont`) and verify rendered Bengali output on Day 1.
2. **Lovable Export Layout:** Lovable pushes a root-level Vite SPA. Relocate cleanly to `frontend/` in Step A0 (or document exact adjustment) and strip any leftover Framer/mock widgets (`#floto-widget-root`, unused packages).
3. **SPA SEO & Facebook Previews:** Pure Vite SPA returns empty HTML. Wire prerendering for static pages + Cloudflare Pages Functions edge `<meta>`/Open Graph injection for dynamic `/products/:slug` & `/projects/:slug`.
4. **Sanctum Cookie Auth + CORS:** Mismatched `SANCTUM_STATEFUL_DOMAINS`, `SESSION_DOMAIN`, or `withCredentials: true` causes silent `419 CSRF` or `401` errors across `app.domain` vs `api.domain`. Test login/logout/refresh early.
5. **Sunvane Honeypot Bug:** The Sunvane reference accidentally used `name="message"` as a hidden honeypot. Never reuse real field names in honeypots.
6. **File Uploads & SVG XSS:** Block `.svg` uploads in Admin CMS (or strictly sanitize). Validate MIME via finfo magic bytes and upload to Cloudflare R2 with randomized UUID filenames.
7. **Bangladesh Import Duty Volatility:** Solar import duty window (FY2026–27 1% SRO) fluctuates; always display `"Updated [date]"` on fixed prices and allow per-SKU `request_quote_only` mode.
8. **Timezones:** Store timestamps in `UTC`; convert to `Asia/Dhaka` (`UTC+6`) strictly for invoices, order dates, and Admin filters.
