import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { formatBDT } from "@/lib/bdt";
import { SplitCTA } from "@/components/domain/SplitCTA";

export function CartDrawer() {
  const {
    items,
    subtotalBdt,
    isDrawerOpen,
    announcement,
    closeDrawer,
    updateQty,
    removeItem,
    clearCart,
  } = useCart();
  const { locale, t, localizePath } = useLocale();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  return (
    <>
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={t.cart.title}
        >
          <div className="flex h-full w-full max-w-md flex-col bg-[#F2F3F0] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DFE3E0] bg-white px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#08505E]" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-[#0E1B1E]">{t.cart.title}</h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={t.common.close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] text-[#0E1B1E] hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="rounded-[22px] border border-[#DFE3E0] bg-white p-8 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#5E6B6D]" aria-hidden="true" />
                  <p className="mt-4 text-base font-semibold text-[#0E1B1E]">{t.cart.emptyTitle}</p>
                  <p className="mt-1.5 text-sm text-[#4B585A]">{t.cart.emptyBody}</p>
                  <div className="mt-5 flex justify-center">
                    <Link
                      to={localizePath("/products")}
                      onClick={closeDrawer}
                      className="inline-flex items-center rounded-[12px] bg-[#08505E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B6F82]"
                    >
                      {t.cart.browseProducts}
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.productId}
                      className="flex gap-3 rounded-[16px] border border-[#DFE3E0] bg-white p-3.5"
                    >
                      <img
                        src={item.imageUrl}
                        alt={locale === "bn" ? item.nameBn : item.nameEn}
                        className="h-20 w-20 shrink-0 rounded-[12px] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="rr-mono text-[#4B585A]">{item.sku}</p>
                        <p className="mt-0.5 truncate text-sm font-semibold text-[#0E1B1E]">
                          {locale === "bn" ? item.nameBn : item.nameEn}
                        </p>
                        <p className="rr-num mt-1 text-sm font-semibold text-[#08505E]">
                          {formatBDT(item.priceBdt, locale)}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0]">
                            <button
                              type="button"
                              onClick={() => updateQty(item.productId, item.qty - 1)}
                              aria-label={`Decrease quantity for ${item.nameEn}`}
                              className="inline-flex h-7 w-7 items-center justify-center text-[#0E1B1E] hover:bg-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="rr-num px-2.5 text-xs font-semibold text-[#0E1B1E]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.productId, item.qty + 1)}
                              aria-label={`Increase quantity for ${item.nameEn}`}
                              className="inline-flex h-7 w-7 items-center justify-center text-[#0E1B1E] hover:bg-white"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            aria-label={`${t.cart.remove} ${item.nameEn}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#C2412D] hover:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.cart.remove}
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#DFE3E0] bg-white p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#4B585A]">{t.cart.subtotal}</span>
                  <span className="rr-num text-lg font-bold text-[#0E1B1E]">
                    {formatBDT(subtotalBdt, locale)}
                  </span>
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <Link to={localizePath("/checkout")} onClick={closeDrawer} className="w-full">
                    <SplitCTA label={t.cart.checkoutCta} variant="lime" className="w-full" />
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-medium text-[#4B585A] hover:text-[#C2412D]"
                  >
                    {t.cart.clear}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
