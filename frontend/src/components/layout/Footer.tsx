import { Link } from "@tanstack/react-router";
import { ArrowUp, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { BRAND_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SplitCTA } from "@/components/domain/SplitCTA";

export function Footer() {
  const { locale, t, localizePath } = useLocale();
  const waHref = buildWhatsAppUrl(
    locale === "bn"
      ? "আসসালামু আলাইকুম, RR Lithium Battery থেকে সোলার ও লিথিয়াম ব্যাটারির তথ্য জানতে চাই।"
      : "Hello RR Lithium Battery, I would like information on your solar & LiFePO4 systems.",
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="px-3 pb-4 pt-6 sm:px-5">
      <div className="mx-auto max-w-[1340px] overflow-hidden rounded-[22px] bg-[#08505E] px-5 pt-12 pb-6 text-white sm:rounded-[28px] sm:px-10 sm:pt-16">
        {/* Closing CTA Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-[32px] leading-[1.1] font-semibold tracking-tight sm:text-[44px] lg:text-[52px]">
              {t.footer.ctaHeadingStart}
              <em className="rr-serif-em text-[#D6F53B]">{t.footer.ctaHeadingEmphasis}</em>
              {locale === "en" ? " backup." : "।"}
            </h2>
            <p className="mt-3 text-sm text-white/80 sm:text-base">
              {locale === "bn"
                ? `খুলনা বিভাগের ৬ জেলায় সোলার ও LiFePO4 স্টোরেজ সাপোর্ট · প্রতিষ্ঠা: ${BRAND_INFO.foundingDateBn}`
                : `Serving 6 districts across Khulna Division · Established ${BRAND_INFO.foundingDate}`}
            </p>
          </div>
          <div className="shrink-0">
            <SplitCTA label={t.footer.ctaButton} to={localizePath("/calculator")} variant="lime" />
          </div>
        </div>

        {/* Contact Rows + Glass Links Panel */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 3 Lime-icon contact rows */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="flex items-center gap-3.5 rounded-[16px] border border-white/15 bg-white/8 p-3.5 rr-transition-color hover:bg-white/15"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#D6F53B] text-[#0E1B1E]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-white/75">{t.contactSection.emailLabel}</span>
                <span className="block truncate text-sm font-semibold">{BRAND_INFO.email}</span>
              </span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-[16px] border border-white/15 bg-white/8 p-3.5 rr-transition-color hover:bg-white/15"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#D6F53B] text-[#0E1B1E]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-white/75">{t.contactSection.phoneLabel}</span>
                <span className="rr-num block text-sm font-semibold">
                  {BRAND_INFO.phoneDisplay} (WhatsApp)
                </span>
              </span>
            </a>

            <div className="flex items-center gap-3.5 rounded-[16px] border border-white/15 bg-white/8 p-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#D6F53B] text-[#0E1B1E]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-white/75">{t.contactSection.areaLabel}</span>
                <span className="block text-sm font-medium">
                  {locale === "bn" ? BRAND_INFO.addressBn : BRAND_INFO.addressScreenshot}
                </span>
              </span>
            </div>
          </div>

          {/* Glass Links Panel */}
          <div className="grid grid-cols-2 gap-6 rounded-[22px] border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#D6F53B] uppercase">
                {t.footer.quickLinksTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                <li>
                  <Link to={localizePath("/products")} className="hover:text-white">
                    {t.nav.products}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath("/solutions")} className="hover:text-white">
                    {t.nav.solutions}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath("/projects")} className="hover:text-white">
                    {t.nav.projects}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath("/about")} className="hover:text-white">
                    {t.nav.about}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#D6F53B] uppercase">
                {t.footer.toolsLinksTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                <li>
                  <Link to={localizePath("/calculator")} className="hover:text-white">
                    {t.nav.calculator}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath("/compatibility")} className="hover:text-white">
                    {t.nav.compatibility}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath("/compare")} className="hover:text-white">
                    {t.nav.compare}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath("/faq")} className="hover:text-white">
                    {t.nav.faq}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#D6F53B] uppercase">
                {t.footer.supportLinksTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                <li>
                  <Link to={localizePath("/track-order")} className="hover:text-white">
                    {t.nav.trackOrder}
                  </Link>
                </li>
                <li>
                  <Link to="/account" className="hover:text-white">
                    {t.nav.account}
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-white">
                    {t.nav.admin}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath("/contact")} className="hover:text-white">
                    {t.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Social + Legal + Back to top */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/80">
            <span>{t.footer.copyright}</span>
            <Link to={localizePath("/privacy")} className="underline-offset-4 hover:underline">
              {t.footer.privacy}
            </Link>
            <Link to={localizePath("/terms")} className="underline-offset-4 hover:underline">
              {t.footer.terms}
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {/* Plain accessible external destination links (no retired FB Chat Plugin script) */}
            <a
              href={BRAND_INFO.facebookPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RR Lithium Battery Facebook"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] border border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] border border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={BRAND_INFO.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Messenger"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] border border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="rr-mono ml-2 inline-flex h-9 items-center gap-1.5 rounded-[12px] border border-white/25 bg-white/10 px-3 text-white hover:bg-white/20"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Giant faded #0B6F82 watermark */}
        <div
          aria-hidden="true"
          className="mt-8 select-none overflow-hidden text-center text-[12vw] leading-[0.88] font-bold tracking-tighter text-[#0B6F82]/45 sm:text-[96px] lg:text-[128px]"
        >
          RR LITHIUM
        </div>
      </div>
    </footer>
  );
}
