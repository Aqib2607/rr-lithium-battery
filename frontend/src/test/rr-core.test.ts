import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { computeBdtPerKwh, formatBDT } from "@/lib/bdt";
import { calculateSolarEstimate } from "@/lib/solarCalc";
import { localizeInternalPath } from "@/i18n";

describe("RR Lithium Battery core utilities", () => {
  it("builds strict WhatsApp URL with digits 8801615920367", () => {
    const url = buildWhatsAppUrl("Hello 51.2V 100Ah quote");
    expect(url).toMatch(/^https:\/\/wa\.me\/8801615920367\?text=.+/);
    expect(url).not.toContain("+880");
  });

  it("formats BDT and computes BDT per kWh", () => {
    expect(formatBDT(118000, "en")).toBe("৳1,18,000");
    expect(formatBDT(null, "en")).toBe("Confirm on enquiry");
    expect(computeBdtPerKwh(118000, 5.12)).toBe(23047);
    expect(computeBdtPerKwh(118000, 0)).toBeNull();
  });

  it("computes deterministic solar and LiFePO4 sizing", () => {
    const res = calculateSolarEstimate([
      {
        id: "t1",
        nameEn: "Fan",
        nameBn: "ফ্যান",
        watts: 100,
        qty: 2,
        hoursPerDay: 10,
        backupHours: 5,
      },
    ]);
    expect(res.peakWatts).toBe(200);
    expect(res.dailyWh).toBe(2000);
    expect(res.dailyKwh).toBe(2);
    expect(res.recommendedInverterKw).toBe(1);
    // 1000 Wh / (0.85 * 0.90) / 1000 = 1.31 kWh
    expect(res.recommendedBatteryKwh).toBe(1.31);
    // 2 kWh / (4.5 * 0.75) = 0.59 kWp
    expect(res.recommendedSolarKwp).toBe(0.59);
  });

  it("maps EN and /bn mirrored paths cleanly", () => {
    expect(localizeInternalPath("/", "bn")).toBe("/bn");
    expect(localizeInternalPath("/products", "bn")).toBe("/bn/products");
    expect(localizeInternalPath("/bn/products", "en")).toBe("/products");
    expect(localizeInternalPath("/bn", "en")).toBe("/");
  });
});
