import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SplitCTAProps {
  label: string;
  variant?: "lime" | "glass" | "teal" | undefined;
  to?: string | undefined;
  href?: string | undefined;
  external?: boolean | undefined;
  onClick?: (() => void) | undefined;
  type?: "button" | "submit" | undefined;
  disabled?: boolean | undefined;
  loading?: boolean | undefined;
  icon?: ReactNode | undefined;
  className?: string | undefined;
  ariaLabel?: string | undefined;
}

/**
 * Sunvane-inspired Split CTA button with 8px inner dark/lime icon cell.
 * Never nests <button> inside <a>; renders a single interactive element.
 */
export function SplitCTA({
  label,
  variant = "lime",
  to,
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  icon,
  className,
  ariaLabel,
}: SplitCTAProps) {
  const baseClass = cn(
    "group inline-flex items-center justify-between gap-3 rounded-[12px] p-1.5 pl-4 text-sm font-semibold rr-transition-color active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
    variant === "lime" &&
      "bg-[#D6F53B] text-[#0E1B1E] hover:bg-[#c6e62a] focus-visible:outline-[#08505E]",
    variant === "glass" &&
      "border border-white/30 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 focus-visible:outline-[#D6F53B]",
    variant === "teal" &&
      "bg-[#08505E] text-white hover:bg-[#0B6F82] focus-visible:outline-[#08505E]",
    className,
  );

  const iconBoxClass = cn(
    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] rr-transition-transform group-hover:translate-x-0.5",
    variant === "lime" && "bg-[#0E1B1E] text-[#D6F53B]",
    variant === "glass" && "bg-[#D6F53B] text-[#0E1B1E]",
    variant === "teal" && "bg-[#D6F53B] text-[#0E1B1E]",
  );

  const inner = (
    <>
      <span>{label}</span>
      <span className={iconBoxClass} aria-hidden="true">
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          (icon ?? <ArrowUpRight className="h-4 w-4" />)
        )}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClass} aria-label={ariaLabel ?? label}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={baseClass}
        aria-label={ariaLabel ?? label}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={baseClass}
      aria-label={ariaLabel ?? label}
    >
      {inner}
    </button>
  );
}
