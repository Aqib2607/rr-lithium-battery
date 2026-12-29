import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, ExternalLink, MessageCircle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { BRAND_INFO } from "@/lib/constants";
import { quoteLeadSchema, type QuoteLeadFormValues } from "@/lib/validators";
import { buildQuoteBuilderWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { apiClient } from "@/api/client";
import { SplitCTA } from "@/components/domain/SplitCTA";

export function WhatsAppQuoteCard() {
  const { locale, t } = useLocale();
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuoteLeadFormValues>({
    defaultValues: {
      name: "",
      phone: "",
      district: "Khulna",
      buyerType: "residential",
      serviceInterest: "hybrid_solar",
      monthlyBillBdt: "",
      message: "",
      hp_company: "",
      consentPdpa: false,
    },
  });

  const onSubmit = async (rawValues: QuoteLeadFormValues) => {
    setStatusMessage(null);
    const parsed = quoteLeadSchema.safeParse(rawValues);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof QuoteLeadFormValues | undefined;
        if (field) {
          setError(field, { message: issue.message });
        }
      }
      return;
    }

    const values = parsed.data;
    // Honeypot triggered: silently ignore without revealing validation details
    if (values.hp_company && values.hp_company.length > 0) {
      return;
    }

    const serviceLabel = t.quoteForm.services[values.serviceInterest];
    const buyerLabel = t.quoteForm.buyerTypes[values.buyerType];

    const messageText = buildQuoteBuilderWhatsAppMessage({
      locale,
      name: values.name,
      phone: values.phone,
      district: values.district,
      buyerType: buyerLabel,
      serviceInterest: serviceLabel,
      monthlyBillBdt: values.monthlyBillBdt,
      message: values.message,
    });

    const url = buildWhatsAppUrl(messageText);

    try {
      await apiClient.submitQuoteLead({
        name: values.name,
        phone: values.phone,
        district: values.district,
        buyerType: values.buyerType,
        serviceInterest: values.serviceInterest,
        monthlyBillBdt: values.monthlyBillBdt,
      });
    } catch {
      // Spec 2 resilience: still build and open WhatsApp URL even if optional lead logging fails
    }

    setGeneratedUrl(url);
    setStatusMessage(t.quoteForm.successToast);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const districts = locale === "bn" ? BRAND_INFO.serviceDistrictsBn : BRAND_INFO.serviceDistricts;

  return (
    <div className="rounded-[22px] border border-[#DFE3E0] bg-white p-5 text-[#0E1B1E] sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold sm:text-2xl">{t.quoteForm.title}</h3>
          <p className="mt-1 text-sm text-[#4B585A]">{t.quoteForm.subtitle}</p>
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#D6F53B] text-[#0E1B1E]">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
        {/* Safe honeypot field named hp_company (never 'message') */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="hp_company">Company</label>
          <input id="hp_company" tabIndex={-1} autoComplete="off" {...register("hp_company")} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-name" className="block text-xs font-semibold text-[#0E1B1E]">
              {t.quoteForm.nameLabel} <span className="text-[#C2412D]">*</span>
            </label>
            <input
              id="quote-name"
              type="text"
              placeholder={t.quoteForm.namePlaceholder}
              {...register("name")}
              aria-invalid={Boolean(errors.name)}
              className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm text-[#0E1B1E] placeholder:text-[#5E6B6D]"
            />
            {errors.name && <p className="mt-1 text-xs text-[#C2412D]">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#0E1B1E]">
              {t.quoteForm.phoneLabel} <span className="text-[#C2412D]">*</span>
            </label>
            <input
              id="quote-phone"
              type="tel"
              placeholder={t.quoteForm.phonePlaceholder}
              {...register("phone")}
              aria-invalid={Boolean(errors.phone)}
              className="rr-num mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm text-[#0E1B1E] placeholder:text-[#5E6B6D]"
            />
            {errors.phone && <p className="mt-1 text-xs text-[#C2412D]">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-district" className="block text-xs font-semibold text-[#0E1B1E]">
              {t.quoteForm.districtLabel} <span className="text-[#C2412D]">*</span>
            </label>
            <select
              id="quote-district"
              {...register("district")}
              className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm text-[#0E1B1E]"
            >
              {BRAND_INFO.serviceDistricts.map((dist, idx) => (
                <option key={dist} value={dist}>
                  {districts[idx] ?? dist}
                </option>
              ))}
              <option value="Outside Khulna Division">
                {locale === "bn" ? "খুলনা বিভাগের বাইরে" : "Outside Khulna Division"}
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="quote-buyer" className="block text-xs font-semibold text-[#0E1B1E]">
              {t.quoteForm.buyerTypeLabel}
            </label>
            <select
              id="quote-buyer"
              {...register("buyerType")}
              className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm text-[#0E1B1E]"
            >
              <option value="residential">{t.quoteForm.buyerTypes.residential}</option>
              <option value="commercial">{t.quoteForm.buyerTypes.commercial}</option>
              <option value="installer">{t.quoteForm.buyerTypes.installer}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-service" className="block text-xs font-semibold text-[#0E1B1E]">
              {t.quoteForm.serviceLabel}
            </label>
            <select
              id="quote-service"
              {...register("serviceInterest")}
              className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm text-[#0E1B1E]"
            >
              <option value="on_grid_net_metering">
                {t.quoteForm.services.on_grid_net_metering}
              </option>
              <option value="hybrid_solar">{t.quoteForm.services.hybrid_solar}</option>
              <option value="off_grid">{t.quoteForm.services.off_grid}</option>
              <option value="lifepo4_battery">{t.quoteForm.services.lifepo4_battery}</option>
              <option value="maintenance">{t.quoteForm.services.maintenance}</option>
            </select>
          </div>

          <div>
            <label htmlFor="quote-bill" className="block text-xs font-semibold text-[#0E1B1E]">
              {t.quoteForm.billLabel}
            </label>
            <input
              id="quote-bill"
              type="number"
              min={0}
              placeholder={t.quoteForm.billPlaceholder}
              {...register("monthlyBillBdt")}
              className="rr-num mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm text-[#0E1B1E] placeholder:text-[#5E6B6D]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="quote-message" className="block text-xs font-semibold text-[#0E1B1E]">
            {t.quoteForm.messageLabel}
          </label>
          <textarea
            id="quote-message"
            rows={3}
            placeholder={t.quoteForm.messagePlaceholder}
            {...register("message")}
            aria-invalid={Boolean(errors.message)}
            className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm text-[#0E1B1E] placeholder:text-[#5E6B6D]"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-[#C2412D]">{errors.message.message}</p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-2.5 text-xs text-[#4B585A]">
            <input
              type="checkbox"
              {...register("consentPdpa")}
              className="mt-0.5 h-4 w-4 rounded border-[#DFE3E0] accent-[#08505E]"
            />
            <span>
              {t.quoteForm.consentLabel} <span className="text-[#C2412D]">*</span>
            </span>
          </label>
          {errors.consentPdpa && (
            <p className="mt-1 text-xs text-[#C2412D]">{errors.consentPdpa.message}</p>
          )}
        </div>

        <SplitCTA
          type="submit"
          loading={isSubmitting}
          label={isSubmitting ? t.quoteForm.submitting : t.quoteForm.submitCta}
          variant="lime"
          className="w-full"
        />

        <div aria-live="polite" className="space-y-2">
          {statusMessage && (
            <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[#08505E]/25 bg-[#08505E]/8 p-3 text-xs text-[#08505E]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {statusMessage}
              </span>
              {generatedUrl && (
                <a
                  href={generatedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold underline"
                >
                  WhatsApp <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
