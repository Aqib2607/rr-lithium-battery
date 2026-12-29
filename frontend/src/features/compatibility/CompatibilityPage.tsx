import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Cpu } from "lucide-react";
import { apiClient } from "@/api/client";
import { useLocale } from "@/context/LocaleContext";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { StatusBadge } from "@/components/domain/StatusBadge";
import { EmptyState } from "@/components/layout/StateBlocks";

export function CompatibilityPage() {
  const { locale, t } = useLocale();
  const [brandFilter, setBrandFilter] = useState("all");
  const [protocolFilter, setProtocolFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: rules = [], isLoading } = useQuery({
    queryKey: ["compatibility"],
    queryFn: () => apiClient.getCompatibility(),
  });

  const filtered = rules.filter((r) => {
    if (brandFilter !== "all" && r.inverterBrand !== brandFilter) return false;
    if (protocolFilter !== "all" && r.protocol !== protocolFilter) return false;
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="bg-[#F2F3F0] py-10 sm:py-14">
      <div className="rr-container">
        <EyebrowChip
          label={`${t.common.demoTag} CAN / RS485 Matrix`}
          icon={<Cpu className="h-3 w-3" />}
        />
        <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-tight text-[#0E1B1E] md:text-[44px]">
          {locale === "bn"
            ? "ইনভার্টার × LiFePO4 বিএমএস সামঞ্জস্যতা ম্যাট্রিক্স"
            : "Inverter × LiFePO4 BMS Compatibility Matrix"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4B585A] sm:text-base">
          {locale === "bn"
            ? "কেনার আগে ব্যাটারি ভোল্টেজ, CAN/RS485 প্রোটোকল এবং পিনআউট নোট যাচাই করুন। (নমুনা [DEMO] ডেটা — প্রকৃত ফার্মওয়্যার অনুসন্ধানে নিশ্চিত করুন)"
            : "Check battery voltage, CAN/RS485 protocol, baud rate, and pinout notes before pairing. ([DEMO] sample rows — confirm exact inverter firmware on enquiry.)"}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-[20px] border border-[#DFE3E0] bg-white p-4 sm:grid-cols-3">
          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            aria-label="Filter by inverter brand"
            className="rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2.5 text-sm text-[#0E1B1E]"
          >
            <option value="all">
              {locale === "bn" ? "সব ইনভার্টার ব্র্যান্ড" : "All Inverter Brands"}
            </option>
            <option value="Deye">Deye</option>
            <option value="Growatt">Growatt</option>
            <option value="Solis">Solis</option>
          </select>

          <select
            value={protocolFilter}
            onChange={(e) => setProtocolFilter(e.target.value)}
            aria-label="Filter by protocol"
            className="rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2.5 text-sm text-[#0E1B1E]"
          >
            <option value="all">{locale === "bn" ? "সব প্রোটোকল" : "All Protocols"}</option>
            <option value="CAN">CAN</option>
            <option value="RS485">RS485</option>
            <option value="Open-Loop">Open-Loop</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3 py-2.5 text-sm text-[#0E1B1E]"
          >
            <option value="all">{locale === "bn" ? "সব স্ট্যাটাস" : "All Statuses"}</option>
            <option value="verified">verified</option>
            <option value="conditional">conditional</option>
            <option value="incompatible">incompatible</option>
            <option value="untested">untested</option>
          </select>
        </div>

        <div className="mt-6 space-y-4">
          {isLoading ? (
            <div className="h-40 animate-pulse rounded-[22px] bg-white" />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No matching pairing rules"
              body="Reset filters to view all sample BMS compatibility entries."
              ctaLabel="Reset Filters"
              onReset={() => {
                setBrandFilter("all");
                setProtocolFilter("all");
                setStatusFilter("all");
              }}
            />
          ) : (
            filtered.map((rule) => (
              <div
                key={rule.id}
                className="rounded-[22px] border border-[#DFE3E0] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="rr-mono text-[#4B585A]">
                      {rule.batteryVoltage} · {rule.protocol} ({rule.baudRate})
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-[#0E1B1E]">
                      {rule.batteryName} × {rule.inverterName}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge
                      label={rule.status.toUpperCase()}
                      tone={
                        rule.status === "verified"
                          ? "teal"
                          : rule.status === "incompatible"
                            ? "danger"
                            : "amber"
                      }
                    />
                    <StatusBadge label={t.common.demoTag} tone="neutral" />
                  </div>
                </div>
                <p className="mt-3 rounded-[12px] bg-[#F2F3F0] p-3 text-sm text-[#4B585A]">
                  {locale === "bn" ? rule.cablePinoutNoteBn : rule.cablePinoutNoteEn}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
