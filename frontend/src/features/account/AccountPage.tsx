import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarCheck, FileDown, Heart, LogOut, Package, UserCheck } from "lucide-react";
import { apiClient } from "@/api/client";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { BRAND_INFO } from "@/lib/constants";
import { formatBDT } from "@/lib/bdt";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { StatusBadge } from "@/components/domain/StatusBadge";

export function AccountPage() {
  const { user, role, switchDemoRole, logoutDemo } = useAuth();
  const { locale, localizePath } = useLocale();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<"orders" | "bookings" | "wishlist" | "profile">("orders");
  const [invoiceNotice, setInvoiceNotice] = useState<string | null>(null);
  const [bookingDistrict, setBookingDistrict] = useState("Khulna");
  const [bookingAddress, setBookingAddress] = useState("");
  const [bookingDate, setBookingDate] = useState("2027-01-10");

  const { data } = useQuery({
    queryKey: ["account-data"],
    queryFn: () => apiClient.getAccountData(),
  });

  const wishlistMutation = useMutation({
    mutationFn: (id: number) => apiClient.toggleWishlist(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["account-data"] }),
  });

  const bookingMutation = useMutation({
    mutationFn: () =>
      apiClient.createBooking({
        name: user?.name ?? "Guest [DEMO]",
        phone: user?.phone ?? "01711-000001",
        district: bookingDistrict,
        areaAddress: bookingAddress || "Shonadanga R/A",
        propertyType: "residential",
        serviceType: "hybrid",
        preferredDate: bookingDate,
      }),
    onSuccess: () => {
      setBookingAddress("");
      void queryClient.invalidateQueries({ queryKey: ["account-data"] });
    },
  });

  if (!user) {
    return (
      <div className="bg-[#F2F3F0] py-16">
        <div className="rr-container max-w-lg rounded-[24px] border border-[#DFE3E0] bg-white p-8 text-center">
          <EyebrowChip label="DEMO MODE" />
          <h1 className="mt-4 text-2xl font-semibold text-[#0E1B1E]">Signed out (Visitor)</h1>
          <p className="mt-2 text-sm text-[#4B585A]">
            Switch to a demo customer or admin session to preview Orders, Bookings, and Wishlist.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => switchDemoRole("customer")}
              className="rounded-[12px] bg-[#D6F53B] px-4 py-2.5 text-sm font-semibold text-[#0E1B1E]"
            >
              Demo Customer
            </button>
            <Link
              to="/login"
              className="rounded-[12px] bg-[#08505E] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Open Login Switcher
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    bookingMutation.mutate();
  };

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[#DFE3E0] bg-white p-5 sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <StatusBadge label={`DEMO MODE · ${role.toUpperCase()}`} tone="lime" />
            </div>
            <h1 className="mt-2 text-2xl font-semibold text-[#0E1B1E]">{user.name}</h1>
            <p className="text-xs text-[#4B585A]">
              {user.email} · {user.district}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(role === "admin" || role === "staff") && (
              <Link
                to="/admin"
                className="rounded-[12px] bg-[#08505E] px-4 py-2 text-xs font-semibold text-white"
              >
                Open Admin CMS
              </Link>
            )}
            <button
              type="button"
              onClick={logoutDemo}
              className="inline-flex items-center gap-1.5 rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2 text-xs font-semibold text-[#C2412D]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign out (Demo)</span>
            </button>
          </div>
        </div>

        {/* Account Tabs */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist">
          {(
            [
              { id: "orders", label: "Orders", icon: Package },
              { id: "bookings", label: "Site Visits", icon: CalendarCheck },
              { id: "wishlist", label: "Wishlist", icon: Heart },
              { id: "profile", label: "Profile & Demo Role", icon: UserCheck },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-[12px] px-4 py-2.5 text-sm font-semibold rr-transition-color ${
                  tab === item.id
                    ? "bg-[#08505E] text-white"
                    : "border border-[#DFE3E0] bg-white text-[#0E1B1E]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          {tab === "orders" && (
            <div className="space-y-4">
              {invoiceNotice && (
                <div
                  role="status"
                  className="rounded-[14px] border border-[#08505E]/25 bg-white p-3.5 text-xs text-[#08505E]"
                >
                  {invoiceNotice}
                </div>
              )}
              {(data?.orders ?? []).map((order) => (
                <div
                  key={order.id}
                  className="rounded-[20px] border border-[#DFE3E0] bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="rr-mono font-bold text-[#08505E]">{order.orderNo}</span>
                      <p className="text-xs text-[#4B585A]">{order.createdAt}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge label={order.status} tone="teal" />
                      <StatusBadge
                        label={order.paymentStatus}
                        tone={order.paymentStatus === "verified" ? "lime" : "amber"}
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFE3E0] pt-4 text-sm">
                    <span>
                      Total: <strong className="rr-num">{formatBDT(order.totalBdt, locale)}</strong>{" "}
                      ({order.paymentMethod})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setInvoiceNotice(
                          `Mock Bengali/EN mPDF Invoice triggered for ${order.orderNo} (backend mPDF endpoint wired in Stage 6 Step A1/A7).`,
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-1.5 text-xs font-semibold text-[#0E1B1E] hover:bg-white"
                    >
                      <FileDown className="h-3.5 w-3.5 text-[#08505E]" aria-hidden="true" />
                      <span>Download Invoice (Mock PDF)</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "bookings" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleBookingSubmit}
                className="space-y-4 rounded-[22px] border border-[#DFE3E0] bg-white p-6 lg:col-span-5"
              >
                <h2 className="text-lg font-semibold text-[#0E1B1E]">Request Site Visit [DEMO]</h2>
                <div>
                  <label className="block text-xs font-semibold text-[#0E1B1E]">District</label>
                  <select
                    value={bookingDistrict}
                    onChange={(e) => setBookingDistrict(e.target.value)}
                    className="mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2 text-sm"
                  >
                    {BRAND_INFO.serviceDistricts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0E1B1E]">Area / Road</label>
                  <input
                    type="text"
                    required
                    value={bookingAddress}
                    onChange={(e) => setBookingAddress(e.target.value)}
                    placeholder="e.g. Sonadanga R/A Road 4"
                    className="mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0E1B1E]">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="mt-1 w-full rounded-[10px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-[12px] bg-[#D6F53B] px-4 py-2.5 text-sm font-semibold text-[#0E1B1E]"
                >
                  Submit Booking Request
                </button>
              </form>

              <div className="space-y-3 lg:col-span-7">
                {(data?.bookings ?? []).map((b) => (
                  <div key={b.id} className="rounded-[20px] border border-[#DFE3E0] bg-white p-5">
                    <div className="flex items-center justify-between">
                      <span className="rr-mono font-bold text-[#08505E]">{b.bookingNo}</span>
                      <StatusBadge label={b.status} tone="teal" />
                    </div>
                    <p className="mt-2 text-sm font-medium text-[#0E1B1E]">
                      {b.district} — {b.areaAddress}
                    </p>
                    <p className="mt-1 text-xs text-[#4B585A]">
                      Preferred date: {b.preferredDate} · {b.technicianNote ?? "Pending review"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "wishlist" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {(data?.wishlist ?? []).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-[18px] border border-[#DFE3E0] bg-white p-4"
                >
                  <div>
                    <p className="rr-mono text-[#4B585A]">{item.sku}</p>
                    <Link
                      to={localizePath(`/products/${item.slug}`)}
                      className="font-semibold text-[#0E1B1E] hover:text-[#08505E]"
                    >
                      {locale === "bn" ? item.nameBn : item.nameEn}
                    </Link>
                    <p className="rr-num mt-1 text-sm font-bold text-[#08505E]">
                      {formatBDT(item.priceBdt, locale)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => wishlistMutation.mutate(item.id)}
                    className="rounded-[10px] border border-[#DFE3E0] px-3 py-1.5 text-xs font-semibold text-[#C2412D]"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "profile" && (
            <div className="max-w-xl rounded-[22px] border border-[#DFE3E0] bg-white p-6">
              <h2 className="text-lg font-semibold text-[#0E1B1E]">Demo Role Switcher</h2>
              <p className="mt-1 text-xs text-[#4B585A]">
                Switch roles to inspect Customer vs Staff vs Owner Admin CMS UI states.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(["customer", "staff", "admin"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => switchDemoRole(r)}
                    className={`rounded-[12px] px-4 py-2 text-xs font-semibold uppercase ${
                      role === r
                        ? "bg-[#D6F53B] text-[#0E1B1E]"
                        : "border border-[#DFE3E0] bg-[#F2F3F0] text-[#0E1B1E]"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
