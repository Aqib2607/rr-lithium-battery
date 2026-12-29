import { Link } from "@tanstack/react-router";
import { Check, GitCompareArrows, MessageCircle, ShoppingCart } from "lucide-react";
import type { ProductRecord } from "@/api/mocks/catalog.mock";
import { useLocale } from "@/context/LocaleContext";
import { useCart } from "@/context/CartContext";
import { useCompare } from "@/context/CompareContext";
import { formatBDT, formatBdtPerKwh } from "@/lib/bdt";
import { buildProductWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { StatusBadge } from "@/components/domain/StatusBadge";

export function ProductCard({ product }: { product: ProductRecord }) {
  const { locale, t, localizePath } = useLocale();
  const { addItem } = useCart();
  const { isSelected, toggleCompare } = useCompare();

  const name = locale === "bn" ? product.nameBn : product.nameEn;
  const summary = locale === "bn" ? product.summaryBn : product.summaryEn;
  const priceText = product.requestQuoteOnly
    ? t.catalog.requestLatestPrice
    : formatBDT(product.priceBdt, locale);
  const perKwh = product.requestQuoteOnly
    ? null
    : formatBdtPerKwh(product.priceBdt, product.energyKwh, locale);

  const selectedForCompare = isSelected(product.id);
  const waHref = buildWhatsAppUrl(
    buildProductWhatsAppMessage({
      locale,
      productName: name,
      sku: product.sku,
      priceText,
    }),
  );

  const stockBadge =
    product.stockStatus === "in_stock"
      ? { label: t.catalog.inStock, tone: "teal" as const }
      : product.stockStatus === "low_stock"
        ? { label: t.catalog.lowStock, tone: "amber" as const }
        : { label: t.catalog.outOfStock, tone: "danger" as const };

  const canAddToCart =
    !product.requestQuoteOnly &&
    product.priceBdt !== null &&
    product.stockQty > 0 &&
    product.stockStatus !== "out_of_stock";

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#DFE3E0] bg-white p-4 rr-transition-color hover:border-[#0B6F82]">
      <div>
        <Link
          to={localizePath(`/products/${product.slug}`)}
          className="group block overflow-hidden rounded-[14px] bg-[#F2F3F0]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <img
              src={product.imageUrl}
              alt={name}
              loading="lazy"
              className="h-full w-full object-cover rr-transition-transform group-hover:scale-105"
            />
            <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
              <StatusBadge label={product.brand} tone="lime" />
              <StatusBadge label={stockBadge.label} tone={stockBadge.tone} />
            </div>
          </div>
        </Link>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="rr-mono text-[#4B585A]">{product.sku}</span>
          {perKwh && (
            <span className="rr-num rounded-full border border-[#08505E]/20 bg-[#08505E]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#08505E]">
              {perKwh}
            </span>
          )}
        </div>

        <Link
          to={localizePath(`/products/${product.slug}`)}
          className="mt-2 block text-lg font-semibold leading-snug text-[#0E1B1E] hover:text-[#08505E]"
        >
          {name}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-sm text-[#4B585A]">{summary}</p>
      </div>

      <div className="mt-5 border-t border-[#DFE3E0] pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <p
              className={`rr-num font-bold ${
                product.requestQuoteOnly ? "text-sm text-[#08505E]" : "text-xl text-[#0E1B1E]"
              }`}
            >
              {priceText}
            </p>
            <p className="mt-0.5 text-[11px] text-[#4B585A]">
              {t.catalog.updatedLabel}: {product.priceUpdatedAt}
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-pressed={selectedForCompare}
            className={`inline-flex items-center gap-1 rounded-[10px] border px-2.5 py-1.5 text-xs font-medium rr-transition-color ${
              selectedForCompare
                ? "border-[#08505E] bg-[#08505E] text-white"
                : "border-[#DFE3E0] bg-[#F2F3F0] text-[#0E1B1E] hover:bg-white"
            }`}
          >
            {selectedForCompare ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{selectedForCompare ? t.catalog.compareAdded : t.catalog.compareAdd}</span>
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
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
              className="inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-[#D6F53B] px-3 py-2.5 text-xs font-semibold text-[#0E1B1E] rr-transition-color hover:bg-[#c5e628]"
            >
              <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.catalog.addToCart}</span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2.5 text-xs font-medium text-[#4B585A] opacity-65"
            >
              {product.requestQuoteOnly ? t.catalog.requestQuoteOnly : t.catalog.outOfStock}
            </button>
          )}

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-[#08505E] px-3 py-2.5 text-xs font-semibold text-white rr-transition-color hover:bg-[#0B6F82]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.catalog.whatsappSku}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
