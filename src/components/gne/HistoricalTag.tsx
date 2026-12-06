import { HistoryIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Marks a historical observation (requirement 3.6: Price and Pottenger
 * labelled as historical), in the body face, sentence case, with an icon.
 */
export function HistoricalTag({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border border-beet-200 bg-beet-50 px-2.5 py-0.5 text-[length:var(--text-xs)] text-beet-700",
        className,
      )}
    >
      <HistoryIcon aria-hidden="true" className="size-3.5" />
      {label}
    </span>
  );
}
