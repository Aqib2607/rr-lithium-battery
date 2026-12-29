import type { Locale } from "./constants";

export interface ApplianceItem {
  id: string;
  nameEn: string;
  nameBn: string;
  watts: number;
  qty: number;
  hoursPerDay: number;
  backupHours: number;
}

export interface SolarEstimateResult {
  dailyWh: number;
  dailyKwh: number;
  peakWatts: number;
  backupWh: number;
  recommendedInverterKw: number;
  recommendedBatteryKwh: number;
  recommendedSolarKwp: number;
}

export const STARTER_APPLIANCES: ApplianceItem[] = [
  {
    id: "fan",
    nameEn: "Ceiling Fan",
    nameBn: "সিলিং ফ্যান",
    watts: 75,
    qty: 3,
    hoursPerDay: 12,
    backupHours: 6,
  },
  {
    id: "led",
    nameEn: "LED Light",
    nameBn: "এলইডি লাইট",
    watts: 15,
    qty: 6,
    hoursPerDay: 8,
    backupHours: 6,
  },
  {
    id: "tv",
    nameEn: "LED TV",
    nameBn: "এলইডি টিভি",
    watts: 90,
    qty: 1,
    hoursPerDay: 5,
    backupHours: 4,
  },
  {
    id: "fridge",
    nameEn: "Inverter Refrigerator",
    nameBn: "ইনভার্টার ফ্রিজ",
    watts: 150,
    qty: 1,
    hoursPerDay: 10,
    backupHours: 6,
  },
  {
    id: "router",
    nameEn: "Wi-Fi Router & ONU",
    nameBn: "ওয়াই-ফাই রাউটার ও ওএনইউ",
    watts: 18,
    qty: 1,
    hoursPerDay: 24,
    backupHours: 8,
  },
  {
    id: "ac",
    nameEn: "1.5T Inverter AC",
    nameBn: "১.৫ টন ইনভার্টার এসি",
    watts: 1400,
    qty: 0,
    hoursPerDay: 6,
    backupHours: 2,
  },
  {
    id: "pump",
    nameEn: "Water Pump (0.5 HP)",
    nameBn: "পানির পাম্প (০.৫ HP)",
    watts: 450,
    qty: 0,
    hoursPerDay: 1,
    backupHours: 0.5,
  },
];

const INVERTER_STEPS_KW = [1, 2, 3, 3.6, 5, 6, 8, 10, 12, 15, 20, 25, 30];

export const CALC_CONSTANTS = {
  lifepo4Dod: 0.85,
  inverterEfficiency: 0.9,
  khulnaPeakSunHours: 4.5,
  arrayDerateFactor: 0.75,
  inverterHeadroomMultiplier: 1.25,
} as const;

/**
 * Deterministic Solar & LiFePO4 sizing helper per Spec 2:
 * - Daily energy Wh = sum(watts * qty * hoursPerDay)
 * - Peak running W = sum(watts * qty)
 * - Recommended inverter kW = next standard step >= ceil((peak * 1.25) / 1000)
 * - Recommended LiFePO4 kWh = (backupWh / (0.85 DoD * 0.90 eff)) / 1000
 * - Approximate solar array kWp = dailyKwh / (4.5 PSH * 0.75 derate)
 */
export function calculateSolarEstimate(items: ApplianceItem[]): SolarEstimateResult {
  let dailyWh = 0;
  let peakWatts = 0;
  let backupWh = 0;

  for (const item of items) {
    const watts = Math.max(0, item.watts || 0);
    const qty = Math.max(0, item.qty || 0);
    const hoursPerDay = Math.max(0, Math.min(24, item.hoursPerDay || 0));
    const backupHours = Math.max(0, Math.min(24, item.backupHours || 0));

    dailyWh += watts * qty * hoursPerDay;
    peakWatts += watts * qty;
    backupWh += watts * qty * backupHours;
  }

  const dailyKwh = +(dailyWh / 1000).toFixed(2);
  const rawInverterKw = (peakWatts * CALC_CONSTANTS.inverterHeadroomMultiplier) / 1000;
  const recommendedInverterKw =
    peakWatts === 0
      ? 0
      : (INVERTER_STEPS_KW.find((step) => step >= rawInverterKw) ?? Math.ceil(rawInverterKw));

  const recommendedBatteryKwh =
    backupWh === 0
      ? 0
      : +(
          backupWh /
          (CALC_CONSTANTS.lifepo4Dod * CALC_CONSTANTS.inverterEfficiency) /
          1000
        ).toFixed(2);

  const recommendedSolarKwp =
    dailyKwh === 0
      ? 0
      : +(
          dailyKwh /
          (CALC_CONSTANTS.khulnaPeakSunHours * CALC_CONSTANTS.arrayDerateFactor)
        ).toFixed(2);

  return {
    dailyWh: Math.round(dailyWh),
    dailyKwh,
    peakWatts: Math.round(peakWatts),
    backupWh: Math.round(backupWh),
    recommendedInverterKw,
    recommendedBatteryKwh,
    recommendedSolarKwp,
  };
}

export function formatEstimateWhatsAppSummary(params: {
  locale: Locale;
  district: string;
  estimate: SolarEstimateResult;
  activeItems: ApplianceItem[];
}): string {
  const { locale, district, estimate, activeItems } = params;
  const itemLines = activeItems
    .filter((i) => i.qty > 0)
    .map((i) =>
      locale === "bn"
        ? `- ${i.nameBn}: ${i.qty}টি (${i.watts}W, দিনে ${i.hoursPerDay}ঘণ্টা, ব্যাকআপ ${i.backupHours}ঘণ্টা)`
        : `- ${i.nameEn}: ${i.qty}x (${i.watts}W, ${i.hoursPerDay}h/day, ${i.backupHours}h backup)`,
    )
    .join("\n");

  if (locale === "bn") {
    return [
      "সোলার ও LiFePO4 লোড এস্টিমেট (RR Lithium Battery):",
      `জেলা: ${district}`,
      `পিক লোড: ${estimate.peakWatts} W`,
      `দৈনিক ব্যবহার: ${estimate.dailyKwh} kWh`,
      `প্রস্তাবিত ইনভার্টার: ${estimate.recommendedInverterKw} kW`,
      `প্রস্তাবিত LiFePO4 ব্যাটারি: ${estimate.recommendedBatteryKwh} kWh`,
      `প্রস্তাবিত সোলার প্যানেল: ${estimate.recommendedSolarKwp} kWp`,
      "লোড তালিকা:",
      itemLines || "- কাস্টম লোড",
      "(নোট: সাইট পরিদর্শন সাপেক্ষে চূড়ান্ত সাইজিং নিশ্চিত করা হবে)",
    ].join("\n");
  }

  return [
    "Solar & LiFePO4 Load Estimate (RR Lithium Battery):",
    `District: ${district}`,
    `Peak Running Load: ${estimate.peakWatts} W`,
    `Daily Energy: ${estimate.dailyKwh} kWh`,
    `Suggested Inverter: ${estimate.recommendedInverterKw} kW`,
    `Suggested LiFePO4 Battery: ${estimate.recommendedBatteryKwh} kWh`,
    `Approx. Solar Array: ${estimate.recommendedSolarKwp} kWp`,
    "Appliances:",
    itemLines || "- Custom load",
    "(Note: Indicative estimate pending on-site inspection)",
  ].join("\n");
}
