# 13. Write Clean Git Commits — Branching & Conventional Commits

**Working Branch:** `agent/rr-lithium-battery`  
**Main Branch:** `main` (protected — PR + green CI + explicit human approval before merge).  
**Optional Preview Branch:** `develop` / Cloudflare Pages preview deployments per PR.

---

## 1. Commit Format (Conventional Commits)

```text
type(scope): imperative subject under 50 chars

Body explains WHY this change was made, wrapped cleanly at 72 chars.
Include trade-offs or migration notes when relevant.

Refs: RRLB-###
```

### Allowed Types
- `feat` — New user-facing feature or API endpoint
- `fix` — Bug fix (include regression test reference)
- `refactor` — Code restructure with zero behavior change
- `chore` — Tooling, deps, config, build housekeeping
- `docs` — Documentation updates (`AI.md`, `docs/*.md`)
- `test` — Unit, feature, or Playwright E2E tests
- `security` — Security fix or hardening (`_headers`, Policies, validation)
- `perf` — Measurable performance improvement (LCP/INP/query index)

### Project Scopes
`catalog` · `calc` · `compat` · `cart` · `checkout` · `payments` · `invoice` · `auth` · `bookings` · `reviews` · `admin` · `reels` · `i18n` · `seo` · `db` · `upload` · `ui` · `ci` · `docs`

### Good vs Bad Examples
- Good: `feat(payments): enforce unique trx_id per provider`
- Good: `fix(invoice): switch pdf renderer to mpdf for bn`
- Good: `security(auth): add no-store header on admin api`
- Bad: `update stuff` / `wip` / `fix bug and redesign navbar` *(mixed!)*

---

## 2. Non-Negotiable Commit Rules

1. **Split unrelated changes** into separate commits.
2. **Never mix a refactor with a behavior change** in the same commit.
3. **Never commit secrets or generated artifacts:**
   - `.env`, `.env.*` (except `.env.example`), `*.pem`, `*.key`, API keys, DB dumps, real customer PII/TrxID CSVs, `.mcp.json` (if carrying tokens/local paths)
   - `node_modules/`, `vendor/`, `dist/`, `build/`, `playwright-report/`, `test-results/`, `*.log`, `storage/logs/*`
4. **Show the commit plan FIRST** — list files per commit + proposed commit message before running `git commit`. Commit **one at a time** so the developer can inspect/stop between commits.
5. **Pre-launch version tags:** Semantic Versioning — `v0.1.0` (Lovable handoff), `v0.5.0` (API + DB complete), `v1.0.0` (Phase 1 production launch).

## 3. Commit Plan Preview Template

```text
Commit 1/2 — feat(orders): lock product rows during checkout
  Files:
    - backend/app/Services/OrderService.php
    - backend/tests/Feature/ConcurrentCheckoutTest.php
  Body: Prevent overselling the last battery via deterministic ID-sorted
        InnoDB FOR UPDATE locks inside DB::transaction.
  Refs: RRLB-014

Commit 2/2 — docs(memory): log step A5 concurrency test output
  Files:
    - docs/memory.md
  Refs: RRLB-014
```
