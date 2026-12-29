import { cn } from "@/lib/utils";

export type BadgeTone = "teal" | "lime" | "neutral" | "amber" | "danger";

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

export function StatusBadge({ label, tone = "neutral", className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tone === "teal" && "border-[#08505E]/20 bg-[#08505E]/10 text-[#08505E]",
        tone === "lime" && "border-[#0E1B1E]/15 bg-[#D6F53B] text-[#0E1B1E]",
        tone === "neutral" && "border-[#DFE3E0] bg-[#F2F3F0] text-[#4B585A]",
        tone === "amber" && "border-amber-300 bg-amber-50 text-amber-900",
        tone === "danger" && "border-[#C2412D]/30 bg-[#C2412D]/10 text-[#C2412D]",
        className,
      )}
    >
      {label}
    </span>
  );
}
