# RR Lithium Battery — Stage 3 Planning Documentation Package

**Package Status:** Stage 4 Validation Complete — **AWAITING `Approved` GATE**  
**Prepared:** December 29, 2026  
**Target Launch:** ~January 29, 2027 (1-month ASAP sprint; provisional pending revised budget sign-off)  
**Target Branch:** `agent/rr-lithium-battery`

> **Do not start coding or generate Stage 5/6 coding prompts yet.** Review the 15 planning documents, the Technical Coverage Matrix, and `docs/stage-4-validation-report.md`, confirm any open decisions (`D-01` through `D-10`), and reply **`Approved`** to advance to Stage 5 (Lovable Frontend JSON Prompt) and Stage 6 (Antigravity Backend JSON Prompt).

## Repository Placement Map

Place `AI.md` at the **repository root** and all numbered/supporting documents inside `docs/`:

| # | PDF Workflow Step | File Path | Purpose |
| :--- | :--- | :--- | :--- |
| 01 | Write a Full PRD | `docs/01-prd-rr-lithium-battery.md` | Compact (~2-page) product scope, metrics, stories, data changes, edge cases, open questions |
| 02 | Create Your AI.md | `AI.md` *(repository root)* | Concise imperative agent rules, stack/layout target, commands, hard rules, week-1 gotchas |
| 03 | Ultra Plan Mode | `docs/03-ultra-plan-mode.md` | Plan-first playbook + Auth/RBAC/Orders/Stock/TrxID high-risk plan with rollbacks |
| 04 | Spec-Driven Development | `docs/04-spec-driven-development.md` | Given/When/Then behaviors, API contracts, schemas, UI states, non-goals, acceptance checklists |
| 05 | Full UI & UX Design Brief | `docs/05-ui-ux-design-brief.md` | Cleaned Sunvane tokens, EN/BN typography, layouts, component states, motion, WCAG 2.2 AA |
| 06 | Implementation Plan | `docs/06-implementation-plan.md` | Step-by-step compile-every-step build sequence (Lovable L1–L3 + Antigravity A0–A9) |
| 07 | Wire Up an MCP Server | `docs/07-mcp-server-setup.md` | Dev-time-only MCP guidance (runtime requires no MCP), env-wired config templates |
| 08 | Connect Your Database | `docs/08-database-connection.md` | MySQL 8 `utf8mb4` normalized schema, migrations/rollbacks, indexes, policies, smoke test |
| 09 | Find Security Gaps | `docs/09-security-audit.md` | OWASP Top 10:2025 threat model, audit checks, Cloudflare `_headers`, BD legal/privacy |
| 10 | Debug an Error Fast | `docs/10-debugging-playbook.md` | 8-step evidence-first triage + RR-specific failure mode playbooks |
| 11 | E2E Test Your Application | `docs/11-e2e-testing.md` | Playwright E2E money paths, unhappy paths, role/label selectors, CI setup, exclusions |
| 12 | Clean Up Dead Code | `docs/12-dead-code-cleanup.md` | Safe removal workflow for unused frontend/backend code, mocks, deps, assets |
| 13 | Write Clean Git Commits | `docs/13-git-commits.md` | Conventional Commits, scopes, branch policy, secret bans, commit-plan gate |
| 14 | Hooks as Guardrails | `docs/14-hooks-guardrails.md` | AI IDE + Git hooks (<20 lines each), protected paths, test-on-stop, trigger tests |
| 15 | Turn a Task Into a Skill | `docs/15-task-to-skill.md` | Reusable `.AI/skills/rrlb-add-product/SKILL.md` blueprint + dry-run walkthrough |
| — | Technical Coverage Matrix | `docs/technical-coverage-matrix.md` | All 5 engineering coverage categories (90+ items evaluated) |
| — | Stage 4 Validation Report | `docs/stage-4-validation-report.md` | Cross-doc consistency checks, contradictions reconciled, open decisions, risks |
| — | Persistent Agent Memory | `docs/memory.md` | Initialized pre-implementation ledger for Antigravity IDE |

## Note on Source Facts & Provisional Decisions

- Verified facts come solely from the supplied Facebook Page analysis (`RR_Lithium_Battery_Business_and_Website_Analysis.md`), the Facebook About → Details screenshot, the Sunvane reference exports (`sunvane.framer.website`), and public Bangladesh regulatory/technical sources gathered in Stages 1–2.
- No repository currently exists; framework minor versions, file hashes, SKUs, trade license, DBID, WZPDCL district certificates, and customer quotes are explicitly marked `TBD` / `PROVISIONAL` rather than invented.
- Recommended monorepo layout: `frontend/` (React + TypeScript + Vite + Tailwind + shadcn/ui on Cloudflare Pages), `backend/` (Laravel 12 + MySQL 8 + Cloudflare R2), plus `AI.md` and `docs/` at root.
