import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BatteryCharging,
  Cpu,
  Mail,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  ShieldCheck,
} from "lucide-react";
import { apiClient } from "@/api/client";
import { useLocale } from "@/context/LocaleContext";
import { BRAND_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { SplitCTA } from "@/components/domain/SplitCTA";
import { StatusBadge } from "@/components/domain/StatusBadge";
import { ReelsStrip } from "@/components/domain/ReelsStrip";
import { FaqAccordion } from "@/components/domain/FaqAccordion";
import { WhatsAppQuoteCard } from "@/components/domain/WhatsAppQuoteCard";

export function HomePage() {
  const { locale, t, localizePath } = useLocale();
  const [motionPaused, setMotionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { data: solutions = [] } = useQuery({
    queryKey: ["solutions"],
    queryFn: () => apiClient.getSolutions(),
  });
  const { data: projects = [] } = useQuery({
    queryKey: ["projects"],
    queryFn: () => apiClient.getProjects(),
  });
  const { data: reels = [] } = useQuery({
    queryKey: ["reels"],
    queryFn: () => apiClient.getReels(),
  });
  const { data: testimonials = [] } = useQuery({
    queryKey: ["testimonials"],
    queryFn: () => apiClient.getTestimonials(),
  });
  const { data: faqs = [] } = useQuery({
    queryKey: ["faqs"],
    queryFn: () => apiClient.getFaqs(),
  });

  const heroWhatsAppUrl = buildWhatsAppUrl(
    locale === "bn"
      ? "আসসালামু আলাইকুম, আমি RR Lithium Battery থেকে সোলার ও LiFePO4 কোটেশন জানতে চাই।"
      : "Hello RR Lithium Battery, I would like a quote for LiFePO4 storage / solar system.",
  );

  const isAmbientAnimated = !motionPaused && !reducedMotion;

  return (
    <div>
      {/* 1. HERO INSET FRAME */}
      <section className="px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="relative mx-auto max-w-[1340px] overflow-hidden rounded-[22px] bg-[#08505E] text-white sm:rounded-[28px]">
          {/* Poster-first WebP hero visual */}
          <img
            src="/images/solar-home.webp"
            alt={
              locale === "bn"
                ? "খুলনা বিভাগে ছাদে সোলার প্যানেল ইনস্টলেশন"
                : "Rooftop solar installation in Khulna Division"
            }
            fetchPriority="high"
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[4000ms] ${
              isAmbientAnimated ? "scale-[1.03]" : "scale-100"
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(6,34,40,0.92) 0%, rgba(6,34,40,0.68) 54%, rgba(6,34,40,0.22) 100%)",
            }}
          />

          <div className="relative z-10 px-5 py-10 sm:px-10 sm:py-16 lg:py-20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <EyebrowChip label={t.hero.proofBadge} dark />
              {!reducedMotion && (
                <button
                  type="button"
                  aria-pressed={motionPaused}
                  onClick={() => setMotionPaused((prev) => !prev)}
                  aria-label={motionPaused ? t.hero.playVideo : t.hero.pauseVideo}
                  className="inline-flex items-center gap-1.5 rounded-[11px] border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md hover:bg-white/25"
                >
                  {motionPaused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{motionPaused ? t.hero.playVideo : t.hero.pauseVideo}</span>
                </button>
              )}
            </div>

            <div className="mt-8 max-w-4xl">
              <h1 className="text-[40px] leading-[1.04] font-semibold tracking-tight sm:text-[60px] xl:text-[76px]">
                {t.hero.headlineStart}
                <em className="rr-serif-em text-[#D6F53B]">{t.hero.headlineEmphasis}</em>
                {t.hero.headlineEnd}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {t.hero.subcopy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <SplitCTA label={t.hero.primaryCta} to={localizePath("/products")} variant="lime" />
                <SplitCTA
                  label={t.hero.secondaryCta}
                  href={heroWhatsAppUrl}
                  external
                  variant="glass"
                  icon={<MessageCircle className="h-4 w-4" />}
                />
              </div>
            </div>

            {/* 3 Verified-Fact Glass Stat Tiles */}
            <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-[16px] border border-white/25 bg-white/14 p-4 backdrop-blur-md">
                <p className="rr-num text-2xl font-bold text-[#D6F53B]">
                  {t.hero.stats.districtsValue}
                </p>
                <p className="mt-1 text-xs leading-snug text-white/85">
                  {t.hero.stats.districtsLabel}
                </p>
              </div>
              <div className="rounded-[16px] border border-white/25 bg-white/14 p-4 backdrop-blur-md">
                <p className="rr-num text-2xl font-bold text-[#D6F53B]">
                  {t.hero.stats.chemistryValue}
                </p>
                <p className="mt-1 text-xs leading-snug text-white/85">
                  {t.hero.stats.chemistryLabel}
                </p>
              </div>
              <div className="rounded-[16px] border border-white/25 bg-white/14 p-4 backdrop-blur-md">
                <p className="rr-num text-2xl font-bold text-[#D6F53B]">
                  {t.hero.stats.brandsValue}
                </p>
                <p className="mt-1 text-xs leading-snug text-white/85">
                  {t.hero.stats.brandsLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY SOLAR & LIFEPO4 — 4-COL ASYMMETRIC BENTO */}
      <section className="rr-section-py bg-[#F2F3F0]">
        <div className="rr-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <EyebrowChip label={t.whySection.eyebrow} />
              <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px] xl:text-[54px]">
                {t.whySection.headingStart}
                <em className="rr-serif-em text-[#08505E]">{t.whySection.headingEmphasis}</em>
                {t.whySection.headingEnd}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4B585A] md:text-base">
              {t.whySection.lead}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {/* 2-col featured photo card */}
            <div className="relative overflow-hidden rounded-[22px] border border-[#DFE3E0] bg-[#08505E] md:col-span-2">
              <img
                src="/images/battery-storage.webp"
                alt={t.whySection.featuredTitle}
                loading="lazy"
                className="h-72 w-full object-cover sm:h-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#062228]/90 via-[#062228]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#D6F53B] px-3 py-1 text-xs font-semibold text-[#0E1B1E]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CAN / RS485</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold sm:text-2xl">
                  {t.whySection.featuredTitle}
                </h3>
                <p className="mt-1.5 text-sm text-white/85">{t.whySection.featuredBody}</p>
              </div>
            </div>

            {/* White bento card */}
            <div className="flex flex-col justify-between rounded-[22px] border border-[#DFE3E0] bg-white p-6">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#F2F3F0] text-[#08505E]">
                  <BatteryCharging className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-[#0E1B1E]">
                  {t.whySection.card1Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B585A]">
                  {t.whySection.card1Body}
                </p>
              </div>
              <Link
                to={localizePath("/compatibility")}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#08505E] hover:underline"
              >
                <span>{t.nav.compatibility}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* #0B6F82 card with subtle decorative SVG line art */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#0B6F82] p-6 text-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 text-white/12"
                fill="none"
              >
                <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="1.5" />
                <path d="M100 20V180M20 100H180" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div className="relative z-10">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#D6F53B] text-[#0E1B1E]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{t.whySection.card2Title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  {t.whySection.card2Body}
                </p>
              </div>
              <Link
                to={localizePath("/calculator")}
                className="relative z-10 mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D6F53B] hover:underline"
              >
                <span>{t.nav.calculator}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS (#08505E) — Horizontal track on desktop >=1200px, clean vertical stack <1200px */}
      <section className="px-3 sm:px-5">
        <div className="mx-auto max-w-[1340px] rounded-[22px] bg-[#08505E] px-5 py-16 text-white sm:rounded-[28px] sm:px-10 sm:py-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <EyebrowChip label={t.solutionsSection.eyebrow} dark />
              <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight md:text-[44px] xl:text-[54px]">
                {t.solutionsSection.headingStart}
                <em className="rr-serif-em text-[#D6F53B]">{t.solutionsSection.headingEmphasis}</em>
                {locale === "en" ? " rooftop." : ""}
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-md text-sm text-white/80 lg:text-right">
                {t.solutionsSection.lead}
              </p>
              <SplitCTA
                label={t.solutionsSection.ctaLabel}
                to={localizePath("/solutions")}
                variant="lime"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {solutions.map((sol) => {
              const title = locale === "bn" ? sol.titleBn : sol.titleEn;
              const summary = locale === "bn" ? sol.summaryBn : sol.summaryEn;
              const highlights = locale === "bn" ? sol.highlightsBn : sol.highlightsEn;

              return (
                <article
                  key={sol.id}
                  className="flex flex-col justify-between rounded-[22px] border border-white/20 bg-white/10 p-5 backdrop-blur-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rr-num inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D6F53B] text-sm font-bold text-[#0E1B1E]">
                        {sol.num}
                      </span>
                      <img
                        src={sol.imageUrl}
                        alt=""
                        loading="lazy"
                        className="h-12 w-16 rounded-[10px] object-cover opacity-90"
                      />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{summary}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-4 text-xs text-white/85">
                      {highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6F53B]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS — 4 STEPPED ASCENDING CARDS */}
      <section className="rr-section-py bg-[#F2F3F0]">
        <div className="rr-container">
          <div className="max-w-2xl">
            <EyebrowChip label={t.processSection.eyebrow} />
            <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px] xl:text-[54px]">
              {t.processSection.headingStart}
              <em className="rr-serif-em text-[#08505E]">{t.processSection.headingEmphasis}</em>
              {locale === "en" ? " to handover." : ""}
            </h2>
            <p className="mt-3 text-sm text-[#4B585A] md:text-base">{t.processSection.lead}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-end gap-5 md:grid-cols-2 xl:grid-cols-4">
            {t.processSection.steps.map((step, idx) => {
              const heights = [
                "xl:min-h-[330px]",
                "xl:min-h-[390px]",
                "xl:min-h-[450px]",
                "xl:min-h-[510px]",
              ];
              const isFourth = idx === 3;
              return (
                <div
                  key={step.num}
                  className={`flex flex-col justify-between rounded-[22px] border p-6 ${heights[idx]} ${
                    isFourth
                      ? "border-[#0B6F82] bg-[#0B6F82] text-white"
                      : "border-[#DFE3E0] bg-white text-[#0E1B1E]"
                  }`}
                >
                  <span
                    className={`rr-num inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                      isFourth
                        ? "bg-[#D6F53B] text-[#0E1B1E]"
                        : "border border-[#DFE3E0] bg-[#F2F3F0] text-[#08505E]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isFourth ? "text-white/85" : "text-[#4B585A]"
                      }`}
                    >
                      {step.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. QUICK SNAPSHOT / VERIFIED FACTS (#FFFFFF) */}
      <section className="rr-section-py bg-white">
        <div className="rr-container">
          <div className="max-w-2xl">
            <EyebrowChip label={t.snapshotSection.eyebrow} />
            <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px] xl:text-[54px]">
              {t.snapshotSection.headingStart}
              <em className="rr-serif-em text-[#08505E]">{t.snapshotSection.headingEmphasis}</em>
              {locale === "en" ? " & facts." : ""}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {t.snapshotSection.items.map((item) => (
              <div key={item.title} className="border-l-2 border-[#08505E] pl-5">
                <p className="rr-num text-[44px] leading-none font-bold tracking-tight text-[#08505E] md:text-[56px] xl:text-[68px]">
                  {item.figure}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-[#0E1B1E]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B585A]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROJECTS — STICKY STACKING SPLIT CARDS */}
      <section className="rr-section-py bg-[#F2F3F0]">
        <div className="rr-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <EyebrowChip label={t.projectsSection.eyebrow} />
              <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px] xl:text-[54px]">
                {t.projectsSection.headingStart}
                <em className="rr-serif-em text-[#08505E]">{t.projectsSection.headingEmphasis}</em>
              </h2>
            </div>
            <SplitCTA
              label={t.projectsSection.viewAll}
              to={localizePath("/projects")}
              variant="teal"
            />
          </div>

          <div className="mt-10 space-y-6">
            {projects.map((proj, index) => (
              <article
                key={proj.id}
                style={{ top: `${92 + index * 18}px` }}
                className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#DFE3E0] bg-white xl:sticky xl:grid-cols-[1.4fr_1fr]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#08505E] xl:aspect-auto xl:min-h-[340px]">
                  <img
                    src={proj.imageUrl}
                    alt={locale === "bn" ? proj.titleBn : proj.titleEn}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <StatusBadge label={t.common.demoTag} tone="amber" />
                    <h3 className="mt-3 text-2xl font-semibold leading-snug text-[#0E1B1E]">
                      {locale === "bn" ? proj.titleBn : proj.titleEn}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B585A]">
                      {locale === "bn" ? proj.summaryBn : proj.summaryEn}
                    </p>
                  </div>

                  <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[#DFE3E0] pt-5">
                    <div>
                      <dt className="text-xs text-[#4B585A]">{t.projectsSection.statCapacity}</dt>
                      <dd className="rr-num mt-1 text-sm font-semibold text-[#0E1B1E]">
                        {proj.capacityLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4B585A]">{t.projectsSection.statBattery}</dt>
                      <dd className="rr-num mt-1 text-sm font-semibold text-[#0E1B1E]">
                        {proj.batteryLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4B585A]">{t.projectsSection.statDistrict}</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#08505E]">
                        {locale === "bn" ? proj.districtBn : proj.districtEn}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FACEBOOK REELS STRIP (LIGHTWEIGHT 9:16 THUMBNAILS) */}
      <ReelsStrip reels={reels} />

      {/* 8. TESTIMONIALS (3 LABELED [DEMO] SLOTS) */}
      <section className="rr-section-py border-t border-[#DFE3E0] bg-white">
        <div className="rr-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <EyebrowChip label={t.testimonialsSection.eyebrow} />
              <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px] xl:text-[54px]">
                {t.testimonialsSection.headingStart}
                <em className="rr-serif-em text-[#08505E]">
                  {t.testimonialsSection.headingEmphasis}
                </em>
              </h2>
            </div>
            <StatusBadge label={t.testimonialsSection.pendingBadge} tone="amber" />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className={`flex flex-col justify-between rounded-[22px] p-6 sm:p-8 ${
                  item.featured
                    ? "bg-[#0B6F82] text-white lg:row-span-2"
                    : "border border-[#DFE3E0] bg-[#F2F3F0] text-[#0E1B1E]"
                }`}
              >
                <p
                  className={`text-base leading-relaxed sm:text-lg ${
                    item.featured ? "text-white/95" : "text-[#0E1B1E]"
                  }`}
                >
                  “{locale === "bn" ? item.quoteBn : item.quoteEn}”
                </p>
                <footer className="mt-6 flex items-center justify-between gap-3 border-t border-current/15 pt-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D6F53B] text-xs font-bold text-[#0E1B1E]"
                      aria-hidden="true"
                    >
                      RR
                    </span>
                    <div>
                      <cite className="block not-italic text-sm font-semibold">
                        {locale === "bn" ? item.authorBn : item.authorEn}
                      </cite>
                      <span
                        className={`text-xs ${item.featured ? "text-white/80" : "text-[#4B585A]"}`}
                      >
                        {locale === "bn" ? item.roleBn : item.roleEn} ·{" "}
                        {locale === "bn" ? item.districtBn : item.districtEn}
                      </span>
                    </div>
                  </div>
                  <StatusBadge label={t.common.demoTag} tone={item.featured ? "lime" : "neutral"} />
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ — STICKY LEFT INTRO + RIGHT ACCORDION */}
      <section className="rr-section-py bg-[#F2F3F0]">
        <div className="rr-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <EyebrowChip label={t.faqSection.eyebrow} />
              <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
                {t.faqSection.headingStart}
                <em className="rr-serif-em text-[#08505E]">{t.faqSection.headingEmphasis}</em>
                {locale === "en" ? " you buy." : ""}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B585A] sm:text-base">
                {t.faqSection.lead}
              </p>
              <div className="mt-6">
                <SplitCTA
                  label={t.faqSection.allFaqsCta}
                  to={localizePath("/faq")}
                  variant="teal"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 10. CONTACT INSET FRAME (#08505E) + WHATSAPP QUOTE BUILDER */}
      <section className="px-3 sm:px-5">
        <div className="mx-auto max-w-[1340px] rounded-[22px] bg-[#08505E] px-5 py-14 text-white sm:rounded-[28px] sm:px-10 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <EyebrowChip label={t.contactSection.eyebrow} dark />
              <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight md:text-[44px]">
                {t.contactSection.headingStart}
                <em className="rr-serif-em text-[#D6F53B]">{t.contactSection.headingEmphasis}</em>
                {locale === "en" ? " today." : ""}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {t.contactSection.lead}
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-[16px] border border-white/20 bg-white/10 p-4 hover:bg-white/15"
                >
                  <Phone className="h-5 w-5 text-[#D6F53B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-white/75">{t.contactSection.phoneLabel}</p>
                    <p className="rr-num text-sm font-semibold">{BRAND_INFO.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-3 rounded-[16px] border border-white/20 bg-white/10 p-4 hover:bg-white/15"
                >
                  <Mail className="h-5 w-5 text-[#D6F53B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-white/75">{t.contactSection.emailLabel}</p>
                    <p className="text-sm font-semibold">{BRAND_INFO.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-[16px] border border-white/20 bg-white/10 p-4">
                  <MapPin className="h-5 w-5 shrink-0 text-[#D6F53B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-white/75">{t.contactSection.areaLabel}</p>
                    <p className="text-sm font-medium">
                      {locale === "bn" ? BRAND_INFO.addressBn : BRAND_INFO.addressScreenshot}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <WhatsAppQuoteCard />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
