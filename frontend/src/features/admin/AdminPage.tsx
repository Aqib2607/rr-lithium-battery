import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  BadgeCheck,
  BatteryCharging,
  CalendarCheck,
  Cpu,
  FileText,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  MapPin,
  Menu,
  MessageSquareQuote,
  Package,
  PlaySquare,
  Plus,
  Search,
  Settings,
  ShieldAlert,
  ShoppingCart,
  Upload,
  Wrench,
  X,
} from "lucide-react";
import { apiClient, ApiClientError } from "@/api/client";
import { useAuth } from "@/context/AuthContext";
import { formatBDT } from "@/lib/bdt";
import { StatusBadge } from "@/components/domain/StatusBadge";
import { ErrorBanner } from "@/components/layout/StateBlocks";

export const ADMIN_SECTIONS = [
  { id: "overview", label: "Overview KPIs", to: "/admin", icon: LayoutDashboard },
  { id: "orders", label: "Orders & TrxID", to: "/admin/orders", icon: ShoppingCart },
  { id: "products", label: "Products & SKUs", to: "/admin/products", icon: Package },
  { id: "brands", label: "Brands & Badges", to: "/admin/brands", icon: BadgeCheck },
  { id: "compatibility", label: "Compatibility", to: "/admin/compatibility", icon: Cpu },
  { id: "services", label: "Solutions", to: "/admin/services", icon: BatteryCharging },
  { id: "projects", label: "Projects", to: "/admin/projects", icon: FolderKanban },
  { id: "reels", label: "Facebook Reels", to: "/admin/reels", icon: PlaySquare },
  {
    id: "testimonials",
    label: "Testimonials",
    to: "/admin/testimonials",
    icon: MessageSquareQuote,
  },
  { id: "faqs", label: "FAQs", to: "/admin/faqs", icon: HelpCircle },
  { id: "bookings", label: "Site Bookings", to: "/admin/bookings", icon: CalendarCheck },
  { id: "leads", label: "Quote Leads", to: "/admin/leads", icon: Wrench },
  { id: "delivery-zones", label: "Delivery Zones", to: "/admin/delivery-zones", icon: MapPin },
  { id: "settings", label: "Site Settings", to: "/admin/settings", icon: Settings },
  { id: "audit-logs", label: "Audit Logs", to: "/admin/audit-logs", icon: FileText },
] as const;

export function AdminPage({ section = "overview" }: { section?: string }) {
  const { role, switchDemoRole } = useAuth();
  const queryClient = useQueryClient();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [actionError, setActionError] = useState<{ message: string; requestId?: string } | null>(
    null,
  );
  const [newSku, setNewSku] = useState("");
  const [newNameEn, setNewNameEn] = useState("");
  const [newNameBn, setNewNameBn] = useState("");
  const [newPrice, setNewPrice] = useState("95000");
  const [newQuoteOnly, setNewQuoteOnly] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-snapshot"],
    queryFn: () => apiClient.getAdminSnapshot(),
  });

  const verifyOrderMutation = useMutation({
    mutationFn: ({ id, action }: { id: number; action: "approve" | "reject" }) =>
      apiClient.adminVerifyOrderPayment(id, action),
    onSuccess: () => {
      setActionError(null);
      void queryClient.invalidateQueries({ queryKey: ["admin-snapshot"] });
    },
    onError: (err) => {
      if (err instanceof ApiClientError) {
        setActionError({
          message: err.envelope.error.message,
          requestId: err.envelope.error.request_id,
        });
      }
    },
  });

  const toggleBadgeMutation = useMutation({
    mutationFn: ({ id, next }: { id: number; next: boolean }) =>
      apiClient.adminToggleBrandBadge(id, next),
    onSuccess: () => {
      setActionError(null);
      void queryClient.invalidateQueries({ queryKey: ["admin-snapshot"] });
    },
    onError: (err) => {
      if (err instanceof ApiClientError) {
        setActionError({
          message: err.envelope.error.message,
          requestId: err.envelope.error.request_id,
        });
      }
    },
  });

  const attachEvidenceMutation = useMutation({
    mutationFn: (brandId: number) =>
      apiClient.adminAttachBrandEvidence(brandId, "demo-authorization-letter.pdf"),
    onSuccess: () => {
      setActionError(null);
      void queryClient.invalidateQueries({ queryKey: ["admin-snapshot"] });
    },
  });

  const addProductMutation = useMutation({
    mutationFn: () =>
      apiClient.adminAddProduct({
        sku: newSku || `RRLB-DEMO-${Date.now().toString().slice(-4)}`,
        nameEn: newNameEn || "51.2V 200Ah LiFePO4 Rack",
        nameBn: newNameBn || "51.2V 200Ah LiFePO4 র‍্যাক",
        brand: "LVTopSun",
        category: "battery",
        priceBdt: Number(newPrice) || 95000,
        requestQuoteOnly: newQuoteOnly,
        stockQty: 5,
        energyKwh: 10.24,
      }),
    onSuccess: () => {
      setNewSku("");
      setNewNameEn("");
      setNewNameBn("");
      void queryClient.invalidateQueries({ queryKey: ["admin-snapshot"] });
    },
  });

  if (role === "visitor" || role === "customer") {
    return (
      <div className="flex min-h-[85vh] items-center justify-center bg-[#F2F3F0] p-4">
        <div className="max-w-md rounded-[24px] border border-[#DFE3E0] bg-white p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-[#C2412D]" aria-hidden="true" />
          <h1 className="mt-4 text-xl font-semibold text-[#0E1B1E]">
            Admin CMS Preview Restricted (403 Simulation)
          </h1>
          <p className="mt-2 text-sm text-[#4B585A]">
            You are currently in <strong>{role}</strong> demo mode. Switch to{" "}
            <strong>Owner Admin [DEMO]</strong> to inspect the CMS shell.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => switchDemoRole("admin")}
              className="rounded-[12px] bg-[#D6F53B] px-4 py-2.5 text-sm font-semibold text-[#0E1B1E]"
            >
              Switch to Demo Admin
            </button>
            <Link
              to="/"
              className="rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-4 py-2.5 text-sm font-semibold text-[#0E1B1E]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pendingTrxCount =
    data?.orders.filter((o) => o.paymentStatus === "pending_verification").length ?? 0;
  const lowStockCount =
    data?.products.filter((p) => p.stockStatus === "low_stock" || p.stockQty <= 3).length ?? 0;

  const handleAddProduct = (e: FormEvent) => {
    e.preventDefault();
    addProductMutation.mutate();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4 text-white">
      <div>
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D6F53B] bg-[#0B6F82] text-xs font-bold">
              RR
            </span>
            <span>Admin CMS</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Admin sections" className="mt-4 space-y-1">
          {ADMIN_SECTIONS.map((item) => {
            const Icon = item.icon;
            const isActive = section === item.id;
            const linkClass = `flex items-center gap-2.5 rounded-[12px] px-3 py-2 text-xs font-semibold rr-transition-color ${
              isActive
                ? "bg-[#D6F53B] text-[#0E1B1E]"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`;
            if (item.id === "overview") {
              return (
                <Link
                  key={item.id}
                  to="/admin"
                  onClick={() => setSidebarOpen(false)}
                  className={linkClass}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            }
            return (
              <Link
                key={item.id}
                to="/admin/$section"
                params={{ section: item.id }}
                onClick={() => setSidebarOpen(false)}
                className={linkClass}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 border-t border-white/15 pt-4">
        <Link
          to="/"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-[12px] border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Storefront</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F2F3F0]">
      {/* Fixed #08505E Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 bg-[#08505E] lg:block">{sidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/50 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <aside className="h-full w-64 overflow-y-auto bg-[#08505E]">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content */}
      <div className="min-w-0 flex-1 p-4 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE3E0] pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="rr-mono text-[#08505E]">ADMIN CMS SHELL [MOCK]</p>
              <h1 className="text-xl font-semibold text-[#0E1B1E] sm:text-2xl">
                {ADMIN_SECTIONS.find((s) => s.id === section)?.label ?? "Admin Module"}
              </h1>
            </div>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4B585A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter table rows..."
              className="w-full rounded-[12px] border border-[#DFE3E0] bg-white py-2 pr-3 pl-9 text-sm"
            />
          </div>
        </div>

        {actionError && (
          <div className="mt-4">
            <ErrorBanner message={actionError.message} requestId={actionError.requestId} />
          </div>
        )}

        {isLoading || !data ? (
          <div className="mt-6 h-48 animate-pulse rounded-[20px] bg-white" />
        ) : (
          <div className="mt-6 space-y-6">
            {/* Overview KPIs */}
            {section === "overview" && (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-[20px] border border-[#DFE3E0] bg-white p-5">
                    <p className="text-xs font-medium text-[#4B585A]">New Quote Leads</p>
                    <p className="rr-num mt-2 text-3xl font-bold text-[#08505E]">
                      {data.leads.filter((l) => l.status === "new").length}
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-[#DFE3E0] bg-white p-5">
                    <p className="text-xs font-medium text-[#4B585A]">Awaiting TrxID Verify</p>
                    <p className="rr-num mt-2 text-3xl font-bold text-[#C2412D]">
                      {pendingTrxCount}
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-[#DFE3E0] bg-white p-5">
                    <p className="text-xs font-medium text-[#4B585A]">Pending Bookings</p>
                    <p className="rr-num mt-2 text-3xl font-bold text-[#08505E]">
                      {data.bookings.length}
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-[#DFE3E0] bg-white p-5">
                    <p className="text-xs font-medium text-[#4B585A]">Low Stock SKUs</p>
                    <p className="rr-num mt-2 text-3xl font-bold text-[#0E1B1E]">{lowStockCount}</p>
                  </div>
                </div>

                <div className="rounded-[20px] border border-[#DFE3E0] bg-white p-6">
                  <h2 className="text-lg font-semibold text-[#0E1B1E]">
                    14 Self-Serve CMS Modules Ready for Stage 6 Wiring
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {ADMIN_SECTIONS.slice(1).map((mod) => (
                      <Link
                        key={mod.id}
                        to="/admin/$section"
                        params={{ section: mod.id }}
                        className="rounded-[14px] border border-[#DFE3E0] bg-[#F2F3F0] p-3 text-xs font-semibold text-[#0E1B1E] hover:border-[#08505E] hover:bg-white"
                      >
                        {mod.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Orders & TrxID Verify/Reject */}
            {section === "orders" && (
              <div className="overflow-x-auto rounded-[20px] border border-[#DFE3E0] bg-white">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="border-b border-[#DFE3E0] bg-[#F2F3F0] text-xs text-[#4B585A]">
                    <tr>
                      <th className="p-4">Order</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Method / TrxID</th>
                      <th className="p-4">Total</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DFE3E0]">
                    {data.orders
                      .filter(
                        (o) =>
                          !search ||
                          o.orderNo.toLowerCase().includes(search.toLowerCase()) ||
                          o.customerName.toLowerCase().includes(search.toLowerCase()),
                      )
                      .map((o) => (
                        <tr key={o.id}>
                          <td className="rr-mono p-4 font-semibold text-[#08505E]">{o.orderNo}</td>
                          <td className="p-4">
                            {o.customerName}
                            <span className="block text-xs text-[#4B585A]">{o.district}</span>
                          </td>
                          <td className="p-4">
                            {o.paymentMethod}
                            {o.trxId && (
                              <span className="rr-mono block text-xs text-[#08505E]">
                                TrxID: {o.trxId}
                              </span>
                            )}
                          </td>
                          <td className="rr-num p-4 font-semibold">
                            {formatBDT(o.totalBdt, "en")}
                          </td>
                          <td className="p-4">
                            <StatusBadge
                              label={o.paymentStatus}
                              tone={
                                o.paymentStatus === "verified"
                                  ? "teal"
                                  : o.paymentStatus === "rejected"
                                    ? "danger"
                                    : "amber"
                              }
                            />
                          </td>
                          <td className="p-4">
                            {o.paymentStatus === "pending_verification" && (
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    verifyOrderMutation.mutate({ id: o.id, action: "approve" })
                                  }
                                  className="rounded-lg bg-[#D6F53B] px-2.5 py-1 text-xs font-semibold text-[#0E1B1E]"
                                >
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    verifyOrderMutation.mutate({ id: o.id, action: "reject" })
                                  }
                                  className="rounded-lg border border-[#C2412D]/40 px-2.5 py-1 text-xs font-semibold text-[#C2412D]"
                                >
                                  Reject
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Products CRUD preview */}
            {section === "products" && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddProduct}
                  className="grid grid-cols-1 gap-3 rounded-[20px] border border-[#DFE3E0] bg-white p-5 sm:grid-cols-6"
                >
                  <input
                    type="text"
                    placeholder="SKU (e.g. RRLB-512200)"
                    value={newSku}
                    onChange={(e) => setNewSku(e.target.value)}
                    className="rr-mono rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2"
                  />
                  <input
                    type="text"
                    placeholder="EN Name"
                    value={newNameEn}
                    onChange={(e) => setNewNameEn(e.target.value)}
                    className="rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2 text-sm sm:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="BN Name"
                    value={newNameBn}
                    onChange={(e) => setNewNameBn(e.target.value)}
                    className="rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="BDT Price"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="rr-num rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2 text-sm"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={newQuoteOnly}
                        onChange={(e) => setNewQuoteOnly(e.target.checked)}
                      />
                      Quote-only
                    </label>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-[10px] bg-[#08505E] px-3 py-2 text-xs font-semibold text-white"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>
                </form>

                <div className="overflow-x-auto rounded-[20px] border border-[#DFE3E0] bg-white">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="border-b border-[#DFE3E0] bg-[#F2F3F0] text-xs text-[#4B585A]">
                      <tr>
                        <th className="p-4">SKU</th>
                        <th className="p-4">Product</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Stock</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFE3E0]">
                      {data.products
                        .filter(
                          (p) =>
                            !search ||
                            p.nameEn.toLowerCase().includes(search.toLowerCase()) ||
                            p.sku.toLowerCase().includes(search.toLowerCase()),
                        )
                        .map((p) => (
                          <tr key={p.id}>
                            <td className="rr-mono p-4">{p.sku}</td>
                            <td className="p-4 font-medium">{p.nameEn}</td>
                            <td className="rr-num p-4">
                              {p.requestQuoteOnly ? "Quote-only" : formatBDT(p.priceBdt, "en")}
                            </td>
                            <td className="p-4">
                              <StatusBadge
                                label={`${p.stockQty} (${p.stockStatus})`}
                                tone={p.stockQty > 3 ? "teal" : "amber"}
                              />
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Brands & Badges — Enforces D-05 evidence upload gate */}
            {section === "brands" && (
              <div className="space-y-4">
                <div className="rounded-[16px] border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900">
                  <strong>D-05 Verification Gate:</strong> Trying to enable{" "}
                  <code>Authorized Dealer</code> without attaching an evidence PDF returns a{" "}
                  <code>422 EVIDENCE_REQUIRED</code> error.
                </div>
                <div className="overflow-x-auto rounded-[20px] border border-[#DFE3E0] bg-white">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="border-b border-[#DFE3E0] bg-[#F2F3F0] text-xs text-[#4B585A]">
                      <tr>
                        <th className="p-4">Brand</th>
                        <th className="p-4">Evidence Doc</th>
                        <th className="p-4">Authorized Badge</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFE3E0]">
                      {data.brands.map((b) => (
                        <tr key={b.id}>
                          <td className="p-4 font-semibold">{b.name}</td>
                          <td className="p-4">
                            {b.evidenceDocumentUrl ? (
                              <span className="rr-mono text-xs text-[#08505E]">
                                {b.evidenceDocumentUrl}
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => attachEvidenceMutation.mutate(b.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-1.5 text-xs font-semibold text-[#0E1B1E]"
                              >
                                <Upload className="h-3.5 w-3.5" /> Attach Mock Evidence PDF
                              </button>
                            )}
                          </td>
                          <td className="p-4">
                            <button
                              type="button"
                              onClick={() =>
                                toggleBadgeMutation.mutate({
                                  id: b.id,
                                  next: !b.isAuthorizedBadge,
                                })
                              }
                              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                                b.isAuthorizedBadge
                                  ? "bg-[#D6F53B] text-[#0E1B1E]"
                                  : "border border-[#DFE3E0] bg-[#F2F3F0] text-[#4B585A]"
                              }`}
                            >
                              {b.isAuthorizedBadge
                                ? "Authorized ON"
                                : "Hidden (Click to Test Gate)"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Remaining 11 CMS modules rendered cleanly from typed mock state */}
            {section !== "overview" &&
              section !== "orders" &&
              section !== "products" &&
              section !== "brands" && (
                <div className="rounded-[20px] border border-[#DFE3E0] bg-white p-6">
                  <div className="flex items-center justify-between border-b border-[#DFE3E0] pb-4">
                    <h2 className="text-lg font-semibold text-[#0E1B1E]">
                      {ADMIN_SECTIONS.find((s) => s.id === section)?.label} Records [DEMO]
                    </h2>
                    <StatusBadge label="Mock Adapter Active" tone="amber" />
                  </div>
                  <div className="mt-4 space-y-2.5 text-sm">
                    {section === "compatibility" &&
                      data.compatibility.map((r) => (
                        <div
                          key={r.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          <strong>
                            {r.batteryName} × {r.inverterName}
                          </strong>{" "}
                          — {r.protocol} ({r.status})
                        </div>
                      ))}
                    {section === "services" &&
                      data.solutions.map((s) => (
                        <div
                          key={s.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          {s.num}. {s.titleEn} / {s.titleBn}
                        </div>
                      ))}
                    {section === "projects" &&
                      data.projects.map((p) => (
                        <div
                          key={p.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          {p.titleEn} ({p.districtEn})
                        </div>
                      ))}
                    {section === "reels" &&
                      data.reels.map((r) => (
                        <div
                          key={r.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          {r.titleEn} — {r.durationLabel}
                        </div>
                      ))}
                    {section === "testimonials" &&
                      data.testimonials.map((tItem) => (
                        <div
                          key={tItem.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          <strong>{tItem.authorEn}</strong> ({tItem.consentFlag}): {tItem.quoteEn}
                        </div>
                      ))}
                    {section === "faqs" &&
                      data.faqs.map((f) => (
                        <div
                          key={f.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          {f.questionEn}
                        </div>
                      ))}
                    {section === "bookings" &&
                      data.bookings.map((b) => (
                        <div
                          key={b.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          {b.bookingNo} · {b.name} ({b.district}) — {b.preferredDate} [{b.status}]
                        </div>
                      ))}
                    {section === "leads" &&
                      data.leads.map((l) => (
                        <div
                          key={l.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          {l.name} ({l.phone}, {l.district}) — {l.serviceInterest} [{l.status}]
                        </div>
                      ))}
                    {section === "delivery-zones" &&
                      data.deliveryZones.map((z) => (
                        <div
                          key={z.id}
                          className="flex justify-between rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          <span>
                            {z.districtEn} / {z.districtBn}
                          </span>
                          <span className="rr-num font-semibold">
                            {z.isQuoteOnly ? "Quote only" : formatBDT(z.feeBdt, "en")}
                          </span>
                        </div>
                      ))}
                    {section === "settings" && (
                      <div className="space-y-2 text-sm text-[#4B585A]">
                        <p>
                          WhatsApp Digits: <code>8801615920367</code>
                        </p>
                        <p>Calculator Constants: DoD 0.85 · Eff 0.90 · PSH 4.5 · Derate 0.75</p>
                        <p>Provisional Defaults: D-01, D-04, D-05, D-06, D-07b active</p>
                      </div>
                    )}
                    {section === "audit-logs" &&
                      data.auditLogs.map((log) => (
                        <div
                          key={log.id}
                          className="rounded-xl border border-[#DFE3E0] bg-[#F2F3F0] p-3"
                        >
                          <span className="rr-mono text-[#08505E]">{log.action}</span> ·{" "}
                          <strong>{log.entity}</strong> — {log.summary} ({log.timestamp})
                        </div>
                      ))}
                  </div>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
}
