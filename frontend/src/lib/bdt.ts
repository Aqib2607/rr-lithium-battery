import type { Locale } from "./constants";

/**
 * Formats an integer or decimal BDT amount cleanly using tabular digits.
 * Uses Indian/Bangladeshi comma grouping (en-IN / bn-BD grouping style).
 */
export function formatBDT(amount: number | null | undefined, locale: Locale = "en"): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return locale === "bn" ? "আলোচনা সাপেক্ষে" : "Confirm on enquiry";
  }
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(rounded);
  return `৳${formatted}`;
}

/**
 * Computes BDT per kWh (priceBDT / energyKwh) for lithium storage comparison.
 * Returns null when energyKwh is absent, <= 0, or price is missing.
 */
export function computeBdtPerKwh(
  priceBdt: number | null | undefined,
  energyKwh: number | null | undefined,
): number | null {
  if (!priceBdt || !energyKwh || energyKwh <= 0) return null;
  return Math.round(priceBdt / energyKwh);
}

export function formatBdtPerKwh(
  priceBdt: number | null | undefined,
  energyKwh: number | null | undefined,
  locale: Locale = "en",
): string | null {
  const perKwh = computeBdtPerKwh(priceBdt, energyKwh);
  if (perKwh === null) return null;
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(perKwh);
  return locale === "bn" ? `৳${formatted} / kWh` : `৳${formatted}/kWh`;
}
