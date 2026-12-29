import { useMemo, useState } from "react";
import { Calculator, Copy, MessageCircle, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { BRAND_INFO } from "@/lib/constants";
import {
  CALC_CONSTANTS,
  STARTER_APPLIANCES,
  calculateSolarEstimate,
  formatEstimateWhatsAppSummary,
  type ApplianceItem,
} from "@/lib/solarCalc";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { SplitCTA } from "@/components/domain/SplitCTA";

export function CalculatorPage() {
  const { locale } = useLocale();
  const [district, setDistrict] = useState<string>("Khulna");
  const [items, setItems] = useState<ApplianceItem[]>(() =>
    STARTER_APPLIANCES.map((item) => ({ ...item })),
  );
  const [copied, setCopied] = useState(false);

  const estimate = useMemo(() => calculateSolarEstimate(items), [items]);
  const summaryText = useMemo(
    () =>
      formatEstimateWhatsAppSummary({
        locale,
        district,
        estimate,
        activeItems: items,
      }),
    [locale, district, estimate, items],
  );
  const waHref = buildWhatsAppUrl(summaryText);

  const updateRow = (id: string, patch: Partial<ApplianceItem>) => {
    setItems((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const addCustomRow = () => {
    const newId = `custom-${Date.now()}`;
    setItems((prev) => [
      ...prev,
      {
        id: newId,
        nameEn: "Custom Appliance",
        nameBn: "কাস্টম লোড",
        watts: 100,
        qty: 1,
        hoursPerDay: 4,
        backupHours: 4,
      },
    ]);
  };

  const removeRow = (id: string) => {
    setItems((prev) => prev.filter((row) => row.id !== id));
  };

  const resetStarter = () => {
    setItems(STARTER_APPLIANCES.map((item) => ({ ...item })));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const districts = locale === "bn" ? BRAND_INFO.serviceDistrictsBn : BRAND_INFO.serviceDistricts;

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container">
        <div className="max-w-3xl">
          <EyebrowChip
            label={locale === "bn" ? "সোলার ও LiFePO4 এস্টিমেটর" : "Solar & LiFePO4 Sizing"}
            icon={<Calculator className="h-3 w-3" />}
          />
          <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
            {locale === "bn"
              ? "সোলার প্যানেল ও LiFePO4 লোড ক্যালকুলেটর"
              : "Solar & LiFePO4 Load Estimator"}
          </h1>
          <p className="mt-2 text-sm text-[#4B585A] sm:text-base">
            {locale === "bn"
              ? "আপনার বাসা বা অফিসের যন্ত্রপাতির ওয়াট, সংখ্যা ও ব্যাকআপ ঘণ্টা পরিবর্তন করে তাৎক্ষণিক ইনভার্টার, ব্যাটারি এবং সোলার প্যানেলের অনুমান দেখুন।"
              : "Adjust appliance wattages, quantities, daily runtime, and backup hours to estimate inverter kW, LiFePO4 kWh, and solar kWp."}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Editable Appliance Table */}
          <div className="rounded-[22px] border border-[#DFE3E0] bg-white p-5 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFE3E0] pb-4">
              <div className="flex items-center gap-3">
                <label htmlFor="calc-district" className="text-xs font-semibold text-[#0E1B1E]">
                  {locale === "bn" ? "জেলা:" : "District:"}
                </label>
                <select
                  id="calc-district"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-1.5 text-sm text-[#0E1B1E]"
                >
                  {BRAND_INFO.serviceDistricts.map((d, idx) => (
                    <option key={d} value={d}>
                      {districts[idx] ?? d}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetStarter}
                  className="inline-flex items-center gap-1 rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-1.5 text-xs font-semibold text-[#0E1B1E] hover:bg-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === "bn" ? "রিসেট" : "Reset"}</span>
                </button>
                <button
                  type="button"
                  onClick={addCustomRow}
                  className="inline-flex items-center gap-1 rounded-[10px] bg-[#08505E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B6F82]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === "bn" ? "নতুন যন্ত্র যোগ" : "Add Appliance"}</span>
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {items.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-2 items-end gap-2.5 rounded-[16px] border border-[#DFE3E0] bg-[#F2F3F0] p-3.5 sm:grid-cols-12"
                >
                  <div className="col-span-2 sm:col-span-4">
                    <label className="block text-[11px] font-medium text-[#4B585A]">
                      {locale === "bn" ? "যন্ত্রের নাম" : "Appliance"}
                    </label>
                    <input
                      type="text"
                      value={locale === "bn" ? row.nameBn : row.nameEn}
                      onChange={(e) =>
                        updateRow(
                          row.id,
                          locale === "bn" ? { nameBn: e.target.value } : { nameEn: e.target.value },
                        )
                      }
                      className="mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-white px-2.5 py-1.5 text-sm text-[#0E1B1E]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-[#4B585A]">Watts</label>
                    <input
                      type="number"
                      min={0}
                      max={10000}
                      value={row.watts}
                      onChange={(e) => updateRow(row.id, { watts: Number(e.target.value) || 0 })}
                      className="rr-num mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-white px-2.5 py-1.5 text-sm text-[#0E1B1E]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-[#4B585A]">
                      {locale === "bn" ? "সংখ্যা" : "Qty"}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={row.qty}
                      onChange={(e) =>
                        updateRow(row.id, { qty: Math.min(100, Number(e.target.value) || 0) })
                      }
                      className="rr-num mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-white px-2.5 py-1.5 text-sm text-[#0E1B1E]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-[#4B585A]">
                      {locale === "bn" ? "দিনে ঘণ্টা" : "Hrs/day"}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={24}
                      step={0.5}
                      value={row.hoursPerDay}
                      onChange={(e) =>
                        updateRow(row.id, {
                          hoursPerDay: Math.min(24, Number(e.target.value) || 0),
                        })
                      }
                      className="rr-num mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-white px-2.5 py-1.5 text-sm text-[#0E1B1E]"
                    />
                  </div>
                  <div className="flex items-end gap-1.5 sm:col-span-2">
                    <div className="flex-1">
                      <label className="block text-[11px] font-medium text-[#4B585A]">
                        {locale === "bn" ? "ব্যাকআপ" : "Backup h"}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={24}
                        step={0.5}
                        value={row.backupHours}
                        onChange={(e) =>
                          updateRow(row.id, {
                            backupHours: Math.min(24, Number(e.target.value) || 0),
                          })
                        }
                        className="rr-num mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-white px-2 py-1.5 text-sm text-[#0E1B1E]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
                      aria-label={`Remove ${row.nameEn}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-[#C2412D] hover:bg-white"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Estimate Output Panel */}
          <aside
            aria-live="polite"
            className="rounded-[24px] bg-[#08505E] p-6 text-white lg:sticky lg:top-24 lg:col-span-4"
          >
            <p className="rr-mono text-[#D6F53B]">
              {locale === "bn" ? "তাৎক্ষণিক সাইজিং অনুমান" : "LIVE SIZING ESTIMATE"}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-[16px] border border-white/20 bg-white/10 p-3.5">
                <p className="text-xs text-white/75">
                  {locale === "bn" ? "দৈনিক শক্তি" : "Daily Energy"}
                </p>
                <p className="rr-num mt-1 text-xl font-bold text-white">{estimate.dailyKwh} kWh</p>
                <p className="rr-mono text-white/70">{estimate.dailyWh} Wh</p>
              </div>
              <div className="rounded-[16px] border border-white/20 bg-white/10 p-3.5">
                <p className="text-xs text-white/75">
                  {locale === "bn" ? "পিক চলমান লোড" : "Peak Running"}
                </p>
                <p className="rr-num mt-1 text-xl font-bold text-white">{estimate.peakWatts} W</p>
              </div>
            </div>

            <div className="mt-4 space-y-3 rounded-[18px] border border-white/20 bg-white/10 p-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <span className="text-xs text-white/80">
                  {locale === "bn" ? "প্রস্তাবিত ইনভার্টার" : "Suggested Inverter"}
                </span>
                <span className="rr-num text-lg font-bold text-[#D6F53B]">
                  {estimate.recommendedInverterKw} kW
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <span className="text-xs text-white/80">
                  {locale === "bn" ? "প্রস্তাবিত LiFePO4" : "LiFePO4 Battery"}
                </span>
                <span className="rr-num text-lg font-bold text-[#D6F53B]">
                  {estimate.recommendedBatteryKwh} kWh
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/80">
                  {locale === "bn" ? "আনুমানিক সোলার অ্যারে" : "Approx. Solar Array"}
                </span>
                <span className="rr-num text-lg font-bold text-[#D6F53B]">
                  {estimate.recommendedSolarKwp} kWp
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/80">
              {locale === "bn"
                ? `খুলনা অনুমান: LiFePO4 (${CALC_CONSTANTS.lifepo4Dod * 100}% DoD × ${CALC_CONSTANTS.inverterEfficiency * 100}% দক্ষতা), ${CALC_CONSTANTS.khulnaPeakSunHours} PSH ও ${CALC_CONSTANTS.arrayDerateFactor} ডিরেট ফ্যাক্টর। সাইট পরিদর্শনে চূড়ান্ত সাইজিং নিশ্চিত করুন।`
                : `Khulna estimate using ${CALC_CONSTANTS.lifepo4Dod * 100}% DoD × ${CALC_CONSTANTS.inverterEfficiency * 100}% inverter efficiency, ${CALC_CONSTANTS.khulnaPeakSunHours} PSH, and ${CALC_CONSTANTS.arrayDerateFactor} derate factor. Indicative estimate only pending on-site inspection.`}
            </p>

            <div className="mt-6 space-y-2.5">
              <SplitCTA
                label={locale === "bn" ? "হোয়াটসঅ্যাপে কোটেশন নিন" : "Send Estimate on WhatsApp"}
                href={waHref}
                external
                variant="lime"
                icon={<MessageCircle className="h-4 w-4" />}
                className="w-full"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {copied
                    ? locale === "bn"
                      ? "সারসংক্ষেপ কপি হয়েছে!"
                      : "Summary copied!"
                    : locale === "bn"
                      ? "হিসাব কপি করুন"
                      : "Copy Estimate Summary"}
                </span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
