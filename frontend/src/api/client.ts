import {
  MOCK_BRANDS,
  MOCK_COMPATIBILITY_RULES,
  MOCK_DELIVERY_ZONES,
  MOCK_PRODUCTS,
  type BrandRecord,
  type CompatibilityRule,
  type DeliveryZone,
  type ProductRecord,
} from "./mocks/catalog.mock";
import {
  MOCK_FAQS,
  MOCK_PROJECTS,
  MOCK_REELS,
  MOCK_SOLUTIONS,
  MOCK_TESTIMONIALS,
  type FaqItem,
  type ProjectItem,
  type ReelItem,
  type SolutionItem,
  type TestimonialItem,
} from "./mocks/content.mock";
import {
  INITIAL_MOCK_BOOKINGS,
  INITIAL_MOCK_ORDERS,
  INITIAL_MOCK_REVIEWS,
  type MockBookingRecord,
  type MockOrderRecord,
  type MockReviewRecord,
} from "./mocks/orders.mock";
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_QUOTE_LEADS,
  type AuditLogRecord,
  type QuoteLeadRecord,
} from "./mocks/admin.mock";

/**
 * Standardized API error envelope matching docs/04-spec-driven-development.md.
 */
export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
    request_id: string;
  };
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly envelope: ApiErrorEnvelope;

  constructor(status: number, envelope: ApiErrorEnvelope) {
    super(envelope.error.message);
    this.name = "ApiClientError";
    this.status = status;
    this.envelope = envelope;
  }
}

export interface ProductFilterParams {
  q?: string;
  category?: string;
  brand?: string;
  inStockOnly?: boolean;
  sort?: "newest" | "price_asc" | "price_desc" | "bdt_per_kwh";
  simulateError?: boolean;
}

export interface PlaceOrderPayload {
  customerName: string;
  phone: string;
  district: string;
  addressLine: string;
  paymentMethod: "cod" | "manual_bkash" | "manual_nagad";
  senderNumber?: string | undefined;
  trxId?: string | undefined;
  idempotencyKey: string;
  items: Array<{
    productId: number;
    sku: string;
    nameEn: string;
    nameBn: string;
    qty: number;
    unitPriceBdt: number;
  }>;
}

// Mutable in-memory mock store for interactive Phase L3 storefront & Admin CMS testing
const mockState = {
  products: [...MOCK_PRODUCTS] as ProductRecord[],
  brands: [...MOCK_BRANDS] as BrandRecord[],
  compatibility: [...MOCK_COMPATIBILITY_RULES] as CompatibilityRule[],
  solutions: [...MOCK_SOLUTIONS] as SolutionItem[],
  projects: [...MOCK_PROJECTS] as ProjectItem[],
  reels: [...MOCK_REELS] as ReelItem[],
  testimonials: [...MOCK_TESTIMONIALS] as TestimonialItem[],
  faqs: [...MOCK_FAQS] as FaqItem[],
  deliveryZones: [...MOCK_DELIVERY_ZONES] as DeliveryZone[],
  orders: [...INITIAL_MOCK_ORDERS] as MockOrderRecord[],
  bookings: [...INITIAL_MOCK_BOOKINGS] as MockBookingRecord[],
  reviews: [...INITIAL_MOCK_REVIEWS] as MockReviewRecord[],
  leads: [...INITIAL_QUOTE_LEADS] as QuoteLeadRecord[],
  auditLogs: [...INITIAL_AUDIT_LOGS] as AuditLogRecord[],
  wishlistIds: [1, 3] as number[],
  idempotencyCache: new Map<string, MockOrderRecord>(),
};

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));
const makeReqId = () => `req_mock_${Math.random().toString(36).slice(2, 10)}`;

export const apiClient = {
  isMockMode: true,

  async getProducts(params: ProductFilterParams = {}): Promise<ProductRecord[]> {
    await delay(100);
    if (params.simulateError) {
      throw new ApiClientError(503, {
        error: {
          code: "MOCK_SIMULATED_ERROR",
          message: "Simulated catalog fetch failure to verify error banner & retry state.",
          request_id: makeReqId(),
        },
      });
    }
    let rows = mockState.products.filter((p) => p.isPublished);
    if (params.q?.trim()) {
      const needle = params.q.trim().toLowerCase();
      rows = rows.filter(
        (p) =>
          p.nameEn.toLowerCase().includes(needle) ||
          p.nameBn.toLowerCase().includes(needle) ||
          p.sku.toLowerCase().includes(needle) ||
          p.brand.toLowerCase().includes(needle),
      );
    }
    if (params.category && params.category !== "all") {
      rows = rows.filter((p) => p.category === params.category);
    }
    if (params.brand && params.brand !== "all") {
      rows = rows.filter((p) => p.brand === params.brand);
    }
    if (params.inStockOnly) {
      rows = rows.filter(
        (p) => p.stockStatus !== "out_of_stock" && (p.stockQty > 0 || p.requestQuoteOnly),
      );
    }
    switch (params.sort) {
      case "price_asc":
        rows = [...rows].sort((a, b) => (a.priceBdt ?? 9e9) - (b.priceBdt ?? 9e9));
        break;
      case "price_desc":
        rows = [...rows].sort((a, b) => (b.priceBdt ?? -1) - (a.priceBdt ?? -1));
        break;
      case "bdt_per_kwh":
        rows = [...rows].sort((a, b) => {
          const ka = a.priceBdt && a.energyKwh ? a.priceBdt / a.energyKwh : 9e9;
          const kb = b.priceBdt && b.energyKwh ? b.priceBdt / b.energyKwh : 9e9;
          return ka - kb;
        });
        break;
      default:
        break;
    }
    return rows;
  },

  async getProductBySlug(slug: string): Promise<ProductRecord | null> {
    await delay(80);
    return mockState.products.find((p) => p.slug === slug && p.isPublished) ?? null;
  },

  async getProductsByIds(ids: number[]): Promise<ProductRecord[]> {
    await delay(60);
    return mockState.products.filter((p) => ids.includes(p.id) && p.isPublished);
  },

  async getBrands(): Promise<BrandRecord[]> {
    await delay(50);
    return [...mockState.brands];
  },

  async getCompatibility(): Promise<CompatibilityRule[]> {
    await delay(60);
    return [...mockState.compatibility];
  },

  async getSolutions(): Promise<SolutionItem[]> {
    await delay(40);
    return [...mockState.solutions];
  },

  async getProjects(): Promise<ProjectItem[]> {
    await delay(60);
    return [...mockState.projects];
  },

  async getReels(): Promise<ReelItem[]> {
    await delay(50);
    return [...mockState.reels];
  },

  async getTestimonials(): Promise<TestimonialItem[]> {
    await delay(50);
    return [...mockState.testimonials];
  },

  async getFaqs(): Promise<FaqItem[]> {
    await delay(50);
    return [...mockState.faqs];
  },

  async getDeliveryZones(): Promise<DeliveryZone[]> {
    await delay(40);
    return [...mockState.deliveryZones];
  },

  async getPublishedReviewsForProduct(productId: number): Promise<MockReviewRecord[]> {
    await delay(50);
    return mockState.reviews.filter((r) => r.productId === productId && r.status === "published");
  },

  async submitQuoteLead(payload: {
    name: string;
    phone: string;
    district: string;
    buyerType: string;
    serviceInterest: string;
    monthlyBillBdt?: string | undefined;
  }): Promise<QuoteLeadRecord> {
    await delay(140);
    const created: QuoteLeadRecord = {
      id: mockState.leads.length + 1,
      name: payload.name,
      phone: payload.phone,
      district: payload.district,
      buyerType: payload.buyerType,
      serviceInterest: payload.serviceInterest,
      monthlyBillBdt: payload.monthlyBillBdt || null,
      status: "new",
      createdAt: "Just now [DEMO]",
      isDemo: true,
    };
    mockState.leads = [created, ...mockState.leads];
    return created;
  },

  async placeOrder(payload: PlaceOrderPayload): Promise<MockOrderRecord> {
    await delay(220);
    const cached = mockState.idempotencyCache.get(payload.idempotencyKey);
    if (cached) return cached;

    if (payload.paymentMethod !== "cod" && payload.trxId) {
      const normalized = payload.trxId.trim().toUpperCase();
      const duplicate = mockState.orders.find(
        (o) => o.paymentMethod === payload.paymentMethod && o.trxId === normalized,
      );
      if (duplicate) {
        throw new ApiClientError(422, {
          error: {
            code: "DUPLICATE_TRX_ID",
            message: "This Transaction ID has already been submitted. Please verify your TrxID.",
            request_id: makeReqId(),
          },
        });
      }
    }

    const zone = mockState.deliveryZones.find((z) => z.districtEn === payload.district);
    const deliveryFeeBdt = zone?.feeBdt ?? 0;
    const subtotalBdt = payload.items.reduce((sum, i) => sum + i.unitPriceBdt * i.qty, 0);
    const orderNo = `RRLB-2026-0${103 + mockState.orders.length}`;
    const order: MockOrderRecord = {
      id: mockState.orders.length + 1,
      orderNo,
      customerName: payload.customerName,
      phoneMasked: `${payload.phone.slice(0, 5)}-***${payload.phone.slice(-3)}`,
      phoneRaw: payload.phone.replace(/\D/g, ""),
      district: payload.district,
      addressLine: payload.addressLine,
      paymentMethod: payload.paymentMethod,
      paymentStatus: payload.paymentMethod === "cod" ? "unpaid_cod" : "pending_verification",
      trxId: payload.trxId ? payload.trxId.trim().toUpperCase() : null,
      senderNumber: payload.senderNumber ?? null,
      subtotalBdt,
      deliveryFeeBdt,
      totalBdt: subtotalBdt + deliveryFeeBdt,
      status: payload.paymentMethod === "cod" ? "confirmed_cod" : "awaiting_payment_verification",
      createdAt: "Just now (UTC+6) [DEMO]",
      items: payload.items,
      isDemo: true,
    };

    mockState.orders = [order, ...mockState.orders];
    mockState.idempotencyCache.set(payload.idempotencyKey, order);
    return order;
  },

  async trackOrder(orderNo: string, phone: string): Promise<MockOrderRecord | null> {
    await delay(140);
    const cleanOrder = orderNo.trim().toUpperCase();
    const cleanPhone = phone.replace(/\D/g, "");
    return (
      mockState.orders.find(
        (o) =>
          o.orderNo.toUpperCase() === cleanOrder &&
          (o.phoneRaw.endsWith(cleanPhone.slice(-6)) || cleanPhone === o.phoneRaw),
      ) ?? null
    );
  },

  async getAccountData() {
    await delay(100);
    return {
      orders: [...mockState.orders],
      bookings: [...mockState.bookings],
      wishlist: mockState.products.filter((p) => mockState.wishlistIds.includes(p.id)),
    };
  },

  async toggleWishlist(productId: number): Promise<number[]> {
    await delay(60);
    if (mockState.wishlistIds.includes(productId)) {
      mockState.wishlistIds = mockState.wishlistIds.filter((id) => id !== productId);
    } else {
      mockState.wishlistIds = [...mockState.wishlistIds, productId];
    }
    return [...mockState.wishlistIds];
  },

  async createBooking(
    payload: Omit<
      MockBookingRecord,
      "id" | "bookingNo" | "status" | "technicianNote" | "createdAt" | "isDemo"
    >,
  ) {
    await delay(140);
    const created: MockBookingRecord = {
      ...payload,
      id: mockState.bookings.length + 1,
      bookingNo: `BK-2026-00${42 + mockState.bookings.length}`,
      status: "requested",
      technicianNote: null,
      createdAt: "Just now [DEMO]",
      isDemo: true,
    };
    mockState.bookings = [created, ...mockState.bookings];
    return created;
  },

  async getAdminSnapshot() {
    await delay(100);
    return {
      products: [...mockState.products],
      brands: [...mockState.brands],
      compatibility: [...mockState.compatibility],
      solutions: [...mockState.solutions],
      projects: [...mockState.projects],
      reels: [...mockState.reels],
      testimonials: [...mockState.testimonials],
      faqs: [...mockState.faqs],
      deliveryZones: [...mockState.deliveryZones],
      orders: [...mockState.orders],
      bookings: [...mockState.bookings],
      leads: [...mockState.leads],
      reviews: [...mockState.reviews],
      auditLogs: [...mockState.auditLogs],
    };
  },

  async adminVerifyOrderPayment(
    orderId: number,
    action: "approve" | "reject",
  ): Promise<MockOrderRecord> {
    await delay(120);
    const target = mockState.orders.find((o) => o.id === orderId);
    if (!target) {
      throw new ApiClientError(404, {
        error: { code: "NOT_FOUND", message: "Order not found.", request_id: makeReqId() },
      });
    }
    target.paymentStatus = action === "approve" ? "verified" : "rejected";
    target.status = action === "approve" ? "processing" : "cancelled";
    mockState.auditLogs = [
      {
        id: mockState.auditLogs.length + 1,
        actor: "Owner Admin [DEMO]",
        role: "admin",
        action: `payment.${action}`,
        entity: `order:${target.orderNo}`,
        summary: `Manual MFS TrxID ${target.trxId ?? "N/A"} marked ${target.paymentStatus}`,
        timestamp: "Just now (UTC+6)",
      },
      ...mockState.auditLogs,
    ];
    return { ...target };
  },

  async adminToggleBrandBadge(brandId: number, nextValue: boolean): Promise<BrandRecord> {
    await delay(100);
    const brand = mockState.brands.find((b) => b.id === brandId);
    if (!brand) {
      throw new ApiClientError(404, {
        error: { code: "NOT_FOUND", message: "Brand not found.", request_id: makeReqId() },
      });
    }
    if (nextValue && !brand.evidenceDocumentUrl) {
      throw new ApiClientError(422, {
        error: {
          code: "EVIDENCE_REQUIRED",
          message:
            "Authorization badge cannot be enabled until an official evidence PDF/certificate is uploaded (D-05).",
          request_id: makeReqId(),
        },
      });
    }
    brand.isAuthorizedBadge = nextValue;
    return { ...brand };
  },

  async adminAttachBrandEvidence(brandId: number, mockFileName: string): Promise<BrandRecord> {
    await delay(100);
    const brand = mockState.brands.find((b) => b.id === brandId);
    if (!brand) {
      throw new ApiClientError(404, {
        error: { code: "NOT_FOUND", message: "Brand not found.", request_id: makeReqId() },
      });
    }
    brand.evidenceDocumentUrl = `mock://r2-evidence/${brand.slug}/${mockFileName}`;
    mockState.auditLogs = [
      {
        id: mockState.auditLogs.length + 1,
        actor: "Owner Admin [DEMO]",
        role: "admin",
        action: "brand.evidence_attached",
        entity: `brand:${brand.slug}`,
        summary: `Attached mock evidence file (${mockFileName})`,
        timestamp: "Just now (UTC+6)",
      },
      ...mockState.auditLogs,
    ];
    return { ...brand };
  },

  async adminAddProduct(input: {
    sku: string;
    nameEn: string;
    nameBn: string;
    brand: string;
    category: ProductRecord["category"];
    priceBdt: number | null;
    requestQuoteOnly: boolean;
    stockQty: number;
    energyKwh: number | null;
  }): Promise<ProductRecord> {
    await delay(120);
    const slug = `${input.sku.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${mockState.products.length + 1}`;
    const created: ProductRecord = {
      id: mockState.products.length + 1,
      slug,
      sku: input.sku,
      category: input.category,
      brand: input.brand,
      nameEn: `[DEMO] ${input.nameEn}`,
      nameBn: `[DEMO] ${input.nameBn}`,
      summaryEn: "Added via Admin CMS mock preview.",
      summaryBn: "অ্যাডমিন সিএমএস প্রিভিউ থেকে যোগ করা হয়েছে।",
      voltageNominal: input.category === "battery" ? "51.2V" : null,
      capacityAh: null,
      energyKwh: input.energyKwh,
      powerKw: null,
      priceBdt: input.requestQuoteOnly ? null : input.priceBdt,
      priceUpdatedAt: "2026-12-30",
      requestQuoteOnly: input.requestQuoteOnly,
      stockQty: input.stockQty,
      stockStatus:
        input.stockQty > 3 ? "in_stock" : input.stockQty > 0 ? "low_stock" : "out_of_stock",
      warrantyEn: "Confirm on enquiry",
      warrantyBn: "অনুসন্ধানে নিশ্চিত করুন",
      bmsProtocol: input.category === "battery" ? "CAN / RS485" : null,
      datasheetUrl: null,
      isVerifiedSpec: false,
      isPublished: true,
      imageUrl: "/images/battery-storage.webp",
      specs: [
        { labelEn: "Status", labelBn: "অবস্থা", value: "Confirm on enquiry", isVerifiedSpec: false },
      ],
    };
    mockState.products = [created, ...mockState.products];
    mockState.auditLogs = [
      {
        id: mockState.auditLogs.length + 1,
        actor: "Owner Admin [DEMO]",
        role: "admin",
        action: "product.create",
        entity: `product:${created.sku}`,
        summary: `Created mock product ${created.nameEn}`,
        timestamp: "Just now (UTC+6)",
      },
      ...mockState.auditLogs,
    ];
    return created;
  },
};
