import { cn } from "@/lib/utils";

/**
 * Two concentric rings, the rim of the brand's plate, set large and clipped
 * at a panel's corner. Colour comes from the text utility in className.
 */
export function PlateRings({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
    >
      <circle cx="100" cy="100" r="98" vectorEffect="non-scaling-stroke" />
      <circle cx="100" cy="100" r="66" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
