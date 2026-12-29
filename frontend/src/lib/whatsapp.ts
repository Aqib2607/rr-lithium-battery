import { BRAND_INFO, type Locale } from "./constants";

/**
 * Builds all WhatsApp click-to-chat URLs using strict digits 8801615920367
 * (no '+', dashes, or spaces) and encoded message text.
 */
export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim() || "Hello RR Lithium Battery, I would like a solar/battery quote.";
  return `https://wa.me/${BRAND_INFO.whatsappDigits}?text=${encodeURIComponent(trimmed)}`;
}

export function buildProductWhatsAppMessage(params: {
  locale: Locale;
  productName: string;
  sku: string;
  priceText: string;
}): string {
  if (params.locale === "bn") {
    return `আসসালামু আলাইকুম, আমি RR Lithium Battery থেকে "${params.productName}" (SKU: ${params.sku}, প্রদর্শিত মূল্য: ${params.priceText}) সম্পর্কে সর্বশেষ দাম ও স্টক জানতে চাই।`;
  }
  return `Hello RR Lithium Battery, I would like the latest availability and quote for ${params.productName} (SKU: ${params.sku}, listed: ${params.priceText}).`;
}

export function buildQuoteBuilderWhatsAppMessage(params: {
  locale: Locale;
  name: string;
  phone: string;
  district: string;
  buyerType: string;
  serviceInterest: string;
  monthlyBillBdt?: string | undefined;
  message?: string | undefined;
}): string {
  const lines =
    params.locale === "bn"
      ? [
          "নতুন কোটেশন অনুরোধ (RR Lithium Battery):",
          `নাম: ${params.name}`,
          `ফোন: ${params.phone}`,
          `জেলা: ${params.district}`,
          `ক্রেতার ধরন: ${params.buyerType}`,
          `সিস্টেম/সেবা: ${params.serviceInterest}`,
          params.monthlyBillBdt ? `মাসিক বিদ্যুৎ বিল: ৳${params.monthlyBillBdt}` : null,
          params.message ? `নোট: ${params.message}` : null,
        ]
      : [
          "New Quote Request (RR Lithium Battery):",
          `Name: ${params.name}`,
          `Phone: ${params.phone}`,
          `District: ${params.district}`,
          `Buyer Type: ${params.buyerType}`,
          `System / Service: ${params.serviceInterest}`,
          params.monthlyBillBdt ? `Monthly Bill: BDT ${params.monthlyBillBdt}` : null,
          params.message ? `Notes: ${params.message}` : null,
        ];
  return lines.filter(Boolean).join("\n");
}
