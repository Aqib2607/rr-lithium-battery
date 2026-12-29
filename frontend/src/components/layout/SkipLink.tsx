import { useLocale } from "@/context/LocaleContext";

export function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-[#D6F53B] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#0E1B1E] focus:shadow-lg"
    >
      {t.meta.skipToContent}
    </a>
  );
}
