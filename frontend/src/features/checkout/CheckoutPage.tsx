import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, CreditCard, ShieldAlert } from "lucide-react";
import { apiClient, ApiClientError } from "@/api/client";
import type { MockOrderRecord } from "@/api/mocks/orders.mock";
import { useLocale } from "@/context/LocaleContext";
import { useCart } from "@/context/CartContext";
import { BRAND_INFO } from "@/lib/constants";
import { formatBDT } from "@/lib/bdt";
import { checkoutSchema, type CheckoutFormValues } from "@/lib/validators";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { SplitCTA } from "@/components/domain/SplitCTA";
import { EmptyState, ErrorBanner } from "@/components/layout/StateBlocks";

export function CheckoutPage() {
  const { locale, t, localizePath } = useLocale();
  const { items, subtotalBdt, clearCart } = useCart();
  const [idempotencyKey] = useState(
    () => `idem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
  );
  const [submitError, setSubmitError] = useState<{ message: string; requestId?: string } | null>(
    null,
  );
  const [placedOrder, setPlacedOrder] = useState<MockOrderRecord | null>(null);

  const { data: zones = [] } = useQuery({
    queryKey: ["delivery-zones"],
    queryFn: () => apiClient.getDeliveryZones(),
  });

  const {
    register,
    watch,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    defaultValues: {
      fullName: "",
      phone: "",
      district: "Khulna",
      addressLine: "",
      paymentMethod: "cod",
      senderNumber: "",
      trxId: "",
      notes: "",
    },
  });

  const selectedDistrict = watch("district");
  const paymentMethod = watch("paymentMethod");

  const activeZone = useMemo(
    () => zones.find((z) => z.districtEn === selectedDistrict),
    [zones, selectedDistrict],
  );
  const deliveryFee = activeZone?.feeBdt ?? 0;
  const totalBdt = subtotalBdt + deliveryFee;

  const onSubmit = async (raw: CheckoutFormValues) => {
    setSubmitError(null);
    const parsed = checkoutSchema.safeParse(raw);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof CheckoutFormValues | undefined;
        if (field) setError(field, { message: issue.message });
      }
      return;
    }

    try {
      const order = await apiClient.placeOrder({
        customerName: parsed.data.fullName,
        phone: parsed.data.phone,
        district: parsed.data.district,
        addressLine: parsed.data.addressLine,
        paymentMethod: parsed.data.paymentMethod,
        senderNumber: parsed.data.senderNumber,
        trxId: parsed.data.trxId,
        idempotencyKey,
        items: items.map((i) => ({
          productId: i.productId,
          sku: i.sku,
          nameEn: i.nameEn,
          nameBn: i.nameBn,
          qty: i.qty,
          unitPriceBdt: i.priceBdt,
        })),
      });
      setPlacedOrder(order);
      clearCart();
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError({
          message: err.envelope.error.message,
          requestId: err.envelope.error.request_id,
        });
      } else {
        setSubmitError({ message: "Unable to place mock order." });
      }
    }
  };

  if (placedOrder) {
    return (
      <div className="bg-[#F2F3F0] py-12">
        <div className="rr-container max-w-2xl rounded-[24px] border border-[#DFE3E0] bg-white p-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#D6F53B] text-[#0E1B1E]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold text-[#0E1B1E]">
            {locale === "bn" ? "অর্ডার তৈরি হয়েছে [DEMO]" : "Mock Order Created [DEMO]"}
          </h1>
          <p className="mt-2 text-sm text-[#4B585A]">
            Order No: <strong className="rr-mono text-[#08505E]">{placedOrder.orderNo}</strong> ·
            Status: <strong>{placedOrder.status}</strong>
          </p>
          <p className="rr-mono mt-1 text-xs text-[#4B585A]">Idempotency-Key: {idempotencyKey}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <SplitCTA label={t.nav.trackOrder} to={localizePath("/track-order")} variant="teal" />
            <Link
              to="/account"
              className="inline-flex items-center rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-4 py-2.5 text-sm font-semibold text-[#0E1B1E]"
            >
              {t.nav.account}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rr-container py-16">
        <EmptyState
          title={t.cart.emptyTitle}
          body={t.cart.emptyBody}
          ctaLabel={t.cart.browseProducts}
          ctaTo={localizePath("/products")}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container">
        <EyebrowChip
          label="COD / Manual MFS TrxID [DEMO]"
          icon={<CreditCard className="h-3 w-3" />}
        />
        <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E]">
          {locale === "bn" ? "চেকআউট (ডেমো প্রিভিউ)" : "Checkout (Mock Preview)"}
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-5 rounded-[24px] border border-[#DFE3E0] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            {submitError && (
              <ErrorBanner message={submitError.message} requestId={submitError.requestId} />
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#0E1B1E]">
                  {locale === "bn" ? "পূর্ণ নাম" : "Recipient Full Name"} *
                </label>
                <input
                  type="text"
                  {...register("fullName")}
                  className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#C2412D]">{errors.fullName.message}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0E1B1E]">
                  {locale === "bn" ? "মোবাইল নম্বর" : "Mobile Number"} *
                </label>
                <input
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  {...register("phone")}
                  className="rr-num mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#C2412D]">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#0E1B1E]">
                  {locale === "bn" ? "ডেলিভারি জেলা" : "Delivery District"} *
                </label>
                <select
                  {...register("district")}
                  className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
                >
                  {zones.map((z) => (
                    <option key={z.id} value={z.districtEn}>
                      {locale === "bn" ? z.districtBn : z.districtEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0E1B1E]">
                  {locale === "bn" ? "ঠিকানা" : "Street / Area Address"} *
                </label>
                <input
                  type="text"
                  {...register("addressLine")}
                  className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
                />
                {errors.addressLine && (
                  <p className="mt-1 text-xs text-[#C2412D]">{errors.addressLine.message}</p>
                )}
              </div>
            </div>

            {/* Payment Method (D-01: COD + manual bKash/Nagad Send Money TrxID) */}
            <div className="space-y-3 border-t border-[#DFE3E0] pt-5">
              <p className="text-sm font-semibold text-[#0E1B1E]">
                {locale === "bn" ? "পেমেন্ট পদ্ধতি (D-01)" : "Payment Method (D-01)"}
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {(
                  [
                    { id: "cod", label: "Cash on Delivery (COD)" },
                    { id: "manual_bkash", label: "bKash Send Money (TrxID)" },
                    { id: "manual_nagad", label: "Nagad Send Money (TrxID)" },
                  ] as const
                ).map((m) => (
                  <label
                    key={m.id}
                    className={`flex cursor-pointer items-center gap-2 rounded-[12px] border p-3 text-xs font-semibold ${
                      paymentMethod === m.id
                        ? "border-[#08505E] bg-[#08505E]/8 text-[#08505E]"
                        : "border-[#DFE3E0] bg-[#F2F3F0] text-[#0E1B1E]"
                    }`}
                  >
                    <input
                      type="radio"
                      value={m.id}
                      {...register("paymentMethod")}
                      className="accent-[#08505E]"
                    />
                    <span>{m.label}</span>
                  </label>
                ))}
              </div>

              {(paymentMethod === "manual_bkash" || paymentMethod === "manual_nagad") && (
                <div className="space-y-3 rounded-[16px] border border-amber-300 bg-amber-50 p-4">
                  <div className="flex items-start gap-2 text-xs text-amber-900">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">
                        {locale === "bn" ? BRAND_INFO.demoMfsNoticeBn : BRAND_INFO.demoMfsNoticeEn}
                      </p>
                      <p className="mt-1">
                        Send Money Total:{" "}
                        <strong className="rr-num">{formatBDT(totalBdt, locale)}</strong>. Orders
                        stay <em>pending_verification</em> until Admin confirms your TrxID.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#0E1B1E]">
                        Sender Mobile *
                      </label>
                      <input
                        type="tel"
                        placeholder="01XXXXXXXXX"
                        {...register("senderNumber")}
                        className="rr-num mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-white px-3 py-2 text-sm"
                      />
                      {errors.senderNumber && (
                        <p className="mt-1 text-xs text-[#C2412D]">{errors.senderNumber.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0E1B1E]">
                        Transaction ID (TrxID) *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. AB12CD34EF"
                        {...register("trxId")}
                        className="rr-mono mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-white px-3 py-2 uppercase"
                      />
                      {errors.trxId && (
                        <p className="mt-1 text-xs text-[#C2412D]">{errors.trxId.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <SplitCTA
              type="submit"
              loading={isSubmitting}
              label={locale === "bn" ? "অর্ডার নিশ্চিত করুন [DEMO]" : "Submit Mock Order"}
              variant="lime"
              className="w-full"
            />
            <p className="rr-mono text-[11px] text-[#4B585A]">
              Idempotency-Key placeholder: {idempotencyKey}
            </p>
          </form>

          {/* Order Summary */}
          <aside className="h-fit rounded-[24px] border border-[#DFE3E0] bg-white p-6 lg:col-span-5">
            <h2 className="text-lg font-semibold text-[#0E1B1E]">Order Summary</h2>
            <ul className="mt-4 divide-y divide-[#DFE3E0]">
              {items.map((item) => (
                <li key={item.productId} className="flex justify-between gap-3 py-3 text-sm">
                  <div>
                    <p className="font-medium text-[#0E1B1E]">
                      {locale === "bn" ? item.nameBn : item.nameEn}
                    </p>
                    <p className="rr-num text-xs text-[#4B585A]">
                      {item.qty} × {formatBDT(item.priceBdt, locale)}
                    </p>
                  </div>
                  <p className="rr-num font-semibold text-[#0E1B1E]">
                    {formatBDT(item.priceBdt * item.qty, locale)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-[#DFE3E0] pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#4B585A]">{t.cart.subtotal}</span>
                <span className="rr-num font-semibold">{formatBDT(subtotalBdt, locale)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#4B585A]">Delivery ({selectedDistrict})</span>
                <span className="rr-num font-semibold">
                  {activeZone?.isQuoteOnly ? "Confirm on enquiry" : formatBDT(deliveryFee, locale)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#DFE3E0] pt-2 text-base font-bold text-[#0E1B1E]">
                <span>Total (Mock)</span>
                <span className="rr-num">{formatBDT(totalBdt, locale)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
