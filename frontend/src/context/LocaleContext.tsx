import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import type { Locale } from "@/lib/constants";
import {
  getDictionary,
  getLocaleFromPathname,
  localizeInternalPath,
  type TranslationDictionary,
} from "@/i18n";

interface LocaleContextValue {
  locale: Locale;
  t: TranslationDictionary;
  localizePath: (path: string) => string;
  switchLocale: (next?: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const locale = getLocaleFromPathname(location.pathname);
  const t = getDictionary(locale);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const localizePath = (path: string) => localizeInternalPath(path, locale);

  const switchLocale = (next?: Locale) => {
    const target: Locale = next ?? (locale === "en" ? "bn" : "en");
    const targetPath = localizeInternalPath(location.pathname, target);
    void navigate({ to: targetPath });
  };

  return (
    <LocaleContext.Provider value={{ locale, t, localizePath, switchLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: "en",
      t: getDictionary("en"),
      localizePath: (p) => p,
      switchLocale: () => {},
    };
  }
  return ctx;
}
