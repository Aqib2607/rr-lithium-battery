// TEMPORARY MOCK ADAPTER — Replace with Laravel 12 REST API calls in Stage 6 (Step A6).
// Every sample price, spec, and compatibility entry carries explicit [DEMO] or "Confirm on enquiry" markers.

export type ProductCategory = "battery" | "inverter" | "panel" | "accessory";
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface ProductSpecRow {
  labelEn: string;
  labelBn: string;
  value: string;
  isVerifiedSpec: boolean;
}

export interface BrandRecord {
  id: number;
  slug: string;
  name: string;
  categoryFocus: string;
  isAuthorizedBadge: boolean; // Defaults FALSE per D-05 until owner uploads authorization doc
  evidenceDocumentUrl: string | null;
}

export interface ProductRecord {
  id: number;
  slug: string;
  sku: string;
  category: ProductCategory;
  brand: string;
  nameEn: string;
  nameBn: string;
  summaryEn: string;
  summaryBn: string;
  voltageNominal: string | null;
  capacityAh: number | null;
  energyKwh: number | null;
  powerKw: number | null;
  priceBdt: number | null;
  priceUpdatedAt: string;
  requestQuoteOnly: boolean;
  stockQty: number;
  stockStatus: StockStatus;
  warrantyEn: string;
  warrantyBn: string;
  bmsProtocol: string | null;
  datasheetUrl: string | null;
  isVerifiedSpec: boolean;
  isPublished: boolean;
  imageUrl: string;
  specs: ProductSpecRow[];
}

export interface CompatibilityRule {
  id: number;
  batteryProductId: number;
  batteryName: string;
  batteryVoltage: string;
  inverterProductId: number;
  inverterName: string;
  inverterBrand: string;
  protocol: "CAN" | "RS485" | "Open-Loop";
  baudRate: string;
  status: "verified" | "conditional" | "incompatible" | "untested";
  cablePinoutNoteEn: string;
  cablePinoutNoteBn: string;
  isDemo: true;
}

export interface DeliveryZone {
  id: number;
  districtEn: string;
  districtBn: string;
  feeBdt: number | null;
  isQuoteOnly: boolean;
  etaEn: string;
  etaBn: string;
  isWzpdclEnlisted: boolean; // Defaults FALSE per D-05 until evidence doc uploaded
  evidenceDocumentUrl: string | null;
}

export const MOCK_BRANDS: BrandRecord[] = [
  {
    id: 1,
    slug: "lvtopsun",
    name: "LVTopSun",
    categoryFocus: "LiFePO4 Storage & Hybrid Inverters",
    isAuthorizedBadge: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 2,
    slug: "solis",
    name: "Solis",
    categoryFocus: "On-Grid & Hybrid Solar Inverters",
    isAuthorizedBadge: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 3,
    slug: "growatt",
    name: "Growatt",
    categoryFocus: "Hybrid & Off-Grid Inverters",
    isAuthorizedBadge: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 4,
    slug: "deye",
    name: "Deye",
    categoryFocus: "Hybrid Inverters & Low-Voltage Storage",
    isAuthorizedBadge: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 5,
    slug: "jinko-solar",
    name: "Jinko Solar",
    categoryFocus: "N-Type Mono PERC / TOPCon PV Modules",
    isAuthorizedBadge: false,
    evidenceDocumentUrl: null,
  },
];

export const MOCK_DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 1,
    districtEn: "Khulna",
    districtBn: "খুলনা",
    feeBdt: 500,
    isQuoteOnly: false,
    etaEn: "Same day / 24 hrs [DEMO]",
    etaBn: "একই দিন / ২৪ ঘণ্টা [DEMO]",
    isWzpdclEnlisted: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 2,
    districtEn: "Jashore",
    districtBn: "যশোর",
    feeBdt: 900,
    isQuoteOnly: false,
    etaEn: "1–2 business days [DEMO]",
    etaBn: "১–২ কার্যদিবস [DEMO]",
    isWzpdclEnlisted: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 3,
    districtEn: "Satkhira",
    districtBn: "সাতক্ষীরা",
    feeBdt: 900,
    isQuoteOnly: false,
    etaEn: "1–2 business days [DEMO]",
    etaBn: "১–২ কার্যদিবস [DEMO]",
    isWzpdclEnlisted: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 4,
    districtEn: "Bagerhat",
    districtBn: "বাগেরহাট",
    feeBdt: 800,
    isQuoteOnly: false,
    etaEn: "1–2 business days [DEMO]",
    etaBn: "১–২ কার্যদিবস [DEMO]",
    isWzpdclEnlisted: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 5,
    districtEn: "Narail",
    districtBn: "নড়াইল",
    feeBdt: 950,
    isQuoteOnly: false,
    etaEn: "2 business days [DEMO]",
    etaBn: "২ কার্যদিবস [DEMO]",
    isWzpdclEnlisted: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 6,
    districtEn: "Kushtia",
    districtBn: "কুষ্টিয়া",
    feeBdt: 1200,
    isQuoteOnly: false,
    etaEn: "2–3 business days [DEMO]",
    etaBn: "২–৩ কার্যদিবস [DEMO]",
    isWzpdclEnlisted: false,
    evidenceDocumentUrl: null,
  },
  {
    id: 7,
    districtEn: "Outside Khulna Division (Courier/Freight Quote)",
    districtBn: "খুলনা বিভাগের বাইরে (কুরিয়ার কোটেশন)",
    feeBdt: null,
    isQuoteOnly: true,
    etaEn: "Confirm freight on enquiry",
    etaBn: "অনুসন্ধানে নিশ্চিত করুন",
    isWzpdclEnlisted: false,
    evidenceDocumentUrl: null,
  },
];

export const MOCK_PRODUCTS: ProductRecord[] = [
  {
    id: 1,
    slug: "lvtopsun-51-2v-100ah-lifepo4-wall",
    sku: "RRLB-DEMO-512100",
    category: "battery",
    brand: "LVTopSun",
    nameEn: "[DEMO] LVTopSun 51.2V 100Ah LiFePO4 Wall Pack",
    nameBn: "[DEMO] LVTopSun 51.2V 100Ah LiFePO4 ওয়াল প্যাক",
    summaryEn:
      "5.12 kWh Grade-A prismatic LiFePO4 storage with dual CAN/RS485 BMS for hybrid solar homes.",
    summaryBn: "হাইব্রিড সোলার হোমের জন্য ডুয়াল CAN/RS485 বিএমএস সহ ৫.১২ kWh LiFePO4 স্টোরেজ।",
    voltageNominal: "51.2V",
    capacityAh: 100,
    energyKwh: 5.12,
    powerKw: null,
    priceBdt: 118000,
    priceUpdatedAt: "2026-12-28",
    requestQuoteOnly: false,
    stockQty: 6,
    stockStatus: "in_stock",
    warrantyEn: "Confirm on enquiry (sample: 5 yrs BMS / cell terms)",
    warrantyBn: "অনুসন্ধানে নিশ্চিত করুন (নমুনা: ৫ বছর শর্তসাপেক্ষ)",
    bmsProtocol: "CAN / RS485",
    datasheetUrl: null,
    isVerifiedSpec: false,
    isPublished: true,
    imageUrl: "/images/battery-storage.webp",
    specs: [
      {
        labelEn: "Nominal Energy [DEMO]",
        labelBn: "শক্তি ক্ষমতা [DEMO]",
        value: "5.12 kWh (51.2V × 100Ah)",
        isVerifiedSpec: false,
      },
      {
        labelEn: "Recommended DoD",
        labelBn: "ব্যবহারযোগ্য DoD",
        value: "85% (Confirm on enquiry)",
        isVerifiedSpec: false,
      },
      {
        labelEn: "BMS Communication",
        labelBn: "বিএমএস প্রোটোকল",
        value: "CAN 2.0B & RS485",
        isVerifiedSpec: false,
      },
      {
        labelEn: "Cycle Life",
        labelBn: "সাইকেল লাইফ",
        value: "Confirm on enquiry",
        isVerifiedSpec: false,
      },
    ],
  },
  {
    id: 2,
    slug: "rr-25-6v-100ah-lifepo4-pack",
    sku: "RRLB-DEMO-256100",
    category: "battery",
    brand: "LVTopSun",
    nameEn: "[DEMO] 25.6V 100Ah LiFePO4 Compact Backup Pack",
    nameBn: "[DEMO] 25.6V 100Ah LiFePO4 কম্প্যাক্ট ব্যাকআপ প্যাক",
    summaryEn:
      "2.56 kWh 24V-class lithium pack suited for 2–3 kW residential hybrid or IPS-upgrade backups.",
    summaryBn: "২–৩ kW আবাসিক হাইব্রিড বা আইপিএস আপগ্রেডের জন্য উপযোগী ২.৫৬ kWh লিথিয়াম প্যাক।",
    voltageNominal: "25.6V",
    capacityAh: 100,
    energyKwh: 2.56,
    powerKw: null,
    priceBdt: 64500,
    priceUpdatedAt: "2026-12-28",
    requestQuoteOnly: false,
    stockQty: 3,
    stockStatus: "low_stock",
    warrantyEn: "Confirm on enquiry",
    warrantyBn: "অনুসন্ধানে নিশ্চিত করুন",
    bmsProtocol: "RS485 / Open-Loop",
    datasheetUrl: null,
    isVerifiedSpec: false,
    isPublished: true,
    imageUrl: "/images/battery-storage.webp",
    specs: [
      {
        labelEn: "Nominal Energy [DEMO]",
        labelBn: "শক্তি ক্ষমতা [DEMO]",
        value: "2.56 kWh (25.6V × 100Ah)",
        isVerifiedSpec: false,
      },
      {
        labelEn: "Max Continuous Charge",
        labelBn: "সর্বোচ্চ চার্জ কারেন্ট",
        value: "50A (Confirm on enquiry)",
        isVerifiedSpec: false,
      },
      {
        labelEn: "BMS Communication",
        labelBn: "বিএমএস প্রোটোকল",
        value: "RS485 / Voltage-Control",
        isVerifiedSpec: false,
      },
    ],
  },
  {
    id: 3,
    slug: "deye-5kw-hybrid-inverter-lv",
    sku: "RRLB-DEMO-DEYE5K",
    category: "inverter",
    brand: "Deye",
    nameEn: "[DEMO] Deye 5kW Single-Phase Hybrid Inverter (48V)",
    nameBn: "[DEMO] Deye 5kW সিঙ্গেল-ফেজ হাইব্রিড ইনভার্টার (48V)",
    summaryEn:
      "Dual MPPT hybrid inverter supporting 48V/51.2V LiFePO4 CAN sync, zero-export CT, and generator/grid assist.",
    summaryBn: "48V/51.2V LiFePO4 CAN সিঙ্ক, ডুয়াল MPPT এবং গ্রিড-অ্যাসিস্ট সমর্থিত হাইব্রিড ইনভার্টার।",
    voltageNominal: "48V / 51.2V",
    capacityAh: null,
    energyKwh: null,
    powerKw: 5,
    priceBdt: 132000,
    priceUpdatedAt: "2026-12-28",
    requestQuoteOnly: false,
    stockQty: 4,
    stockStatus: "in_stock",
    warrantyEn: "Confirm on enquiry (OEM serial verification)",
    warrantyBn: "অনুসন্ধানে নিশ্চিত করুন (সিরিয়াল যাচাই সাপেক্ষে)",
    bmsProtocol: "CAN / RS485",
    datasheetUrl: null,
    isVerifiedSpec: false,
    isPublished: true,
    imageUrl: "/images/solar-service.webp",
    specs: [
      {
        labelEn: "AC Output [DEMO]",
        labelBn: "এসি আউটপুট [DEMO]",
        value: "5.0 kW Single Phase",
        isVerifiedSpec: false,
      },
      {
        labelEn: "Battery Voltage Range",
        labelBn: "ব্যাটারি ভোল্টেজ",
        value: "40–60V DC (LiFePO4)",
        isVerifiedSpec: false,
      },
      {
        labelEn: "Ingress Protection",
        labelBn: "সুরক্ষা মান",
        value: "Confirm on enquiry",
        isVerifiedSpec: false,
      },
    ],
  },
  {
    id: 4,
    slug: "solis-10kw-ongrid-3phase",
    sku: "RRLB-DEMO-SOLIS10K",
    category: "inverter",
    brand: "Solis",
    nameEn: "[DEMO] Solis 10kW Three-Phase On-Grid Inverter",
    nameBn: "[DEMO] Solis 10kW থ্রি-ফেজ অন-গ্রিড ইনভার্টার",
    summaryEn:
      "Three-phase string inverter suited for commercial rooftop Net Metering 2025 export installations.",
    summaryBn: "বাণিজ্যিক ছাদে নেট মিটারিং ২০২৫ রপ্তানি সংযোগের উপযোগী থ্রি-ফেজ অন-গ্রিড ইনভার্টার।",
    voltageNominal: "3-Phase AC",
    capacityAh: null,
    energyKwh: null,
    powerKw: 10,
    priceBdt: 145000,
    priceUpdatedAt: "2026-12-28",
    requestQuoteOnly: false,
    stockQty: 2,
    stockStatus: "low_stock",
    warrantyEn: "Confirm on enquiry",
    warrantyBn: "অনুসন্ধানে নিশ্চিত করুন",
    bmsProtocol: "Grid-Tied (No Battery)",
    datasheetUrl: null,
    isVerifiedSpec: false,
    isPublished: true,
    imageUrl: "/images/solar-service.webp",
    specs: [
      {
        labelEn: "Rated AC Power [DEMO]",
        labelBn: "রেটেড এসি পাওয়ার [DEMO]",
        value: "10 kW Three-Phase",
        isVerifiedSpec: false,
      },
      {
        labelEn: "Net Metering 2025",
        labelBn: "নেট মিটারিং ২০২৫",
        value: "Export-limit CT supported",
        isVerifiedSpec: false,
      },
    ],
  },
  {
    id: 5,
    slug: "jinko-585w-n-type-bifacial",
    sku: "RRLB-DEMO-JINKO585",
    category: "panel",
    brand: "Jinko Solar",
    nameEn: "[DEMO] Jinko Solar 585W N-Type TOPCon Module",
    nameBn: "[DEMO] Jinko Solar 585W N-Type প্যানেল",
    summaryEn:
      "High-efficiency monocrystalline PV module engineered for high ambient heat in southern Bangladesh.",
    summaryBn: "বাংলাদেশের উচ্চ তাপমাত্রায় স্থিতিশীল আউটপুটের জন্য N-Type মনোক্রিস্টালাইন সোলার প্যানেল।",
    voltageNominal: "Voc ~52V",
    capacityAh: null,
    energyKwh: null,
    powerKw: 0.585,
    priceBdt: 18500,
    priceUpdatedAt: "2026-12-28",
    requestQuoteOnly: false,
    stockQty: 24,
    stockStatus: "in_stock",
    warrantyEn: "Confirm on enquiry",
    warrantyBn: "অনুসন্ধানে নিশ্চিত করুন",
    bmsProtocol: null,
    datasheetUrl: null,
    isVerifiedSpec: false,
    isPublished: true,
    imageUrl: "/images/solar-home.webp",
    specs: [
      {
        labelEn: "Watt Peak [DEMO]",
        labelBn: "ওয়াট পিক [DEMO]",
        value: "585 Wp (Confirm batch flash-test)",
        isVerifiedSpec: false,
      },
      { labelEn: "Cell Type", labelBn: "সেল ধরন", value: "N-Type TOPCon", isVerifiedSpec: false },
    ],
  },
  {
    id: 6,
    slug: "growatt-15kwh-rack-storage-quote",
    sku: "RRLB-DEMO-HV15K",
    category: "battery",
    brand: "Growatt",
    nameEn: "[DEMO] Commercial 15.36 kWh LiFePO4 Rack Bank",
    nameBn: "[DEMO] বাণিজ্যিক 15.36 kWh LiFePO4 র‍্যাক ব্যাংক",
    summaryEn:
      "Modular rack-mounted lithium storage priced per SRO/import batch. Confirm latest duty-adjusted quote on WhatsApp.",
    summaryBn:
      "বাণিজ্যিক মডিউলার র‍্যাক LiFePO4 স্টোরেজ। শুল্ক ও ব্যাচ অনুযায়ী সর্বশেষ দাম হোয়াটসঅ্যাপে নিশ্চিত করুন।",
    voltageNominal: "51.2V",
    capacityAh: 300,
    energyKwh: 15.36,
    powerKw: null,
    priceBdt: null,
    priceUpdatedAt: "2026-12-28",
    requestQuoteOnly: true,
    stockQty: 0,
    stockStatus: "in_stock",
    warrantyEn: "Confirm on enquiry",
    warrantyBn: "অনুসন্ধানে নিশ্চিত করুন",
    bmsProtocol: "CAN / RS485",
    datasheetUrl: null,
    isVerifiedSpec: false,
    isPublished: true,
    imageUrl: "/images/battery-storage.webp",
    specs: [
      {
        labelEn: "Total Energy [DEMO]",
        labelBn: "মোট শক্তি [DEMO]",
        value: "15.36 kWh (3× 5.12 kWh)",
        isVerifiedSpec: false,
      },
      {
        labelEn: "Pricing Mode",
        labelBn: "মূল্য নির্ধারণ",
        value: "Quote-only (import SRO sensitive)",
        isVerifiedSpec: false,
      },
    ],
  },
];

export const MOCK_COMPATIBILITY_RULES: CompatibilityRule[] = [
  {
    id: 1,
    batteryProductId: 1,
    batteryName: "[DEMO] LVTopSun 51.2V 100Ah",
    batteryVoltage: "51.2V",
    inverterProductId: 3,
    inverterName: "[DEMO] Deye 5kW Hybrid (48V)",
    inverterBrand: "Deye",
    protocol: "CAN",
    baudRate: "500 kbps",
    status: "verified",
    cablePinoutNoteEn:
      "[DEMO] Straight Cat6 pin 4-5 (CAN-H/L); select Pylontech/Lithium mode 00 on inverter.",
    cablePinoutNoteBn: "[DEMO] Cat6 পিন ৪-৫ (CAN-H/L); ইনভার্টারে Lithium মোড নির্বাচন করুন।",
    isDemo: true,
  },
  {
    id: 2,
    batteryProductId: 1,
    batteryName: "[DEMO] LVTopSun 51.2V 100Ah",
    batteryVoltage: "51.2V",
    inverterProductId: 7,
    inverterName: "[DEMO] Growatt SPF 5000 ES",
    inverterBrand: "Growatt",
    protocol: "RS485",
    baudRate: "9600 bps",
    status: "conditional",
    cablePinoutNoteEn:
      "[DEMO] Requires inverter firmware check & BMS pinout adapter; verify dip switch 1 ON.",
    cablePinoutNoteBn: "[DEMO] ফার্মওয়্যার ও BMS পিনআউট অ্যাডাপ্টার যাচাই সাপেক্ষে কাজ করে।",
    isDemo: true,
  },
  {
    id: 3,
    batteryProductId: 2,
    batteryName: "[DEMO] 25.6V 100Ah LiFePO4",
    batteryVoltage: "25.6V",
    inverterProductId: 3,
    inverterName: "[DEMO] Deye 5kW Hybrid (48V)",
    inverterBrand: "Deye",
    protocol: "Open-Loop",
    baudRate: "N/A",
    status: "incompatible",
    cablePinoutNoteEn:
      "Voltage mismatch: 25.6V battery cannot connect to a 48V nominal hybrid inverter.",
    cablePinoutNoteBn: "ভোল্টেজ অসামঞ্জস্য: ২৫.৬V ব্যাটারি ৪৮V ইনভার্টারে সংযোগ করা যাবে না।",
    isDemo: true,
  },
  {
    id: 4,
    batteryProductId: 6,
    batteryName: "[DEMO] 15.36 kWh LiFePO4 Rack",
    batteryVoltage: "51.2V",
    inverterProductId: 8,
    inverterName: "[DEMO] Solis S6 8kW Hybrid (LV)",
    inverterBrand: "Solis",
    protocol: "CAN",
    baudRate: "500 kbps",
    status: "untested",
    cablePinoutNoteEn:
      "Confirm exact Solis S6 firmware & BMS protocol sheet on enquiry before commissioning.",
    cablePinoutNoteBn: "কমিশনিংয়ের আগে Solis S6 ফার্মওয়্যার ও BMS তালিকা অনুসন্ধানে নিশ্চিত করুন।",
    isDemo: true,
  },
];
