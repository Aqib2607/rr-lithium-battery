import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle, X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SplitCTA } from "@/components/domain/SplitCTA";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const { locale, t, localizePath, switchLocale } = useLocale();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const links = [
    { label: t.nav.home, to: localizePath("/") },
    { label: t.nav.products, to: localizePath("/products") },
    { label: t.nav.solutions, to: localizePath("/solutions") },
    { label: t.nav.projects, to: localizePath("/projects") },
    { label: t.nav.calculator, to: localizePath("/calculator") },
    { label: t.nav.compatibility, to: localizePath("/compatibility") },
    { label: t.nav.compare, to: localizePath("/compare") },
    { label: t.nav.about, to: localizePath("/about") },
    { label: t.nav.faq, to: localizePath("/faq") },
    { label: t.nav.trackOrder, to: localizePath("/track-order") },
    { label: t.nav.contact, to: localizePath("/contact") },
    { label: t.nav.account, to: "/account" },
    { label: t.nav.admin, to: "/admin" },
  ];

  const waHref = buildWhatsAppUrl(
    locale === "bn"
      ? "আসসালামু আলাইকুম, আমি সোলার ও LiFePO4 কোটেশন জানতে চাই।"
      : "Hello RR Lithium Battery, I would like a solar/LiFePO4 quote.",
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.openMenu}
    >
      <div className="flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto bg-[#F2F3F0] p-5 shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-[#DFE3E0] pb-4">
            <span className="text-base font-semibold text-[#0E1B1E]">RR Lithium Battery</span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.nav.closeMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-white text-[#0E1B1E]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-[14px] border border-[#DFE3E0] bg-white p-3">
            <span className="text-xs font-medium text-[#4B585A]">Language / ভাষা</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  switchLocale("en");
                  onClose();
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  locale === "en" ? "bg-[#08505E] text-white" : "bg-[#F2F3F0] text-[#0E1B1E]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => {
                  switchLocale("bn");
                  onClose();
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  locale === "bn" ? "bg-[#08505E] text-white" : "bg-[#F2F3F0] text-[#0E1B1E]"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <nav aria-label="Mobile navigation" className="mt-4 space-y-1">
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className="flex items-center justify-between rounded-[12px] px-3.5 py-2.5 text-sm font-medium text-[#0E1B1E] hover:bg-white"
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="sticky bottom-0 mt-6 border-t border-[#DFE3E0] bg-[#F2F3F0] pt-4">
          <SplitCTA
            label={t.hero.secondaryCta}
            href={waHref}
            external
            variant="lime"
            icon={<MessageCircle className="h-4 w-4" />}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
