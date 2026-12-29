# docs/memory.md — Antigravity Persistent Memory Ledger

> **Mandatory Protocol:** Read this entire file + `AI.md` + relevant `docs/04`/`docs/06` sections + inspect actual repo (`git status && git branch`) at the **start** of every task. Update this file at the **end** of every task before handoff. Never invent completion without command evidence.

---

## Current Verified Project State

- **Project:** RR Lithium Battery — Bilingual (`EN`/`BN`) Storefront, Solar Tools & Self-Serve Admin CMS
- **Stage:** Frontend Phases **L1, L2, and L3 Complete** (Mock-backed in `frontend/`) — Ready for visual browser review & Stage 6 backend Step A0/A1
- **Repository:** On `main` (working directory has relocated `frontend/` + `docs/` + `AI.md` uncommitted; root Lovable files removed in favor of `frontend/`)
- **Target Branch:** `agent/rr-lithium-battery`
- **Target Stack:** React 19 + TypeScript + Vite 8 + TanStack Start/Router + TanStack Query + Tailwind v4 + shadcn/ui + React Hook Form + Zod (`frontend/`) · Laravel 12 + MySQL 8 + Cloudflare R2 (`backend/`, pending)

## Approved Baseline Decisions & Pending Overrides

- Visual reference: Cleaned **Sunvane** tokens (`docs/05-ui-ux-design-brief.md`); palette override `D-07b` applied (`#08505E` / `#0B6F82` / `#D6F53B` / `#F2F3F0` + circular `RR` badge).
- Verified contacts: Phone `01615-920367`, WhatsApp `wa.me/8801615920367`, Email `rrlithiumbattery@gmail.com`, Founding Date `March 1, 2026`, Screenshot address `M.A Bari link, Moyuri Abashik Road, Shonadanga, 9000`.
- Open decisions awaiting final owner confirmation: `D-01` through `D-10` (provisional defaults `D-01`, `D-04`, `D-05`, `D-06`, `D-07b` active in mock frontend).

## Change Log

| Date | Phase / Step | Status | Summary | Files Touched | Verification |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-29 | Stage 1–2 | Complete | Deep research (BD solar/WZPDCL/Net Metering 2025/PDPA 2026/BTCL/Cloudflare) + Discovery + Sunvane export audit | Conversation only | Web & attachment sources verified |
| 2026-12-29 | Stage 3–4 | Complete (Gate Pending) | Generated 15 workflow docs + Technical Coverage Matrix + Validation Report + initialized `docs/memory.md` | `AI.md`, `README-DOCS.md`, `docs/*.md` | Automated cross-doc checks passed (no app code yet) |
| 2026-12-30 | Frontend L1–L3 | Complete | Built full bilingual EN + `/bn/*` frontend in `frontend/` using existing TanStack Start/Router scaffold, cleaned Sunvane tokens, typed mock adapters (`src/api/mocks/*`), all storefront/tools/account/admin views | `frontend/src/**`, `frontend/public/_headers`, `frontend/README.md` | `tsc --noEmit` (0), `vitest run` (41/41 passed), `eslint src` (0 errors), `vite build` (0), SSR HTTP 200 on `/`, `/bn`, `/products`, `/calculator`, `/compatibility`, `/compare`, `/account`, `/admin` |

## Errors, Unresolved Issues, Risks & Blockers

- **Unverified in this session:** Automated headless Chrome visual/responsive viewport checks (`375x812`, `810x1024`, `1280x800`) could not run because `chrome_devtools` MCP is unavailable in this environment; user should refresh `http://localhost:8080` directly to inspect visual polish.
- **Git / Repo hygiene:** Root files moved to `frontend/` are currently unstaged in git (`main`); commit/push cleanly to GitHub or branch `agent/rr-lithium-battery` before Stage 6 backend work.
- **Risk:** Real SKUs/datasheets/photos (`D-06`), WZPDCL/Authorized Dealer evidence (`D-05`), exact bKash/Nagad receiving number, and domain/VPS ownership (`D-08`/`D-09`) still pending owner confirmation.

## Exact Recommended Next Step

1. Refresh `http://localhost:8080` in browser and review EN (`/`) and BN (`/bn`) views across desktop and mobile.
2. Commit `frontend/` + `docs/` cleanly on `agent/rr-lithium-battery` (or `main`) and proceed to Stage 6 **Step A1** (Laravel 12 + MySQL 8 `utf8mb4` + mPDF Bengali invoice spike).

---

## Per-Task Update Template (Copy Below After Each Antigravity Step)

```markdown
### [YYYY-MM-DD] Phase X / Step Y — <Title>
- **Status:** In Progress | Complete | Blocked
- **Branch / Commit:** `agent/rr-lithium-battery` / `<short-sha>`
- **Files Created / Modified / Deleted:** ...
- **Decisions & Reasons:** ...
- **Commands & Actual Verification Results:** ...
- **Errors / Risks / Blockers / Unverified Assumptions:** ...
- **Pending Work & Exact Next Step:** ...
```
