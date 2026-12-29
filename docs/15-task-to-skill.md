# 15. Turn a Task Into a Skill — Reusable Project Skill Blueprint

**Primary Repetitive Task:** Adding or updating a verified solar-energy / LiFePO4 battery SKU in RR Lithium Battery (with EN/BN copy, fixed BDT price or quote-only flag, `৳/kWh` calculation, CAN/RS485 compatibility check, datasheet PDF validation, and verification-badge guardrails).

Save the finished skill file inside the repository at: **`.AI/skills/rrlb-add-product/SKILL.md`**.

---

## 1. Ready-to-Save Skill Definition (`.AI/skills/rrlb-add-product/SKILL.md`)

```markdown
---
name: rrlb-add-product
description: >
  Add or update a verified solar panel, inverter, or LiFePO4 battery SKU for
  RR Lithium Battery with EN/BN copy, BDT pricing, ৳/kWh metrics, CAN/RS485
  compatibility rules, datasheet PDF checks, and badge verification gates.
  Use when the user says "add a new battery/inverter/panel", "update SKU price",
  "publish product from datasheet", or "add product to RR catalog".
---

# RR Lithium Battery — Add / Update Verified Product SKU

## Workflow

1. Read `docs/memory.md`, `docs/04-spec-driven-development.md` (Spec 1), and `docs/08-database-connection.md`.
2. Collect or confirm manufacturer evidence (exact model SKU, carton label, datasheet PDF, warranty PDF/card). Never copy unverified retailer blurbs or contradict warranty years.
3. Determine pricing mode:
   - Fixed BDT (`price_bdt`, `request_quote_only = false`, set `price_updated_at` = today UTC).
   - Volatile/custom (`price_bdt = null`, `request_quote_only = true`).
4. Compute and verify derived metrics:
   - For batteries: `energy_kwh = (nominal_voltage * capacity_ah) / 1000` (check datasheet override if stated); display `bdt_per_kwh = price_bdt / energy_kwh`.
   - For inverters/panels: capture `rated_power_w`, phase, MPPT count, IP rating (confirm coastal humidity suitability).
5. Draft concise **EN** and **BN** copy (`name_en/bn`, `summary_en/bn`, `warranty_summary_en/bn`) — no Bengali italics, no ALL CAPS body text, mark unconfirmed fields explicitly as `Confirm on enquiry`.
6. Check BMS/Inverter compatibility (`compatibility_rules`): status (`verified|conditional|incompatible|untested`), protocol (`CAN|RS485|OPEN_LOOP|NONE`), baud rate, cable/pinout note.
7. Check brand badge gate: **never** set `brands.is_authorized_badge = true` or `sreda_listed = true` without attached verified evidence URL.
8. Validate uploads: WebP/PNG/JPG ≤ 5 MB (no SVG); datasheet PDF ≤ 15 MB (`finfo` MIME check).
9. Insert via Admin CMS API or clean forward migration/seeder (`DemoCatalogSeeder` for staging only — NEVER demo data in prod!).
10. Verify live `/products/{slug}` and `/bn/products/{slug}` pages, Open Graph tags, `wa.me/8801615920367` prefilled SKU link, and log change in `audit_logs` + `docs/memory.md`.

## Ask Me For vs Infer On Its Own

| Ask the Owner/User First | Infer Automatically (Flagged Clearly) |
| :--- | :--- |
| Exact manufacturer SKU suffix & carton photo | URL `slug` (kebab-case from brand + model) |
| Current fixed BDT price & `stock_qty` | `bdt_per_kwh` from price ÷ kWh |
| Official warranty years & terms (resolve conflicts!) | `price_updated_at` = current date |
| Dealer certificate / SREDA listing evidence | `category.type` (`battery|panel|inverter|accessory`) |
| CAN/RS485 pinout if not on datasheet | Prefilled EN/BN WhatsApp inquiry text |

## Edge Cases

- **Conflicting warranty (e.g., 6 yr header vs 10 yr body):** Stop and ask owner for official manufacturer warranty card; default to `is_verified_spec = false`.
- **1% import duty volatility:** Show `price_updated_at` badge; recommend `request_quote_only = true` if shipment cost is unconfirmed.
- **Unlisted inverter pairing:** Set `compatibility_rules.status = 'untested'` — never assume Pylontech CAN compatibility blindly.

## Definition of Done

- [ ] EN + BN fields populated cleanly with zero mojibake or missing keys.
- [ ] Zero fabricated specs, warranties, or authorized badges.
- [ ] `bdt_per_kwh` accurate; quote-only disables Add-to-Cart.
- [ ] Datasheet PDF downloadable (`nosniff`, `application/pdf`) or gracefully hidden.
- [ ] Prefilled `wa.me/8801615920367?text=...` includes exact SKU.
- [ ] OG preview verified; `docs/memory.md` updated.
```

---

## 2. Dry-Run Walkthrough Example (`[DEMO ONLY — NOT REAL RR STOCK]`)

- **Input:** *"Add a new LVTOPSUN 51.2V 100Ah battery `[DEMO-LVTS-512100]`, price ৳1,10,000, stock 2, warranty unconfirmed."*
- **Expected Skill Output:**
  - `slug`: `lvtopsun-demo-lvts-512100`
  - `energy_kwh`: `51.2 × 100 / 1000 = 5.12 kWh` → `bdt_per_kwh`: `৳110,000 ÷ 5.12 ≈ ৳21,484/kWh`
  - `warranty_summary_en`: `"Confirm on enquiry"` / `is_verified_spec`: `false` *(blocked because warranty doc missing!)*
  - `brands.is_authorized_badge`: stays `false` *(no cert uploaded)*
  - `compatibility_rules`: not inserted as `verified` until Deye/Growatt/Solis pinout confirmed
  - WhatsApp prefill: `https://wa.me/8801615920367?text=Hello%20RR%20Lithium%20Battery...DEMO-LVTS-512100...`
  - Target: staging `DemoCatalogSeeder` only; flagged *"Do NOT deploy to production."*

## 3. Secondary Candidate Skills (Create Later Only If Repeated ≥3 Times)

1. **`rrlb-add-project-case-study`:** Converts owner-supplied installation photos + technician notes into bilingual EN/BN project card verifying `customer_consent = true` and hiding exact street address.
2. **`rrlb-release-qa`:** Runs pre-deploy checklist (`tsc`, `lint`, `pint`, `test`, `playwright`, `npm/composer audit`, `_headers`, `curl` OG tags, `docs/memory.md` sync).
