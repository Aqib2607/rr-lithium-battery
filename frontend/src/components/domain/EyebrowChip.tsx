import type { ReactNode } from "react";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface EyebrowChipProps {
  label: string;
  dark?: boolean;
  icon?: ReactNode;
  className?: string;
}

export function EyebrowChip({ label, dark = false, icon, className }: EyebrowChipProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium",
        dark
          ? "border-white/25 bg-white/12 text-white/95 backdrop-blur-sm"
          : "border-[#DFE3E0] bg-white text-[#0E1B1E]",
        className,
      )}
    >
      <span
        className="inline-flex h-5 w-5 items-center justify-center rounded-[7px] bg-[#D6F53B] text-[#0E1B1E]"
        aria-hidden="true"
      >
        {icon ?? <Zap className="h-3 w-3" />}
      </span>
      <span>{label}</span>
    </div>
  );
}
