import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Cpu, FileDown, MessageCircle, ShieldAlert, ShoppingCart } from "lucide-react";
import { apiClient } from "@/api/client";
import { useLocale } from "@/context/LocaleContext";
import { useCart } from "@/context/CartContext";
import { formatBDT, formatBdtPerKwh } from "@/lib/bdt";
import { buildProductWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { StatusBadge } from "@/components/domain/StatusBadge";
import { EmptyState, LoadingSkeletonGrid } from "@/components/layout/StateBlocks";

export function ProductDetailPage({ slug }: { slug: string }) {
  const { locale, t, localizePath } = useLocale();
  const { addItem } = useCart();
  const [activeTab, setActiveTab] = useState<"specs" | "compatibility" | "reviews">("specs");
  const [datasheetNote, setDatasheetNote] = useState<string | null>(null);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => apiClient.getProductBySlug(slug),
  });

  const { data: allCompatibility = [] } = useQuery({
    queryKey: ["compatibility"],
    queryFn: () => apiClient.getCompatibility(),
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews", product?.id],
    enabled: Boolean(product?.id),
    queryFn: () => apiClient.getPublishedReviewsForProduct(product!.id),
  });

  if (isLoading) {
    return (
      <div className="rr-container py-12">
        <LoadingSkeletonGrid count={2} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="rr-container py-16">
        <EmptyState
          title="Product not found"
          body="This SKU may be unpublished or unavailable in preview mode."
          ctaLabel={t.cart.browseProducts}
          ctaTo={localizePath("/products")}
        />
      </div>
    );
  }

  const name = locale === "bn" ? product.nameBn : product.nameEn;
  const summary = locale === "bn" ? product.summaryBn : product.summaryEn;
  const warranty = locale === "bn" ? product.warrantyBn : product.warrantyEn;
  const priceText = product.requestQuoteOnly
    ? t.catalog.requestLatestPrice
    : formatBDT(product.priceBdt, locale);
  const perKwh = product.requestQuoteOnly
    ? null
    : formatBdtPerKwh(product.priceBdt, product.energyKwh, locale);

  const waHref = buildWhatsAppUrl(
    buildProductWhatsAppMessage({
      locale,
      productName: name,
      sku: product.sku,
      priceText,
    }),
  );

  const matchingRules = allCompatibility.filter(
    (r) => r.batteryProductId === product.id || r.inverterProductId === product.id,
  );

  const canAddToCart =
    !product.requestQuoteOnly &&
    product.priceBdt !== null &&
    product.stockQty > 0 &&
    product.stockStatus !== "out_of_stock";

  return (
    <div className="bg-[#F2F3F0] py-10 pb-24 sm:py-14">
      <div className="rr-container">
        <Link
          to={localizePath("/products")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#08505E] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.cart.browseProducts}</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Gallery */}
          <div className="overflow-hidden rounded-[24px] border border-[#DFE3E0] bg-white p-4 lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#F2F3F0]">
              <img src={product.imageUrl} alt={name} className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Key Info */}
          <div className="rounded-[24px] border border-[#DFE3E0] bg-white p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <EyebrowChip label={product.brand} />
              <StatusBadge label={t.common.demoTag} tone="amber" />
              {product.bmsProtocol && (
                <StatusBadge label={`BMS: ${product.bmsProtocol}`} tone="teal" />
              )}
            </div>

            <p className="rr-mono mt-4 text-[#4B585A]">SKU: {product.sku}</p>
            <h1 className="mt-1 text-2xl font-semibold leading-tight text-[#0E1B1E] sm:text-3xl">
              {name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4B585A] sm:text-base">{summary}</p>

            <div className="mt-6 rounded-[16px] border border-[#DFE3E0] bg-[#F2F3F0] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="rr-num text-2xl font-bold text-[#0E1B1E] sm:text-3xl">{priceText}</p>
                {perKwh && <StatusBadge label={perKwh} tone="lime" />}
              </div>
              <p className="mt-1 text-xs text-[#4B585A]">
                {t.catalog.updatedLabel}: {product.priceUpdatedAt} · {warranty}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {canAddToCart ? (
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      productId: product.id,
                      slug: product.slug,
                      sku: product.sku,
                      nameEn: product.nameEn,
                      nameBn: product.nameBn,
                      priceBdt: product.priceBdt ?? 0,
                      energyKwh: product.energyKwh,
                      imageUrl: product.imageUrl,
                      stockQty: product.stockQty,
                    })
                  }
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[12px] bg-[#D6F53B] px-5 py-3 text-sm font-semibold text-[#0E1B1E] hover:bg-[#c5e628]"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span>{t.catalog.addToCart}</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex flex-1 cursor-not-allowed items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-5 py-3 text-sm font-medium text-[#4B585A] opacity-70"
                >
                  {product.requestQuoteOnly ? t.catalog.requestQuoteOnly : t.catalog.outOfStock}
                </button>
              )}

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-[12px] bg-[#08505E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B6F82]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.catalog.whatsappSku}</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DFE3E0] pt-4">
              <button
                type="button"
                onClick={() =>
                  setDatasheetNote(
                    product.datasheetUrl
                      ? product.datasheetUrl
                      : `${t.catalog.confirmOnEnquiry} — Mock datasheet preview pending owner PDF upload on R2.`,
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08505E] hover:underline"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>{t.catalog.downloadDatasheet}</span>
              </button>
              <Link
                to={localizePath("/solutions")}
                className="text-xs font-medium text-[#4B585A] underline"
              >
                Net Metering 2025 Note
              </Link>
            </div>
            {datasheetNote && (
              <p role="status" className="mt-2 text-xs text-[#4B585A]">
                {datasheetNote}
              </p>
            )}
          </div>
        </div>

        {/* Tabbed Specs / BMS Compatibility / Reviews */}
        <div className="mt-10 rounded-[24px] border border-[#DFE3E0] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap gap-2 border-b border-[#DFE3E0] pb-4" role="tablist">
            {(
              [
                { id: "specs", label: t.catalog.specsTab },
                { id: "compatibility", label: t.catalog.compatibilityTab },
                { id: "reviews", label: `${t.catalog.reviewsTab} (${reviews.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-[12px] px-4 py-2 text-sm font-semibold rr-transition-color ${
                  activeTab === tab.id
                    ? "bg-[#08505E] text-white"
                    : "bg-[#F2F3F0] text-[#0E1B1E] hover:bg-[#DFE3E0]/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "specs" && (
            <div className="mt-6">
              {!product.isVerifiedSpec && (
                <div className="mb-4 flex items-center gap-2 rounded-[12px] border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Sample [DEMO] specification table — exact cell batch & warranty terms:{" "}
                    {t.catalog.confirmOnEnquiry}.
                  </span>
                </div>
              )}
              <dl className="divide-y divide-[#DFE3E0]">
                {product.specs.map((row) => (
                  <div
                    key={row.labelEn}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-sm font-medium text-[#4B585A]">
                      {locale === "bn" ? row.labelBn : row.labelEn}
                    </dt>
                    <dd className="rr-num text-sm font-semibold text-[#0E1B1E] sm:col-span-2">
                      {row.value || t.catalog.confirmOnEnquiry}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {activeTab === "compatibility" && (
            <div className="mt-6 space-y-3">
              {matchingRules.length === 0 ? (
                <p className="text-sm text-[#4B585A]">
                  No specific rules listed for this SKU yet.{" "}
                  <Link
                    to={localizePath("/compatibility")}
                    className="font-semibold text-[#08505E] underline"
                  >
                    Open full Compatibility Matrix
                  </Link>
                </p>
              ) : (
                matchingRules.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-[16px] border border-[#DFE3E0] bg-[#F2F3F0] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1B1E]">
                        <Cpu className="h-4 w-4 text-[#08505E]" aria-hidden="true" />
                        {rule.batteryName} × {rule.inverterName}
                      </span>
                      <StatusBadge
                        label={`${rule.protocol} · ${rule.status}`}
                        tone={
                          rule.status === "verified"
                            ? "teal"
                            : rule.status === "incompatible"
                              ? "danger"
                              : "amber"
                        }
                      />
                    </div>
                    <p className="mt-2 text-xs text-[#4B585A]">
                      {locale === "bn" ? rule.cablePinoutNoteBn : rule.cablePinoutNoteEn}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="mt-6 space-y-4">
              {reviews.length === 0 ? (
                <p className="text-sm text-[#4B585A]">
                  No published reviews for this SKU yet. Only owner-approved reviews with buyer
                  consent appear here.
                </p>
              ) : (
                reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-[16px] border border-[#DFE3E0] bg-[#F2F3F0] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#0E1B1E]">{rev.authorName}</span>
                      <StatusBadge label={`${rev.rating}/5 · ${t.common.demoTag}`} tone="lime" />
                    </div>
                    <p className="mt-2 text-sm text-[#4B585A]">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Mobile Buy / WhatsApp Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[#DFE3E0] bg-white px-4 py-3 shadow-lg lg:hidden">
        <div>
          <p className="rr-mono text-[11px] text-[#4B585A]">{product.sku}</p>
          <p className="rr-num text-sm font-bold text-[#0E1B1E]">{priceText}</p>
        </div>
        <div className="flex gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[12px] bg-[#08505E] px-4 py-2 text-xs font-semibold text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
