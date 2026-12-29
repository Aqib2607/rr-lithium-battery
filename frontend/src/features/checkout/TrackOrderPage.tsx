import { useState, type FormEvent } from "react";
import { PackageCheck, Search } from "lucide-react";
import { apiClient } from "@/api/client";
import type { MockOrderRecord } from "@/api/mocks/orders.mock";
import { useLocale } from "@/context/LocaleContext";
import { formatBDT } from "@/lib/bdt";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { StatusBadge } from "@/components/domain/StatusBadge";

export function TrackOrderPage() {
  const { locale } = useLocale();
  const [orderNo, setOrderNo] = useState("RRLB-2026-0101");
  const [phone, setPhone] = useState("01711000001");
  const [result, setResult] = useState<MockOrderRecord | null>(null);
  const [searched, setSearched] = useState(false);

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    const found = await apiClient.trackOrder(orderNo, phone);
    setResult(found);
    setSearched(true);
  };

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container max-w-2xl">
        <EyebrowChip
          label="Public Masked Lookup [DEMO]"
          icon={<PackageCheck className="h-3 w-3" />}
        />
        <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E]">
          {locale === "bn" ? "অর্ডার স্ট্যাটাস ট্র্যাক করুন" : "Track Order Status"}
        </h1>
        <p className="mt-2 text-sm text-[#4B585A]">
          {locale === "bn"
            ? "নমুনা অর্ডার দেখতে RRLB-2026-0101 এবং 01711000001 দিয়ে খুঁজুন (গোপনীয়তার জন্য ঠিকানা মাস্ক করা থাকে)।"
            : "Try sample RRLB-2026-0101 with 01711000001. Full street addresses remain masked on public lookups."}
        </p>

        <form
          onSubmit={handleLookup}
          className="mt-6 space-y-4 rounded-[22px] border border-[#DFE3E0] bg-white p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0E1B1E]">Order Number</label>
              <input
                type="text"
                value={orderNo}
                onChange={(e) => setOrderNo(e.target.value)}
                className="rr-mono mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E1B1E]">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rr-num mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-[12px] bg-[#08505E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B6F82]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>{locale === "bn" ? "অবস্থা দেখুন" : "Lookup Order"}</span>
          </button>
        </form>

        {searched && (
          <div
            className="mt-6 rounded-[22px] border border-[#DFE3E0] bg-white p-6"
            aria-live="polite"
          >
            {!result ? (
              <p className="text-sm text-[#C2412D]">
                No matching order found for that order number and phone combination.
              </p>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rr-mono font-bold text-[#08505E]">{result.orderNo}</span>
                  <StatusBadge label={result.status} tone="teal" />
                </div>
                <p className="text-sm text-[#4B585A]">
                  Phone (masked): <strong className="rr-num">{result.phoneMasked}</strong> ·
                  District: <strong>{result.district}</strong>
                </p>
                <p className="text-sm text-[#4B585A]">
                  Payment: <strong>{result.paymentMethod}</strong> ({result.paymentStatus}) · Total:{" "}
                  <strong className="rr-num text-[#0E1B1E]">
                    {formatBDT(result.totalBdt, locale)}
                  </strong>
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
