import { AlertTriangle, PackageSearch, RefreshCw } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { SplitCTA } from "@/components/domain/SplitCTA";

export function LoadingSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-[22px] border border-[#DFE3E0] bg-white p-4"
        >
          <div className="aspect-[4/3] w-full animate-pulse rounded-[14px] bg-[#E5E8E3]" />
          <div className="mt-4 h-4 w-24 animate-pulse rounded bg-[#E5E8E3]" />
          <div className="mt-2 h-6 w-3/4 animate-pulse rounded bg-[#E5E8E3]" />
          <div className="mt-3 h-4 w-full animate-pulse rounded bg-[#E5E8E3]" />
          <div className="mt-5 flex justify-between">
            <div className="h-8 w-28 animate-pulse rounded-lg bg-[#E5E8E3]" />
            <div className="h-8 w-24 animate-pulse rounded-lg bg-[#E5E8E3]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  body,
  ctaLabel,
  onReset,
  ctaTo,
}: {
  title: string;
  body: string;
  ctaLabel?: string;
  onReset?: () => void;
  ctaTo?: string;
}) {
  return (
    <div className="rounded-[22px] border border-[#DFE3E0] bg-white px-6 py-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F3F0] text-[#08505E]">
        <PackageSearch className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-[#0E1B1E]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#4B585A]">{body}</p>
      {ctaLabel && (onReset || ctaTo) && (
        <div className="mt-6 flex justify-center">
          <SplitCTA label={ctaLabel} onClick={onReset} to={ctaTo} variant="teal" />
        </div>
      )}
    </div>
  );
}

export function ErrorBanner({
  message,
  requestId,
  onRetry,
}: {
  message: string;
  requestId?: string | undefined;
  onRetry?: () => void;
}) {
  const { t } = useLocale();
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-[16px] border border-[#C2412D]/35 bg-[#C2412D]/8 p-4 text-sm text-[#0E1B1E] sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C2412D]" aria-hidden="true" />
        <div>
          <p className="font-semibold text-[#C2412D]">{t.common.errorTitle}</p>
          <p className="mt-0.5 text-[#0E1B1E]">{message}</p>
          {requestId && <p className="rr-mono mt-1 text-[#4B585A]">request_id: {requestId}</p>}
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[12px] border border-[#C2412D]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#C2412D] hover:bg-[#C2412D]/10"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          {t.common.retry}
        </button>
      )}
    </div>
  );
}
