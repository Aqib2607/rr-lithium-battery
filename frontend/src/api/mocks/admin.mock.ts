// TEMPORARY MOCK ADMIN STATE — Replace with Laravel 12 Admin API endpoints in Stage 6 (Step A8).

export interface QuoteLeadRecord {
  id: number;
  name: string;
  phone: string;
  district: string;
  buyerType: string;
  serviceInterest: string;
  monthlyBillBdt: string | null;
  status: "new" | "contacted" | "quoted" | "won" | "closed";
  createdAt: string;
  isDemo: true;
}

export interface AuditLogRecord {
  id: number;
  actor: string;
  role: string;
  action: string;
  entity: string;
  summary: string;
  timestamp: string;
}

export const INITIAL_QUOTE_LEADS: QuoteLeadRecord[] = [
  {
    id: 1,
    name: "Farhan Ahmed [DEMO]",
    phone: "01711-000344",
    district: "Khulna",
    buyerType: "residential",
    serviceInterest: "hybrid_solar",
    monthlyBillBdt: "7500",
    status: "new",
    createdAt: "2026-12-29 10:15 (UTC+6)",
    isDemo: true,
  },
  {
    id: 2,
    name: "Delta Agro Cold Room [DEMO]",
    phone: "01911-000890",
    district: "Satkhira",
    buyerType: "commercial",
    serviceInterest: "on_grid_net_metering",
    monthlyBillBdt: "42000",
    status: "quoted",
    createdAt: "2026-12-28 16:40 (UTC+6)",
    isDemo: true,
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogRecord[] = [
  {
    id: 1,
    actor: "Owner Admin [DEMO]",
    role: "admin",
    action: "catalog.seed_demo",
    entity: "products",
    summary: "Initialized 6 [DEMO] catalog items pending verified owner SKUs",
    timestamp: "2026-12-29 09:00 (UTC+6)",
  },
  {
    id: 2,
    actor: "Owner Admin [DEMO]",
    role: "admin",
    action: "badge.default_lock",
    entity: "brands",
    summary: "Enforced D-05: Authorized Dealer & WZPDCL badges hidden without evidence upload",
    timestamp: "2026-12-29 09:02 (UTC+6)",
  },
];
