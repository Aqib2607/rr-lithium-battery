import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { GitCompareArrows, Trash2 } from "lucide-react";
import { apiClient } from "@/api/client";
import { useLocale } from "@/context/LocaleContext";
import { useCompare } from "@/context/CompareContext";
import { formatBDT, formatBdtPerKwh } from "@/lib/bdt";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { EmptyState } from "@/components/layout/StateBlocks";

export function ComparePage() {
  const { locale, t, localizePath } = useLocale();
  const { compareIds, removeCompare, clearCompare } = useCompare();

  const { data: allProducts = [] } = useQuery({
    queryKey: ["products", "compare-all"],
    queryFn: () => apiClient.getProducts(),
  });

  const selectedProducts =
    compareIds.length > 0
      ? allProducts.filter((p) => compareIds.includes(p.id))
      : allProducts.slice(0, 3);

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <EyebrowChip
              label={`${t.common.demoTag} Side-by-Side`}
              icon={<GitCompareArrows className="h-3 w-3" />}
            />
            <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
              {locale === "bn" ? "স্পেসিফিকেশন ও ৳/kWh তুলনা" : "Spec & ৳/kWh Comparison"}
            </h1>
            <p className="mt-2 text-sm text-[#4B585A]">
              {compareIds.length === 0
                ? locale === "bn"
                  ? "ডিফল্ট হিসেবে ৩টি নমুনা SKU দেখানো হচ্ছে — ক্যাটালগ থেকে সর্বোচ্চ ৪টি পণ্য বাছাই করতে পারবেন।"
                  : "Showing 3 sample SKUs by default — select up to 4 SKUs from the catalog."
                : `${compareIds.length} / 4 SKUs selected.`}
            </p>
          </div>
          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="rounded-[12px] border border-[#DFE3E0] bg-white px-4 py-2 text-xs font-semibold text-[#C2412D]"
            >
              {t.catalog.clearFilters}
            </button>
          )}
        </div>

        {selectedProducts.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No SKUs selected for comparison"
              body="Select up to 4 products from the catalog to compare price, ৳/kWh, voltage, and BMS support."
              ctaLabel={t.cart.browseProducts}
              ctaTo={localizePath("/products")}
            />
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-[22px] border border-[#DFE3E0] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#DFE3E0] bg-[#F2F3F0]">
                  <th className="sticky left-0 z-10 w-48 bg-[#F2F3F0] p-4 font-semibold text-[#0E1B1E]">
                    {locale === "bn" ? "বৈশিষ্ট্য" : "Specification"}
                  </th>
                  {selectedProducts.map((p) => (
                    <th key={p.id} className="min-w-[210px] p-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={localizePath(`/products/${p.slug}`)}
                          className="font-semibold text-[#08505E] hover:underline"
                        >
                          {locale === "bn" ? p.nameBn : p.nameEn}
                        </Link>
                        {compareIds.includes(p.id) && (
                          <button
                            type="button"
                            onClick={() => removeCompare(p.id)}
                            aria-label={`Remove ${p.nameEn}`}
                            className="text-[#C2412D] hover:opacity-80"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                      <span className="rr-mono mt-1 block text-[#4B585A]">{p.sku}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE3E0]">
                <tr>
                  <th className="sticky left-0 bg-white p-4 font-medium text-[#4B585A]">
                    {locale === "bn" ? "মূল্য (BDT)" : "Price (BDT)"}
                  </th>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="rr-num p-4 font-bold text-[#0E1B1E]">
                      {p.requestQuoteOnly
                        ? t.catalog.requestLatestPrice
                        : formatBDT(p.priceBdt, locale)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="sticky left-0 bg-white p-4 font-medium text-[#4B585A]">৳ / kWh</th>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="rr-num p-4 font-semibold text-[#08505E]">
                      {p.requestQuoteOnly
                        ? "—"
                        : (formatBdtPerKwh(p.priceBdt, p.energyKwh, locale) ?? "—")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="sticky left-0 bg-white p-4 font-medium text-[#4B585A]">Brand</th>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="p-4">
                      {p.brand}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="sticky left-0 bg-white p-4 font-medium text-[#4B585A]">Voltage</th>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="rr-num p-4">
                      {p.voltageNominal ?? t.catalog.confirmOnEnquiry}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="sticky left-0 bg-white p-4 font-medium text-[#4B585A]">
                    Energy / Power
                  </th>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="rr-num p-4">
                      {p.energyKwh
                        ? `${p.energyKwh} kWh`
                        : p.powerKw
                          ? `${p.powerKw} kW`
                          : t.catalog.confirmOnEnquiry}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="sticky left-0 bg-white p-4 font-medium text-[#4B585A]">
                    BMS Protocol
                  </th>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="p-4">
                      {p.bmsProtocol ?? "—"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="sticky left-0 bg-white p-4 font-medium text-[#4B585A]">
                    Warranty
                  </th>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-xs text-[#4B585A]">
                      {locale === "bn" ? p.warrantyBn : p.warrantyEn}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
