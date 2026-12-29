import { en, type TranslationDictionary } from "./en";
import { bn } from "./bn";
import type { Locale } from "@/lib/constants";

export type { TranslationDictionary };

export const dictionaries: Record<Locale, TranslationDictionary> = {
  en,
  bn,
};

export function getDictionary(locale: Locale): TranslationDictionary {
  return dictionaries[locale];
}

export function getLocaleFromPathname(pathname: string): Locale {
  if (pathname === "/bn" || pathname.startsWith("/bn/")) {
    return "bn";
  }
  return "en";
}

/**
 * Maps an internal path between English root (`/products`) and Bengali mirror (`/bn/products`).
 */
export function localizeInternalPath(path: string, targetLocale: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const stripped =
    normalized === "/bn" ? "/" : normalized.startsWith("/bn/") ? normalized.slice(3) : normalized;

  if (targetLocale === "en") {
    return stripped || "/";
  }
  return stripped === "/" ? "/bn" : `/bn${stripped}`;
}
