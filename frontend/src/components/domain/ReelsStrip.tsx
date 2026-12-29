import { useEffect, useState } from "react";
import { ExternalLink, Play, X } from "lucide-react";
import type { ReelItem } from "@/api/mocks/content.mock";
import { useLocale } from "@/context/LocaleContext";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { StatusBadge } from "@/components/domain/StatusBadge";

export function ReelsStrip({ reels }: { reels: ReelItem[] }) {
  const { locale, t } = useLocale();
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  useEffect(() => {
    if (!activeReel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeReel]);

  return (
    <section className="rr-section-py bg-white">
      <div className="rr-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <EyebrowChip label={t.reelsSection.eyebrow} />
            <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px] xl:text-[54px]">
              {t.reelsSection.headingStart}
              <em className="rr-serif-em text-[#08505E]">{t.reelsSection.headingEmphasis}</em>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4B585A] md:text-base">{t.reelsSection.lead}</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {reels.map((reel) => {
            const title = locale === "bn" ? reel.titleBn : reel.titleEn;
            const category = locale === "bn" ? reel.categoryBn : reel.categoryEn;
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative overflow-hidden rounded-[22px] border border-[#DFE3E0] bg-[#08505E] text-left focus-visible:outline-[#0B6F82]"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden">
                  <img
                    src={reel.thumbnailUrl}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover rr-transition-transform group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#062228]/90 via-[#062228]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <StatusBadge label={category} tone="lime" />
                    <span className="rr-mono rounded-full bg-black/55 px-2 py-0.5 text-white">
                      {reel.durationLabel}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md rr-transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="line-clamp-2 text-sm font-semibold text-white">{title}</p>
                    <p className="mt-1 text-xs text-[#D6F53B]">{t.reelsSection.watchReel}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightweight preview modal (zero auto-loaded FB iframes) */}
      {activeReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "bn" ? activeReel.titleBn : activeReel.titleEn}
        >
          <div className="w-full max-w-md overflow-hidden rounded-[24px] border border-[#DFE3E0] bg-white shadow-2xl">
            <div className="relative aspect-[9/12] w-full bg-[#08505E]">
              <img
                src={activeReel.thumbnailUrl}
                alt={locale === "bn" ? activeReel.titleBn : activeReel.titleEn}
                className="h-full w-full object-cover opacity-90"
              />
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label={t.common.close}
                className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062228] to-transparent p-5 text-white">
                <StatusBadge label={t.common.demoTag} tone="lime" />
                <h3 className="mt-2 text-lg font-semibold">
                  {locale === "bn" ? activeReel.titleBn : activeReel.titleEn}
                </h3>
                <p className="mt-1 text-xs text-white/80">
                  {locale === "bn"
                    ? "রিয়েল ফেসবুক রিলস লিংক অ্যাডমিন সিএমএস থেকে যুক্ত হলে সরাসরি খুলবে।"
                    : "Lightweight preview mode — opens the verified Facebook Reel URL externally."}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 bg-[#F2F3F0] p-4">
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                className="rounded-[12px] border border-[#DFE3E0] bg-white px-4 py-2 text-sm font-medium text-[#0E1B1E]"
              >
                {t.common.close}
              </button>
              <a
                href={activeReel.facebookReelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[12px] bg-[#08505E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B6F82]"
              >
                <span>{t.reelsSection.openOnFacebook}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
