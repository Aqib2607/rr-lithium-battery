import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Check, MapPin, MessageCircle, Search, ShieldCheck, X } from "lucide-react";
import { apiClient } from "@/api/client";
import type { ProjectItem } from "@/api/mocks/content.mock";
import { useLocale } from "@/context/LocaleContext";
import { BRAND_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { StatusBadge } from "@/components/domain/StatusBadge";
import { SplitCTA } from "@/components/domain/SplitCTA";
import { FaqAccordion } from "@/components/domain/FaqAccordion";
import { WhatsAppQuoteCard } from "@/components/domain/WhatsAppQuoteCard";

export function SolutionsPage() {
  const { locale, t, localizePath } = useLocale();
  const { data: solutions = [] } = useQuery({
    queryKey: ["solutions"],
    queryFn: () => apiClient.getSolutions(),
  });

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container">
        <EyebrowChip label={t.solutionsSection.eyebrow} />
        <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
          {locale === "bn"
            ? "অন-গ্রিড, হাইব্রিড, অফ-গ্রিড ও LiFePO4 সলিউশন"
            : "On-Grid (Net Metering 2025), Hybrid & Off-Grid Solutions"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4B585A] sm:text-base">
          {t.solutionsSection.lead}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {solutions.map((sol) => (
            <article
              key={sol.id}
              className="overflow-hidden rounded-[24px] border border-[#DFE3E0] bg-white"
            >
              <img
                src={sol.imageUrl}
                alt={locale === "bn" ? sol.titleBn : sol.titleEn}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <StatusBadge label={`Solution ${sol.num}`} tone="lime" />
                <h2 className="mt-3 text-2xl font-semibold text-[#0E1B1E]">
                  {locale === "bn" ? sol.titleBn : sol.titleEn}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4B585A]">
                  {locale === "bn" ? sol.summaryBn : sol.summaryEn}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[#DFE3E0] pt-4 text-sm text-[#0E1B1E]">
                  {(locale === "bn" ? sol.highlightsBn : sol.highlightsEn).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#08505E]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <SplitCTA
                    label={t.nav.calculator}
                    to={localizePath("/calculator")}
                    variant="teal"
                  />
                  <SplitCTA label={t.nav.getQuote} to={localizePath("/contact")} variant="lime" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsPage() {
  const { locale, t } = useLocale();
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const { data: projects = [] } = useQuery({
    queryKey: ["projects"],
    queryFn: () => apiClient.getProjects(),
  });

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container">
        <EyebrowChip label={`${t.common.demoTag} ${t.projectsSection.eyebrow}`} />
        <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
          {locale === "bn" ? "প্রজেক্ট গ্যালারি (নমুনা)" : "Completed & Sample Installations"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4B585A]">
          {locale === "bn"
            ? "মালিক কর্তৃক প্রকৃত সাইটের ছবি আপলোড না হওয়া পর্যন্ত প্রতিটি প্রজেক্টে [DEMO] ট্যাগ যুক্ত রয়েছে।"
            : "Every sample installation carries an explicit [DEMO] tag until real owner site photos are published via Admin CMS."}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p)}
              className="overflow-hidden rounded-[22px] border border-[#DFE3E0] bg-white text-left rr-transition-color hover:border-[#0B6F82]"
            >
              <img
                src={p.imageUrl}
                alt={locale === "bn" ? p.titleBn : p.titleEn}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge label={t.common.demoTag} tone="amber" />
                  <span className="text-xs font-semibold text-[#08505E]">
                    {locale === "bn" ? p.districtBn : p.districtEn}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-semibold text-[#0E1B1E]">
                  {locale === "bn" ? p.titleBn : p.titleEn}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-[#4B585A]">
                  {locale === "bn" ? p.summaryBn : p.summaryEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl overflow-hidden rounded-[24px] border border-[#DFE3E0] bg-white shadow-2xl">
            <div className="relative">
              <img
                src={selected.imageUrl}
                alt={locale === "bn" ? selected.titleBn : selected.titleEn}
                className="h-64 w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t.common.close}
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              <StatusBadge label={t.common.demoTag} tone="amber" />
              <h2 className="mt-2 text-2xl font-semibold text-[#0E1B1E]">
                {locale === "bn" ? selected.titleBn : selected.titleEn}
              </h2>
              <p className="mt-2 text-sm text-[#4B585A]">
                {locale === "bn" ? selected.summaryBn : selected.summaryEn}
              </p>
              <dl className="mt-5 grid grid-cols-3 gap-3 rounded-[16px] bg-[#F2F3F0] p-4 text-xs">
                <div>
                  <dt className="text-[#4B585A]">{t.projectsSection.statCapacity}</dt>
                  <dd className="rr-num mt-1 font-semibold text-[#0E1B1E]">
                    {selected.capacityLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4B585A]">{t.projectsSection.statBattery}</dt>
                  <dd className="rr-num mt-1 font-semibold text-[#0E1B1E]">
                    {selected.batteryLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4B585A]">{t.projectsSection.statDistrict}</dt>
                  <dd className="mt-1 font-semibold text-[#08505E]">
                    {locale === "bn" ? selected.districtBn : selected.districtEn}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AboutPage() {
  const { locale } = useLocale();
  const { data: brands = [] } = useQuery({
    queryKey: ["brands"],
    queryFn: () => apiClient.getBrands(),
  });

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container space-y-10">
        <div className="rounded-[24px] bg-[#08505E] p-7 text-white sm:p-10">
          <EyebrowChip
            label={
              locale === "bn"
                ? `প্রতিষ্ঠা: ${BRAND_INFO.foundingDateBn}`
                : `Established ${BRAND_INFO.foundingDate}`
            }
            dark
          />
          <h1 className="mt-4 text-[34px] leading-[1.1] font-semibold sm:text-[46px]">
            {locale === "bn"
              ? "খুলনা বিভাগে সোলার ও LiFePO4 স্টোরেজ সাপ্লাই ও ইঞ্জিনিয়ারিং"
              : "LiFePO4 Battery & Solar Engineering in Khulna Division"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {locale === "bn"
              ? `${BRAND_INFO.displayNameBn} ${BRAND_INFO.foundingDateBn} তারিখে যাত্রা শুরু করে। অবস্থান: ${BRAND_INFO.addressBn}। আমরা স্বচ্ছ সাইজিং, CAN/RS485 ম্যাচিং ও নির্ভরযোগ্য ব্যাকআপ সমাধানে কাজ করি।`
              : `${BRAND_INFO.displayName} was founded on ${BRAND_INFO.foundingDate} (${BRAND_INFO.addressScreenshot}). We focus on transparent load calculation, BMS-inverter pairing, and reliable backup across Khulna Division.`}
          </p>
        </div>

        {/* Neutral phrasing per D-05: Brands We Supply & Support + Service Areas (badges hidden unless verified) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#DFE3E0] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#0E1B1E]">
              {locale === "bn"
                ? "আমরা যেসব ব্র্যান্ড সাপ্লাই ও সাপোর্ট করি"
                : "Brands We Supply & Support"}
            </h2>
            <p className="mt-1.5 text-xs text-[#4B585A]">
              {locale === "bn"
                ? "অফিসিয়াল অনুমোদন ডকুমেন্ট আপলোড না হওয়া পর্যন্ত 'Authorized Dealer' ব্যাজ স্বয়ংক্রিয়ভাবে বন্ধ থাকে।"
                : "Official dealer authorization badges remain hidden unless supporting evidence documents are uploaded in Admin CMS."}
            </p>
            <ul className="mt-4 space-y-2.5">
              {brands.map((brand) => (
                <li
                  key={brand.id}
                  className="flex items-center justify-between rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-4 py-2.5"
                >
                  <div>
                    <span className="text-sm font-semibold text-[#0E1B1E]">{brand.name}</span>
                    <span className="block text-xs text-[#4B585A]">{brand.categoryFocus}</span>
                  </div>
                  {brand.isAuthorizedBadge && (
                    <StatusBadge label="Verified Authorized" tone="teal" />
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[#DFE3E0] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#0E1B1E]">
              {locale === "bn" ? "সেবা এলাকা (খুলনা বিভাগ)" : "Service Areas (Khulna Division)"}
            </h2>
            <p className="mt-1.5 text-xs text-[#4B585A]">
              {locale === "bn"
                ? "তালিকাভুক্তি সনদ আপলোড না হওয়া পর্যন্ত কোনো জেলার 'WZPDCL Enlisted' দাবি প্রদর্শিত হয় না।"
                : "District utility enlistment badges remain hidden until official documentation is verified."}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {(locale === "bn" ? BRAND_INFO.serviceDistrictsBn : BRAND_INFO.serviceDistricts).map(
                (district) => (
                  <div
                    key={district}
                    className="flex items-center gap-2 rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm font-medium text-[#0E1B1E]"
                  >
                    <MapPin className="h-4 w-4 text-[#08505E]" aria-hidden="true" />
                    <span>{district}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqPage() {
  const { locale, t } = useLocale();
  const [search, setSearch] = useState("");
  const { data: faqs = [] } = useQuery({
    queryKey: ["faqs"],
    queryFn: () => apiClient.getFaqs(),
  });

  const filtered = faqs.filter((f) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      f.questionEn.toLowerCase().includes(q) ||
      f.questionBn.toLowerCase().includes(q) ||
      f.answerEn.toLowerCase().includes(q) ||
      f.answerBn.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container max-w-4xl">
        <EyebrowChip label={t.faqSection.eyebrow} />
        <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
          {locale === "bn" ? "সার্চযোগ্য সাধারণ প্রশ্নোত্তর" : "Searchable Knowledge Base & FAQ"}
        </h1>
        <div className="relative mt-6">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4B585A]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              locale === "bn"
                ? "LiFePO4, নেট মিটারিং, CAN/RS485 খুঁজুন..."
                : "Search LiFePO4, Net Metering 2025, CAN/RS485..."
            }
            className="w-full rounded-[14px] border border-[#DFE3E0] bg-white py-3 pr-4 pl-10 text-sm text-[#0E1B1E]"
          />
        </div>
        <div className="mt-8 rounded-[22px] border border-[#DFE3E0] bg-white px-5 py-3 sm:px-7">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#4B585A]">
              No matching FAQ entries found.
            </p>
          ) : (
            <FaqAccordion faqs={filtered} />
          )}
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { locale, t } = useLocale();
  const waHref = buildWhatsAppUrl(
    locale === "bn"
      ? "আসসালামু আলাইকুম, আমি RR Lithium Battery-তে যোগাযোগ করতে চাই।"
      : "Hello RR Lithium Battery, I would like to discuss a solar or battery inquiry.",
  );

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <EyebrowChip label={t.contactSection.eyebrow} />
          <h1 className="text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
            {locale === "bn" ? "সরাসরি যোগাযোগ ও কোটেশন" : "Contact & Shonadanga Service Desk"}
          </h1>
          <p className="text-sm leading-relaxed text-[#4B585A] sm:text-base">
            {t.contactSection.lead}
          </p>

          <div className="rounded-[22px] border border-[#DFE3E0] bg-white p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#4B585A]">{t.contactSection.phoneLabel}</p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rr-num mt-1 inline-block text-lg font-bold text-[#08505E] hover:underline"
              >
                {BRAND_INFO.phoneDisplay} (WhatsApp)
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4B585A]">{t.contactSection.emailLabel}</p>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="mt-1 inline-block text-sm font-semibold text-[#0E1B1E] hover:underline"
              >
                {BRAND_INFO.email}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4B585A]">{t.contactSection.areaLabel}</p>
              <p className="mt-1 text-sm text-[#0E1B1E]">
                {locale === "bn" ? BRAND_INFO.addressBn : BRAND_INFO.addressScreenshot}
              </p>
              <p className="mt-1 text-xs text-[#4B585A]">
                {locale === "bn"
                  ? "সঠিক হোল্ডিং/মানচিত্র পিন মালিক যাচাই করার পর যুক্ত হবে।"
                  : "Exact holding pin and opening hours will be added once confirmed by owner."}
              </p>
            </div>
            <div className="pt-2">
              <a
                href={BRAND_INFO.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-4 py-2 text-xs font-semibold text-[#0E1B1E] hover:bg-white"
              >
                <MessageCircle className="h-4 w-4 text-[#08505E]" aria-hidden="true" />
                <span>{t.contactSection.messengerCta}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <WhatsAppQuoteCard />
        </div>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  const { locale } = useLocale();
  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container max-w-3xl rounded-[24px] border border-[#DFE3E0] bg-white p-6 sm:p-10">
        <EyebrowChip label="PDPA 2026 §15" icon={<ShieldCheck className="h-3 w-3" />} />
        <h1 className="mt-4 text-3xl font-semibold text-[#0E1B1E]">
          {locale === "bn"
            ? "গোপনীয়তা নীতি (PDPA ২০২৬ খসড়া কাঠামো)"
            : "Privacy Policy (Bangladesh PDPA 2026 §15 Skeleton)"}
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4B585A]">
          <p>
            {locale === "bn"
              ? `তথ্য নিয়ন্ত্রণকারী: ${BRAND_INFO.displayNameBn}, ${BRAND_INFO.addressBn}, ইমেইল: ${BRAND_INFO.email}।`
              : `Data Controller: ${BRAND_INFO.displayName}, ${BRAND_INFO.addressScreenshot}, Email: ${BRAND_INFO.email}.`}
          </p>
          <p>
            {locale === "bn"
              ? "সংগৃহীত তথ্য ও উদ্দেশ্য: আপনার নাম, মোবাইল নম্বর, জেলা, ডেলিভারি ঠিকানা এবং কোটেশন/সাইট ভিজিটের তথ্য শুধুমাত্র কোটেশন তৈরি, অর্ডার প্রক্রিয়াকরণ, ডেলিভারি এবং বিক্রয়োত্তর সহায়তার জন্য ব্যবহৃত হয়।"
              : "Data Collected & Purpose: Name, mobile number, district, delivery address, and system sizing notes are collected solely to prepare solar quotes, fulfill orders, verify manual bKash/Nagad TrxIDs, and coordinate site visits."}
          </p>
          <p>
            {locale === "bn"
              ? "তৃতীয় পক্ষ প্রসেসর: ফ্রন্টএন্ড হোস্টিংয়ের জন্য Cloudflare Pages এবং পরবর্তীতে অনুমোদিত ব্যাকএন্ড API সার্ভার ব্যবহার করা হবে।"
              : "Sub-processors: Cloudflare Pages (frontend edge delivery) and the owner-approved backend/R2 host once wired in Stage 6."}
          </p>
          <p>
            {locale === "bn"
              ? "আপনার অধিকার: তথ্য দেখা, সংশোধন বা মুছে ফেলার অনুরোধের জন্য rrlithiumbattery@gmail.com ঠিকানায় যোগাযোগ করুন (৩০ দিনের মধ্যে প্রক্রিয়াকরণ)।"
              : "Your Rights: Request access, correction, or erasure of your stored data within 30 days by emailing rrlithiumbattery@gmail.com."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { locale } = useLocale();
  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container max-w-3xl rounded-[24px] border border-[#DFE3E0] bg-white p-6 sm:p-10">
        <EyebrowChip label={locale === "bn" ? "শর্তাবলি" : "Terms & Disclaimers"} />
        <h1 className="mt-4 text-3xl font-semibold text-[#0E1B1E]">
          {locale === "bn"
            ? "শর্তাবলি, ওয়ারেন্টি ও ডিসক্লেইমার"
            : "Terms, Pricing & Net Metering Disclaimers"}
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4B585A]">
          <p>
            {locale === "bn"
              ? "১. প্রিভিউ ও মূল্য: আমদানি শুল্ক (SRO) পরিবর্তনের কারণে প্রতিটি নির্দিষ্ট মূল্যে 'Updated [date]' দেখানো হয় এবং কোটেশন-ভিত্তিক পণ্যের দাম হোয়াটসঅ্যাপে নিশ্চিত করতে হয়।"
              : "1. Pricing & Duty Volatility: Fixed BDT prices display an 'Updated [date]' indicator; import duty (Bangladesh SRO) changes may require confirmation on quote-only SKUs."}
          </p>
          <p>
            {locale === "bn"
              ? "২. লোড ক্যালকুলেটর ডিসক্লেইমার: অনলাইন ক্যালকুলেটরের ফলাফল শুধুমাত্র প্রাথমিক অনুমান; চূড়ান্ত ইনভার্টার ও ব্যাটারি সাইজিং সাইট পরিদর্শনের পর নির্ধারিত হয়।"
              : "2. Load Estimator Disclaimer: Calculator outputs are indicative engineering estimates pending physical site inspection, cable run length, and surge load verification."}
          </p>
          <p>
            {locale === "bn"
              ? "৩. নেট মিটারিং ২০২৫: গ্রিডে বিদ্যুৎ রপ্তানির চূড়ান্ত অনুমোদন সংশ্লিষ্ট ইউটিলিটি (WZPDCL/BREB/BPDB) এর নিয়ম ও ফিডার সক্ষমতার ওপর নির্ভরশীল।"
              : "3. Net Metering Guidelines 2025: Utility export approval depends on local feeder capacity and official utility inspection."}
          </p>
        </div>
      </div>
    </div>
  );
}
