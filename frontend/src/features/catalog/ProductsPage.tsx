import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle, GitCompareArrows, Search, SlidersHorizontal } from "lucide-react";
import { apiClient, ApiClientError } from "@/api/client";
import { useLocale } from "@/context/LocaleContext";
import { useCompare } from "@/context/CompareContext";
import { ProductCard } from "@/components/domain/ProductCard";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { EmptyState, ErrorBanner, LoadingSkeletonGrid } from "@/components/layout/StateBlocks";
import { SplitCTA } from "@/components/domain/SplitCTA";

export function ProductsPage() {
  const { locale, t, localizePath } = useLocale();
  const { compareIds, limitWarning, clearCompare } = useCompare();

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [brand, setBrand] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<"newest" | "price_asc" | "price_desc" | "bdt_per_kwh">("newest");
  const [simulateError, setSimulateError] = useState(false);

  const {
    data: products = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["products", q, category, brand, inStockOnly, sort, simulateError],
    queryFn: () =>
      apiClient.getProducts({
        q,
        category,
        brand,
        inStockOnly,
        sort,
        simulateError,
      }),
    retry: false,
  });

  const resetFilters = () => {
    setQ("");
    setCategory("all");
    setBrand("all");
    setInStockOnly(false);
    setSort("newest");
    setSimulateError(false);
  };

  const apiErr = error instanceof ApiClientError ? error : null;

  return (
    <div className="rr-section-py bg-[#F2F3F0] !py-10 sm:!py-14">
      <div className="rr-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <EyebrowChip label={`${t.common.demoTag} Catalog`} />
            <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
              {t.catalog.title}
            </h1>
            <p className="mt-2 text-sm text-[#4B585A] sm:text-base">{t.catalog.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setSimulateError((prev) => !prev)}
            className="inline-flex items-center gap-1.5 self-start rounded-[12px] border border-[#DFE3E0] bg-white px-3 py-2 text-xs font-medium text-[#4B585A] hover:border-[#C2412D] hover:text-[#C2412D]"
          >
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{simulateError ? "Restore Catalog" : "Simulate Error State"}</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 rounded-[22px] border border-[#DFE3E0] bg-white p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4B585A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label={t.common.search}
                placeholder={t.catalog.searchPlaceholder}
                className="w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] py-2.5 pr-3.5 pl-10 text-sm text-[#0E1B1E]"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label={t.catalog.filterCategory}
                className="w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2.5 text-sm text-[#0E1B1E]"
              >
                <option value="all">{t.catalog.allCategories}</option>
                <option value="battery">
                  {locale === "bn" ? "LiFePO4 ব্যাটারি" : "LiFePO4 Batteries"}
                </option>
                <option value="inverter">{locale === "bn" ? "ইনভার্টার" : "Inverters"}</option>
                <option value="panel">{locale === "bn" ? "সোলার প্যানেল" : "Solar Panels"}</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                aria-label={t.catalog.filterBrand}
                className="w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2.5 text-sm text-[#0E1B1E]"
              >
                <option value="all">{t.catalog.allBrands}</option>
                <option value="LVTopSun">LVTopSun</option>
                <option value="Deye">Deye</option>
                <option value="Solis">Solis</option>
                <option value="Growatt">Growatt</option>
                <option value="Jinko Solar">Jinko Solar</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                aria-label={t.catalog.sortLabel}
                className="w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2.5 text-sm text-[#0E1B1E]"
              >
                <option value="newest">{locale === "bn" ? "সর্বশেষ" : "Newest"}</option>
                <option value="price_asc">
                  {locale === "bn" ? "কম থেকে বেশি দাম" : "Price: Low → High"}
                </option>
                <option value="price_desc">
                  {locale === "bn" ? "বেশি থেকে কম দাম" : "Price: High → Low"}
                </option>
                <option value="bdt_per_kwh">
                  {locale === "bn" ? "সেরা ৳/kWh" : "Lowest ৳/kWh"}
                </option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-2 md:col-span-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#0E1B1E]">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-[#DFE3E0] accent-[#08505E]"
                />
                <span>{t.catalog.filterInStock}</span>
              </label>
              <button
                type="button"
                onClick={resetFilters}
                title={t.catalog.clearFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#08505E] hover:underline"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {limitWarning && (
            <p role="status" className="mt-3 text-xs font-medium text-[#C2412D]">
              {limitWarning}
            </p>
          )}
        </div>

        {/* Results */}
        <div className="mt-8">
          {error ? (
            <ErrorBanner
              message={apiErr?.envelope.error.message ?? "Failed to load catalog."}
              requestId={apiErr?.envelope.error.request_id}
              onRetry={() => {
                setSimulateError(false);
                void refetch();
              }}
            />
          ) : isLoading ? (
            <LoadingSkeletonGrid count={6} />
          ) : products.length === 0 ? (
            <EmptyState
              title={t.catalog.emptyTitle}
              body={t.catalog.emptyBody}
              ctaLabel={t.catalog.clearFilters}
              onReset={resetFilters}
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Floating Compare Tray */}
        {compareIds.length > 0 && (
          <div className="sticky bottom-4 z-30 mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#08505E]/25 bg-[#08505E] px-5 py-3.5 text-white shadow-xl">
            <div className="flex items-center gap-2.5 text-sm font-medium">
              <GitCompareArrows className="h-4 w-4 text-[#D6F53B]" aria-hidden="true" />
              <span>
                {t.catalog.compareTrayLabel}:{" "}
                <strong className="rr-num text-[#D6F53B]">{compareIds.length} / 4</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-medium text-white/80 hover:text-white"
              >
                {t.catalog.clearFilters}
              </button>
              <Link to={localizePath("/compare")}>
                <SplitCTA label={t.catalog.compareNow} variant="lime" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
