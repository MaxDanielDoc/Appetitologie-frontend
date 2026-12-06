import { cn } from "@/lib/utils";

/** Four marks for the client's evidence levels, strongest (filled) to experience based (dashed). */
export type EvidenceLevel = 0 | 1 | 2 | 3;

export function EvidenceMark({
  level,
  className,
}: {
  level: EvidenceLevel;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-6 shrink-0", className)}
    >
      {level === 0 && (
        <circle
          cx="12"
          cy="12"
          r="9"
          className="fill-tide-600 stroke-tide-600"
          strokeWidth="2"
        />
      )}
      {level === 1 && (
        <>
          <circle
            cx="12"
            cy="12"
            r="9"
            className="fill-none stroke-tide-600"
            strokeWidth="2"
          />
          <path d="M12 3 A9 9 0 0 0 12 21 Z" className="fill-tide-600" />
        </>
      )}
      {level === 2 && (
        <circle
          cx="12"
          cy="12"
          r="9"
          className="fill-none stroke-tide-600"
          strokeWidth="2"
        />
      )}
      {level === 3 && (
        <circle
          cx="12"
          cy="12"
          r="9"
          className="fill-none stroke-tide-600"
          strokeWidth="2"
          strokeDasharray="3.5 3"
        />
      )}
    </svg>
  );
}
