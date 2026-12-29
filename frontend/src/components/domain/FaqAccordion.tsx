import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/api/mocks/content.mock";
import { useLocale } from "@/context/LocaleContext";
import { StatusBadge } from "@/components/domain/StatusBadge";

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const { locale } = useLocale();
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null);

  if (faqs.length === 0) return null;

  return (
    <div className="divide-y divide-[#DFE3E0] border-t border-b border-[#DFE3E0]">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        const question = locale === "bn" ? faq.questionBn : faq.questionEn;
        const answer = locale === "bn" ? faq.answerBn : faq.answerEn;
        const category = locale === "bn" ? faq.categoryBn : faq.categoryEn;

        return (
          <div key={faq.id} className="py-4 sm:py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-[#08505E]"
            >
              <div className="space-y-1.5">
                <StatusBadge label={category} tone="neutral" />
                <h3 className="text-[18px] leading-[1.25] font-semibold text-[#0E1B1E] sm:text-[22px]">
                  {question}
                </h3>
              </div>
              <span
                aria-hidden="true"
                className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border rr-transition-color ${
                  isOpen
                    ? "border-[#0E1B1E]/15 bg-[#D6F53B] text-[#0E1B1E]"
                    : "border-[#DFE3E0] bg-white text-[#0E1B1E]"
                }`}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="mt-3 pr-12 text-sm leading-relaxed text-[#4B585A] sm:text-base">
                {answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
