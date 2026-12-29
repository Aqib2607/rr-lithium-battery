import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, User } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useCart } from "@/context/CartContext";
import { useCompare } from "@/context/CompareContext";
import { SplitCTA } from "@/components/domain/SplitCTA";
import { MobileDrawer } from "./MobileDrawer";

export function BrandBadge({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {/* Clean circular blue badge honoring D-07b */}
      <span
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#D6F53B] bg-[#0B6F82] text-xs font-bold tracking-tight text-white shadow-xs"
        aria-hidden="true"
      >
        RR
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-tight text-[#0E1B1E]">
            RR Lithium Battery
          </span>
          <span className="rr-mono text-[10px] text-[#4B585A]">Khulna · LiFePO4</span>
        </span>
      )}
    </span>
  );
}

export function Navbar() {
  const { locale, t, localizePath, switchLocale } = useLocale();
  const { totalCount, openDrawer } = useCart();
  const { compareIds } = useCompare();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, to: localizePath("/") },
    { label: t.nav.products, to: localizePath("/products") },
    { label: t.nav.solutions, to: localizePath("/solutions") },
    { label: t.nav.projects, to: localizePath("/projects") },
    { label: t.nav.calculator, to: localizePath("/calculator") },
    { label: t.nav.contact, to: localizePath("/contact") },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DFE3E0]/80 bg-[#F2F3F0]/95 backdrop-blur-md">
        <div className="rr-container flex h-18 items-center justify-between gap-3">
          <Link
            to={localizePath("/")}
            className="rounded-xl p-1 focus-visible:outline-[#08505E]"
            aria-label="RR Lithium Battery home"
          >
            <BrandBadge />
          </Link>

          {/* Centered white pill links (desktop) */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-[#DFE3E0] bg-white px-2 py-1.5 lg:flex"
          >
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeProps={{
                  className: "bg-[#08505E] text-white hover:bg-[#08505E] hover:text-white",
                }}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#4B585A] rr-transition-color hover:bg-[#F2F3F0] hover:text-[#0E1B1E]"
              >
                {item.label}
              </Link>
            ))}
            {compareIds.length > 0 && (
              <Link
                to={localizePath("/compare")}
                className="ml-1 inline-flex items-center gap-1 rounded-full bg-[#D6F53B] px-3 py-1 text-xs font-semibold text-[#0E1B1E]"
              >
                {t.nav.compare} ({compareIds.length})
              </Link>
            )}
          </nav>

          {/* Right action cluster */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => switchLocale()}
              aria-label={t.nav.langToggleLabel}
              className="inline-flex h-10 items-center rounded-[12px] border border-[#DFE3E0] bg-white px-3 text-xs font-semibold text-[#0E1B1E] rr-transition-color hover:border-[#0B6F82]"
            >
              {locale === "en" ? "বাংলা" : "EN"}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={t.nav.cartLabel}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-white text-[#0E1B1E] rr-transition-color hover:border-[#0B6F82]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {totalCount > 0 && (
                <span className="rr-num absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D6F53B] px-1 text-[11px] font-bold text-[#0E1B1E]">
                  {totalCount}
                </span>
              )}
            </button>

            <Link
              to="/account"
              aria-label={t.nav.account}
              className="hidden h-10 w-10 items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-white text-[#0E1B1E] rr-transition-color hover:border-[#0B6F82] sm:inline-flex"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="hidden sm:block">
              <SplitCTA label={t.nav.getQuote} to={localizePath("/contact")} variant="lime" />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-white text-[#0E1B1E] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
