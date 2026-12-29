# 12. Clean Up Dead Code — Safe Removal Playbook

**When to Run:** Step A0 (strip Lovable/Framer junk), Step A9 (pre-launch cleanup), and end of any major phase.  
**Scope:** `frontend/` and `backend/` (excluding `node_modules/`, `vendor/`, `.git/`, `dist/`, `build/`, and committed migrations).

---

## 1. Copy-Ready Cleanup Audit Checklist

1. **Unused exports, components, hooks, utils:** e.g., unused Lovable-generated `shadcn/ui` primitives, orphaned demo sections, unused API helpers.
2. **Unreachable branches & commented-out blocks:** dead `if (false)` paths, leftover `console.log` / `dd()` / `dump()` calls.
3. **Unused dependencies:**
   - Frontend: check `frontend/package.json` with `npx knip` or `npx depcheck` *(confirm tool availability before installing — never blindly remove Tailwind/Vite peer deps or dynamic plugins!)*.
   - Backend: check `backend/composer.json` imports; verify Laravel service providers & config references.
4. **Stale feature flags / mock switches:** remove `USE_MOCK_API` fallback flags once API wiring passes; keep intentional Phase 2 toggles (`feature_online_gateway`, `feature_meta_pixel`) **only** if documented in `site_settings`.
5. **Duplicate logic to consolidate:**
   - Single `buildWhatsAppUrl()` helper in `frontend/src/lib/whatsapp.ts`
   - Single `formatBDT()` helper in `frontend/src/lib/bdt.ts`
   - Single `solarCalc.ts` estimator formula module
   - Single backend `OrderService` / `PaymentService` price math (`bcmath`)
6. **Leftover reference / Framer / Sunvane assets:** remove `#floto-widget-root`, `#__framer-badge-container`, unused `Lenis` wrapper, unreferenced Framer image URLs (all images must come from owned local assets or RR's R2 bucket — **no hotlinked `framerusercontent.com` assets in prod!**).
7. **Dead CSS classes & unused media:** audit `tokens.css` for unused vars, delete orphaned images in `frontend/public/`.

---

## 2. Mandatory Safety Protocol (Search Before Every Deletion)

Before deleting **any** file, export, route, or package:
1. Run repo-wide search including **dynamic imports, string references, Laravel container bindings, Blade views, route names, and tests**:
   - `rg "SymbolOrFilename" frontend/src backend/app backend/routes backend/resources`
2. If uncertain, **do NOT delete** — list it in the "Uncertain / Needs Confirmation" report table.
3. Delete in **small atomic commits** (e.g., 1 commit for unused mocks, 1 commit for unused shadcn components, 1 commit for dead packages).
4. After **every** deletion commit, run:
   - Frontend: `npx tsc --noEmit && npm run lint && npm run build && npm run test`
   - Backend: `./vendor/bin/pint --test && php artisan test`
5. Record exact lines removed + build results in `docs/memory.md`.

## 3. Cleanup Reporting Template

```markdown
| Commit | Scope Deleted | Files Removed | Lines +/- | Verification Output | Uncertain Items Held |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `<hash>` | `frontend/src/api/mocks/` | N files | -X / +Y | `tsc`/`build`/`test` exit 0 | None |
```
