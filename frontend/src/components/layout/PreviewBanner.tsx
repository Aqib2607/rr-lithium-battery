import { Info } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

export function PreviewBanner() {
  const { t } = useLocale();
  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-[#DFE3E0] bg-[#08505E] px-4 py-1.5 text-center text-xs font-medium text-white/95"
    >
      <span className="inline-flex items-center gap-1.5">
        <Info className="h-3.5 w-3.5 shrink-0 text-[#D6F53B]" aria-hidden="true" />
        <span>{t.meta.previewBanner}</span>
      </span>
    </div>
  );
}
