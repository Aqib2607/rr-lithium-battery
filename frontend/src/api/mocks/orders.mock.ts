// TEMPORARY MOCK ORDERS, BOOKINGS & REVIEWS — Replace with Laravel 12 API in Stage 6 (Step A7).

export type OrderStatus =
  | "pending_confirmation"
  | "awaiting_payment_verification"
  | "confirmed_cod"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentVerificationStatus =
  "unpaid_cod" | "pending_verification" | "verified" | "rejected";

export interface MockOrderItem {
  productId: number;
  sku: string;
  nameEn: string;
  nameBn: string;
  qty: number;
  unitPriceBdt: number;
}

export interface MockOrderRecord {
  id: number;
  orderNo: string;
  customerName: string;
  phoneMasked: string;
  phoneRaw: string;
  district: string;
  addressLine: string;
  paymentMethod: "cod" | "manual_bkash" | "manual_nagad";
  paymentStatus: PaymentVerificationStatus;
  trxId: string | null;
  senderNumber: string | null;
  subtotalBdt: number;
  deliveryFeeBdt: number;
  totalBdt: number;
  status: OrderStatus;
  createdAt: string;
  items: MockOrderItem[];
  isDemo: true;
}

export interface MockBookingRecord {
  id: number;
  bookingNo: string;
  name: string;
  phone: string;
  district: string;
  areaAddress: string;
  propertyType: "residential" | "commercial" | "industrial";
  serviceType: "on_grid" | "hybrid" | "off_grid" | "net_metering" | "maintenance";
  preferredDate: string;
  status: "requested" | "scheduled" | "completed" | "cancelled";
  technicianNote: string | null;
  createdAt: string;
  isDemo: true;
}

export interface MockReviewRecord {
  id: number;
  productId: number;
  authorName: string;
  rating: number;
  comment: string;
  consentToPublish: boolean;
  status: "pending" | "published" | "rejected";
  createdAt: string;
  isDemo: true;
}

export const INITIAL_MOCK_ORDERS: MockOrderRecord[] = [
  {
    id: 1,
    orderNo: "RRLB-2026-0101",
    customerName: "Tariqul Islam [DEMO]",
    phoneMasked: "01711-***001",
    phoneRaw: "01711000001",
    district: "Khulna",
    addressLine: "Shonadanga R/A, Khulna",
    paymentMethod: "manual_bkash",
    paymentStatus: "pending_verification",
    trxId: "DEMO9X72K1",
    senderNumber: "01711000001",
    subtotalBdt: 118000,
    deliveryFeeBdt: 500,
    totalBdt: 118500,
    status: "awaiting_payment_verification",
    createdAt: "2026-12-28 14:20 (UTC+6)",
    items: [
      {
        productId: 1,
        sku: "RRLB-DEMO-512100",
        nameEn: "[DEMO] LVTopSun 51.2V 100Ah LiFePO4 Wall Pack",
        nameBn: "[DEMO] LVTopSun 51.2V 100Ah LiFePO4 ওয়াল প্যাক",
        qty: 1,
        unitPriceBdt: 118000,
      },
    ],
    isDemo: true,
  },
  {
    id: 2,
    orderNo: "RRLB-2026-0102",
    customerName: "Nusrat Jahan [DEMO]",
    phoneMasked: "01812-***219",
    phoneRaw: "01812000219",
    district: "Jashore",
    addressLine: "RN Road, Jashore",
    paymentMethod: "cod",
    paymentStatus: "unpaid_cod",
    trxId: null,
    senderNumber: null,
    subtotalBdt: 37000,
    deliveryFeeBdt: 900,
    totalBdt: 37900,
    status: "confirmed_cod",
    createdAt: "2026-12-27 11:05 (UTC+6)",
    items: [
      {
        productId: 5,
        sku: "RRLB-DEMO-JINKO585",
        nameEn: "[DEMO] Jinko Solar 585W N-Type TOPCon Module",
        nameBn: "[DEMO] Jinko Solar 585W N-Type প্যানেল",
        qty: 2,
        unitPriceBdt: 18500,
      },
    ],
    isDemo: true,
  },
];

export const INITIAL_MOCK_BOOKINGS: MockBookingRecord[] = [
  {
    id: 1,
    bookingNo: "BK-2026-0041",
    name: "Mahmud Hasan [DEMO]",
    phone: "01715-000112",
    district: "Khulna",
    areaAddress: "Boyra Main Road, Khulna",
    propertyType: "residential",
    serviceType: "hybrid",
    preferredDate: "2027-01-05",
    status: "scheduled",
    technicianNote: "[DEMO] Load audit & DB board check scheduled",
    createdAt: "2026-12-28",
    isDemo: true,
  },
];

export const INITIAL_MOCK_REVIEWS: MockReviewRecord[] = [
  {
    id: 1,
    productId: 1,
    authorName: "Tariqul I. [DEMO]",
    rating: 5,
    comment: "[DEMO] Sample approved review showing BMS communication check notes.",
    consentToPublish: true,
    status: "published",
    createdAt: "2026-12-27",
    isDemo: true,
  },
  {
    id: 2,
    productId: 3,
    authorName: "Kamrul H. [DEMO]",
    rating: 5,
    comment: "[DEMO] Pending moderation review — hidden from public until Admin approves.",
    consentToPublish: true,
    status: "pending",
    createdAt: "2026-12-28",
    isDemo: true,
  },
];
