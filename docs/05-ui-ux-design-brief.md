# 05. Full UI & UX Design Brief — RR Lithium Battery

**Visual Direction:** Adapted from the **Sunvane** reference design system (`sunvane.framer.website`) — studying its layout rhythm, contrast blocks, typography hierarchy, and surface system without copying Sunvane copy, imagery, wind-farm stats, or markup bugs.  
**Audience:** Khulna-division homeowners (`EN`/`BN`), commercial buyers, solar installers/wholesale buyers, and the business owner operating the Admin CMS.  
**Provisional Palette Decision (`D-07b`):** Uses Sunvane's exact **Deep Teal + Ocean Teal + Electric Lime + Warm Stone** palette by default (RR's existing circular blue logo framed cleanly in a badge) — pending final owner choice vs shifting teals toward RR's royal/navy blue. Light alternating canvas (no dark-mode toggle in Phase 1).

---

## 1. Color Tokens (`frontend/src/styles/tokens.css`)

| Token Name | Value | Role / Allowed Usage |
| :--- | :--- | :--- |
| `--rr-canvas` | `#F2F3F0` | Page background, fixed navbar base, alternating light bands, input fills, small quote cards |
| `--rr-surface` | `#FFFFFF` | Nav pill container, product/bento/phase/project cards, form card, Impact & Testimonials bands |
| `--rr-brand-dark` | `#08505E` | Inset `rounded-[28px]` Hero, Solutions, Contact CTA, Footer frames, Admin sidebar |
| `--rr-brand-mid` | `#0B6F82` | Logo accent, secondary buttons, featured quote card, Storage/Operate cards, footer watermark |
| `--rr-accent-lime` | `#D6F53B` | Primary CTAs, eyebrow icon badges, index circles (`01`–`04`, `1`–`4`), avatars, open FAQ toggle, footer heading accents |
| `--rr-ink-primary` | `#0E1B1E` | Primary dark headings, wordmark, primary CTA text & icon cell |
| `--rr-ink-secondary` | `#5E6B6D` | Body copy, nav links, captions, placeholders *(darken to `#4B585A` if 12px contrast check < 4.5:1)* |
| `--rr-border` | `#DFE3E0` | 1px dividers on cards, nav pill, FAQ rows, stat bars, inputs |
| `--rr-danger` | `#C2412D` | Required asterisks (`*`), validation errors, destructive buttons, out-of-stock/rejected badges |
| `--rr-glass-bg` | `#FFFFFF24` | Translucent hero/card pills (`backdrop-blur`), glass buttons, footer link panel |
| `--rr-glass-border` | `#FFFFFF47` | 1px translucent borders on dark-teal frames |
| `--rr-ink-light-muted` | `#FFFFFFC7` | Secondary body copy on dark-teal frames |
| `--rr-scrim-strong` | `#0622288C` | Linear photo overlays for Hero, feature bento, and Contact background readability |
| `--rr-scrim-clear` | `#06222800` | Transparent stop *(replaces broken `var(--token-undefined)` from reference)* |

> **Explicitly Excluded Reference Artifacts (DO NOT USE):** `#0000EE` (phantom scraped link blue), `#EDF0F3` (unused), `Times New Roman`, `var(--token-undefined)`, `#floto-widget-root`, `#__framer-badge-container`, `Lenis` wrapper artifact, hardcoded `::after` pixel widths/heights.

## 2. Typography Tokens & Bilingual Pairing (`EN` / `BN`)

- **English (`html[lang="en"]`):**
  - Display / UI Sans: **`Instrument Sans`** (weights `400`, `500`, `600`; tracking `-0.035em` hero to `-0.015em` cards)
  - Single-Word Display Emphasis: **`Instrument Serif`** italic (`400`, `1.04×` scale, wrapped in semantic `<em>` — **never `<code>`**)
  - Numeric / Pricing / Tabular: **`Inter`** (`400`, `500`, `600`, `font-variant-numeric: tabular-nums` on all BDT `৳` prices, kWh, specs, counters)
  - Utility Micro-Label: **`Fragment Mono`** (`400`, `12px`, e.g., *Back to top*, SKU codes, CAN/RS485 pinout tags)
- **Bengali (`html[lang="bn"]`):**
  - Primary UI + Display + Body: **`Hind Siliguri`** (`400`, `500`, `600`, `700`; subset Bengali + Basic Latin; `font-display: swap`), fallback **`Noto Sans Bengali`**
  - **Hard Bengali Rules:** `letter-spacing: 0`, relaxed `line-height` (`1.35` headings, `1.6` body), **NO italics** on Bengali text, **NO per-character `<span>` splitting** (breaks conjuncts / যুক্তাক্ষর!).

| Level | Desktop (`≥1200px`) | Tablet (`810–1199px`) | Mobile (`<810px`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 | `78px` / `1.02` | `62px` / `1.02` | `44px` / `1.04` | Hero frame headline |
| Section H2 | `54px` / `1.06` | `44px` / `1.06` | `34px` / `1.10` | Solutions, Process, Impact, Projects, Testimonials, FAQ, Footer |
| Statement / Project Title | `36px` / `1.24` | `30px` / `1.24` | `24px` / `1.28` | Intro statement, Project cards |
| Card / FAQ Title | `24px` / `1.20` | `22px` / `1.20` | `20px` / `1.25` | Bento, Phase, FAQ questions |
| Impact Figure | `72px` / `1.00` | `56px` / `1.00` | `44px` / `1.00` | `tabular-nums` verified stats only |
| Body Lead | `16px–18px` / `1.55` | `16px–17px` / `1.55` | `16px` / `1.55` | Section leads, quote bodies |
| Card Body / UI | `14px` / `1.50` | `14px` / `1.50` | `14px` / `1.50` | Product specs, inputs, nav |
| Meta / Caption | `12px` / `1.35` | `12px` / `1.35` | `12px` / `1.35` | Pills, labels, table headers, timestamps |

## 3. Spacing, Shapes, Breakpoints & Elevation

- **Base Grid:** `4px` unit (`2, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 40, 44, 48, 72, 80, 96, 130px`). Section vertical padding: Desktop `130px`, Tablet `96px`, Mobile `72px`. Max container width: `1280px` (`px-5` mobile/tablet, `px-10` desktop).
- **Border Radius Set (pinned):** `2px` (tiny accents), `6px` (inline highlight), `7px` (eyebrow icon badge), `8px` (CTA dark icon cell), `10px` (FAQ +/- box, footer icon cell), `11px` (video pause button), `12px` (buttons, inputs, social icon buttons), `14px` (nested card images), `16px` (hero stat pills), `22px` (bento/phase/quote/form cards), `24px` (stacked project cards), `28px` (inset Hero/Contact/Footer frames — `22px` on mobile), `9999px` (nav pill, chips, avatars, index circles).
- **Elevation:** Flat-first via 1px `--rr-border` (`#DFE3E0`). Use soft shadow (`0 10px 26px -4px rgba(0,0,0,0.06)`) only on floating drawers, dropdowns, modals, and toasts.
- **Breakpoints:** Mobile `<810px` (1-col vertical stacks), Tablet `810–1199.98px` (2-col grids), Desktop `≥1200px` (4-col grids, sticky horizontal tracks).

## 4. Core User Journeys (Step by Step)

1. **Homeowner Quote / Purchase:** Lands on `/` (or `/bn`) → Hero proof & quick CTAs → browses *Solutions* or *Products* → checks `৳/kWh` or runs *Load Estimator* → clicks *WhatsApp Quote* (`wa.me/8801615920367`) OR adds fixed-price battery/inverter to cart → checkout (COD / manual bKash-Nagad TrxID) → downloads Bengali invoice → tracks order status.
2. **Commercial / B2B Installer:** Lands → *Compatibility Matrix* (`CAN/RS485` pairing) & *Compare* (up to 4 SKUs) → downloads datasheet PDF → submits B2B/Installer booking or WhatsApp quote with `customer_type=installer`.
3. **Business Owner (Admin):** Logs into `/admin` (email/pw + optional 2FA) → Dashboard KPIs (New Leads, Awaiting TrxID Verify, Pending Bookings, Low Stock) → adds/updates SKU (EN/BN, price, stock, datasheet PDF) → approves review / verifies TrxID / posts Facebook Reel thumbnail → logged in `audit_logs`.

## 5. Screen-by-Screen Layout Map

### Public Marketing & Home (`/` & `/bn`)
1. **Fixed Navbar (`#F2F3F0`):** Left RR logo + wordmark; centered white pill (`#FFFFFF`, `border`, `rounded-full`) with `Home`, `Products`, `Solutions`, `Projects`, `Contact`; right `EN/বাংলা` toggle, Cart badge, Account icon, lime split CTA (`Get a quote` / `কোটেশন নিন`). Mobile collapses to hamburger drawer with sticky bottom/top WhatsApp CTA.
2. **Hero Frame (`p-3`, `rounded-[28px]`, `#08505E`):** Compressed WebP/AVIF poster shown immediately (optional progressive ambient video with Pause/Play button, disabled on `prefers-reduced-motion`). Left scrim + proof pill (*Khulna Division · Est. Mar 2026*) + split sans/serif H1 + 2 CTAs (Lime *Shop Products*, Glass *WhatsApp Quote*) + 3 glass stat tiles showing **verified facts only** (`6 Districts`, `LiFePO4 Tech`, `5 Core Brands` — zero fake GW/CO₂ stats!).
3. **Why Solar & LiFePO4 (`#F2F3F0`):** Intro row + 4-col asymmetric bento (2-col featured photo card + white card + `#0B6F82` card with subtle SVG line art).
4. **Solutions (`#08505E`):** Pinned horizontal 4-card track on desktop (`≥1200px`), clean vertical stack on tablet/mobile: `01` On-Grid + Net Metering 2025, `02` Hybrid Solar, `03` Off-Grid, `04` LiFePO4 Supply & Support.
5. **How It Works (`#F2F3F0`):** 4 stepped ascending cards (`330 / 400 / 470 / 540px`; #4 `#0B6F82`): Site Visit & Load Calc → System Design & BMS Pairing → Safe Install & Sync → After-Sales & Warranty.
6. **Impact / Quick Snapshot (`#FFFFFF`):** 4 left-bordered columns — display **owner-verified metrics only**; otherwise repurpose cleanly as key buyer advantages (`6 Districts`, `100% Load Net-Metering Eligible*`, `LiFePO4 ~6,000-Cycle Tech*`, `Direct WhatsApp Support`).
7. **Projects (`#F2F3F0`):** Sticky stacking split cards (`1.4fr` photo / `1fr` white details + 3-stat row: *Capacity*, *Battery*, *District*). Unstack cleanly `<1200px`.
8. **Featured Reels Strip (`#FFFFFF`):** 3–4 compact 9:16 compressed thumbnail cards with Play badge opening clean modal or external Facebook Reel link.
9. **Testimonials (`#FFFFFF`):** Asymmetric grid (2-col `#0B6F82` featured quote + 2 `#F2F3F0` cards) mapping strictly to RR's 3 real permission-cleared Facebook reviews.
10. **FAQ (`#F2F3F0`):** Sticky left intro + right hairline accordion (lime `–` open, white `+` closed) covering On-grid vs Hybrid vs Off-grid, LiFePO4 vs Lead-acid, BMS compatibility, Net Metering 2025, warranty, district coverage.
11. **Contact / WhatsApp Quote Band (`p-3`, `rounded-[28px]`, `#08505E`):** Left contact links + right white `rounded-[22px]` **WhatsApp Quote Builder** card (fields styled `#F2F3F0`, `rounded-xl`, `border`).
12. **Footer (`rounded-[28px]`, `#08505E`):** Closing CTA row, 3 lime-icon rows (Email, Call/WhatsApp, Shonadanga address + Maps link once verified), glass link card, social icon buttons (Facebook, WhatsApp, Messenger), Copyright, Privacy (`PDPA 2026`), Terms, `Back to top` (`Fragment Mono`), faded giant `#0B6F82` `RR LITHIUM` watermark.

### Dynamic Storefront, Tools & Account
- **Products (`/products`):** Filter sidebar (drawer on mobile) + search + sort + 3-col `#FFFFFF` card grid (photo, brand badge, model code, `৳` price `tabular-nums`, `৳/kWh` pill, stock badge, Compare checkbox, Add-to-Cart, WhatsApp SKU button).
- **Product Detail (`/products/:slug`):** Gallery + key spec summary + sticky mobile Buy/WhatsApp bar + tabbed Spec Table, **CAN/RS485 Compatibility**, Datasheet PDF download, Warranty & Net-Metering note, Moderated Reviews.
- **Tools:** `/calculator` (appliance rows + presets → live sizing + 1-tap WhatsApp quote), `/compare` (sticky-left horizontal scroll table for up to 4 SKUs), `/compatibility` (filterable inverter × battery matrix).
- **Cart / Checkout / Account:** Slide-over Cart drawer; 2-col Checkout (Shipping/District Fee + COD or Manual bKash/Nagad Send Money TrxID instructions + Idempotency submit); `/account` tabs (Orders + Track + Bengali PDF Invoice, Bookings, Wishlist, Profile/Security).

### Admin CMS Dashboard (`/admin`)
- Compact density reusing exact tokens: `#08505E` fixed left sidebar (drawer mobile) with `#D6F53B` active pill, `#F2F3F0` main canvas, `#FFFFFF` bordered tables/cards, sticky filter/search/sort bars, clear status pills (`pending` amber, `verified`/`published` teal/green, `rejected`/`out_of_stock` `#C2412D`).
- Modules: Overview KPIs · Orders & TrxID Verification · Products & Datasheets · Brands/Badges (with Evidence Upload lock) · Compatibility Rules · Services & Projects · Facebook Reels · Testimonials (Consent flag) · FAQs · Site-Visit Bookings · Quote Leads · Delivery Zones · Settings · Audit Log (read-only).

## 6. Component Inventory & Required States

| Component | Default | Hover | Focus-Visible | Active | Disabled | Loading | Error | Empty |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Primary Lime Split CTA | `#D6F53B` + `#0E1B1E` icon cell | Subtle darken/lift | 2px `#08505E` / white ring (≥3:1) | Scale `0.98` | `opacity-50`, no pointer | Spinner replaces arrow | Shake/aria-live | N/A |
| Glass Secondary CTA | `#FFFFFF24` + lime icon cell | `#FFFFFF38` | 2px `#D6F53B` ring | Scale `0.98` | `opacity-50` | Spinner | N/A | N/A |
| Nav Pill Link | `#5E6B6D` | `#0E1B1E` | 2px `#08505E` ring | Lime/dark pill bg | N/A | N/A | N/A | N/A |
| Product Card | `#FFFFFF` + `#DFE3E0` | Subtle border `#0B6F82` | Card link ring | N/A | Quote-only hides Cart btn | Skeleton rect | Fallback broken-img SVG | Catalog empty state |
| Form Input / Select | `#F2F3F0` + `#DFE3E0` | `#CBD2CE` border | 2px `#0B6F82` ring | — | Muted bg + `not-allowed` | — | `#C2412D` border + helper | Placeholder |
| Data Table / Admin List | Clean rows + border-b | Soft `#F2F3F0` row | Row focus ring | Selected highlight | Action gated by role | Shimmer rows | Retry banner + `request_id` | Actionable CTA empty row |
| FAQ Accordion Item | Collapsed `+` white square | Subtle border | Full-row button ring | Expanded `–` lime square | N/A | N/A | N/A | Hidden if 0 FAQs |

## 7. Motion Specification

- **Hover/Color Transitions:** `200ms cubic-bezier(0.44, 0, 0.56, 1)`.
- **Border/Shadow Focus:** `200ms ease`.
- **Transforms / Drawer / Accordion:** `200ms–300ms ease-out` (`transform`, `opacity` only — zero layout thrashing).
- **Reduced Motion:** Wrap all scroll-linked effects (horizontal Solutions track, stacked Project cards, Count-Up stats, hero video) in `@media (prefers-reduced-motion: reduce)` → static, readable fallback immediately.

## 8. Accessibility (WCAG 2.2 AA) & Anti-Patterns

- **Pass/Fail Checks:** Text contrast ≥ `4.5:1` (`3:1` for ≥24px bold/large); visible `focus-visible` ring (`≥3:1` contrast); semantic landmarks (`header`, `nav`, `main`, `footer`); no nested interactive elements (`<button>` inside `<a>` forbidden); skip-to-content link; keyboard-navigable dropdowns, drawers, modals, accordion (`Enter`/`Space`/`Escape`/`Arrow`); `aria-live="polite"` on cart/toast/calculator outputs; proper `lang="en"` / `lang="bn"` on `<html />` and mixed-language spans; descriptive alt text on product/project photos (empty `alt=""` on decorative line art).
- **Anti-Patterns:**
  - *Don't* wrap single italic display words in `<code>` (breaks screen readers).
  - *Don't* split Bengali headings into per-letter `<span>` elements (destroys script shaping).
  - *Don't* auto-embed heavy Facebook iframes (wrecks mobile LCP/INP).
  - *Don't* use Sunvane's wind-farm numbers (`2.4 GW`, `3.1M t`) or fake testimonials.
  - *Don't* use ALL CAPS on body text or Bengali labels.
  - *Don't* trust client-only form validation or show raw stack traces.
