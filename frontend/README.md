# RR Lithium Battery — Frontend (`RRLB-STAGE5-LOVABLE-FE-V1`)

Bilingual (`EN` default + `BN /bn/*` mirror) solar-energy and LiFePO4 battery storefront, engineering tools, customer account preview, and Admin CMS shell built with React, TypeScript, TanStack Start/Router, TanStack Query, Tailwind CSS, React Hook Form + Zod, and `lucide-react`.

## Completed Phases

- **Phase L1 (Complete):** Design tokens (`src/styles/tokens.css`), Google Fonts (`Instrument Sans`, `Instrument Serif`, `Inter`, `Fragment Mono`, `Hind Siliguri`), EN/BN i18n dictionaries & `LocaleContext`, `bdt.ts`, `whatsapp.ts` (`wa.me/8801615920367`), `solarCalc.ts`, `validators.ts`, `Navbar`, `MobileDrawer`, `CartDrawer`, and `Footer`.
- **Phase L2 (Complete):** Home page (`/` & `/bn`) implementing cleaned Sunvane rhythm: Hero frame with poster-first WebP & reduced-motion toggle, Why Solar & LiFePO4 bento, Solutions section, 4-step How It Works cards, Verified Snapshot band, sticky Projects showcase (`[DEMO]`), lightweight 9:16 Facebook Reels strip, 3 `[DEMO]` testimonial slots, sticky FAQ accordion, and WhatsApp Quote Builder (`hp_company` honeypot + PDPA consent).
- **Phase L3 (Complete):** Filterable Products catalog (`/products`), Product Detail (`/products/:slug`), Solar & LiFePO4 Load Calculator (`/calculator`), BMS CAN/RS485 Compatibility Matrix (`/compatibility`), Spec & `৳/kWh` Compare table (`/compare`), Solutions/Projects/About/FAQ/Contact/Privacy/Terms, Track Order (`/track-order`), Checkout (`/checkout` with COD & manual bKash/Nagad TrxID), Demo Auth (`/login`, `/register`, `/forgot-password`), Account tabs (`/account`), and 14-module Admin CMS shell (`/admin` & `/admin/$section`).

## Temporary Mock Boundary (`src/api/mocks/`)

All business data is strictly isolated behind `src/api/client.ts` using temporary mock files:
- `src/api/mocks/catalog.mock.ts` (`[DEMO]` products, brands with `isAuthorizedBadge: false`, compatibility rules, delivery zones)
- `src/api/mocks/content.mock.ts` (solutions, `[DEMO]` projects, `[DEMO]` reels, 3 `[DEMO]` testimonials, FAQs)
- `src/api/mocks/orders.mock.ts` (`[DEMO]` orders, bookings, moderated reviews)
- `src/api/mocks/admin.mock.ts` (`[DEMO]` quote leads & audit logs)

## Development Commands

```sh
npm install
npm run dev
npm run test
npm run lint
npx tsc --noEmit
npm run build
```
