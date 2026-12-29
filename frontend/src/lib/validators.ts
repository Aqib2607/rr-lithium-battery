import { z } from "zod";

export const quoteLeadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (min 2 characters)."),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+?88)?01[3-9]\d{8}$/,
      "Enter a valid Bangladesh mobile number (e.g. 017XXXXXXXX).",
    ),
  district: z.string().trim().min(2, "Please select your district."),
  buyerType: z.enum(["residential", "commercial", "installer"]),
  serviceInterest: z.enum([
    "on_grid_net_metering",
    "hybrid_solar",
    "off_grid",
    "lifepo4_battery",
    "maintenance",
  ]),
  monthlyBillBdt: z.string().trim().optional(),
  message: z.string().trim().max(800, "Message must be under 800 characters.").optional(),
  // Honeypot field MUST NOT be named 'message' to avoid collision with real textarea
  hp_company: z.string().max(0).optional(),
  consentPdpa: z.boolean().refine((v) => v === true, {
    message: "Please consent to share your inquiry details for quote preparation.",
  }),
});

export type QuoteLeadFormValues = z.infer<typeof quoteLeadSchema>;

export const checkoutSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter recipient full name."),
    phone: z
      .string()
      .trim()
      .regex(/^(?:\+?88)?01[3-9]\d{8}$/, "Enter a valid Bangladesh mobile number (01XXXXXXXXX)."),
    district: z.string().trim().min(2, "Select delivery district."),
    addressLine: z.string().trim().min(6, "Enter house/road/area delivery details."),
    paymentMethod: z.enum(["cod", "manual_bkash", "manual_nagad"]),
    senderNumber: z.string().trim().optional(),
    trxId: z.string().trim().optional(),
    notes: z.string().trim().max(400).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.paymentMethod === "manual_bkash" || data.paymentMethod === "manual_nagad") {
      if (!data.senderNumber || !/^(?:\+?88)?01[3-9]\d{8}$/.test(data.senderNumber)) {
        ctx.addIssue({
          code: "custom",
          path: ["senderNumber"],
          message: "Enter the bKash/Nagad sender mobile number used.",
        });
      }
      if (!data.trxId || data.trxId.trim().length < 6) {
        ctx.addIssue({
          code: "custom",
          path: ["trxId"],
          message: "Enter the Send Money TrxID (at least 6 characters).",
        });
      }
    }
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter contact name."),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+?88)?01[3-9]\d{8}$/, "Enter a valid Bangladesh mobile number."),
  district: z.string().trim().min(2, "Select district."),
  areaAddress: z.string().trim().min(5, "Enter area / road details."),
  propertyType: z.enum(["residential", "commercial", "industrial"]),
  serviceType: z.enum(["on_grid", "hybrid", "off_grid", "net_metering", "maintenance"]),
  preferredDate: z.string().trim().min(8, "Select a preferred date."),
  monthlyBillBdt: z.string().trim().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
