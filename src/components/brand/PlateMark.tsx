import { useId } from "react";
import { cn } from "@/lib/utils";

interface PlateMarkProps {
  className?: string;
  /** Fill of the plate (a Tailwind fill-* class). */
  plateClassName?: string;
  /** Stroke of the plate's inner ring (a Tailwind stroke-* class). */
  ringClassName?: string;
}

/**
 * The brand mark: a plate with a bite taken out of it. Used by the logo in the
 * header and by the footer, so the circle is the site's shape.
 */
export function PlateMark({
  className,
  plateClassName = "fill-teal",
  ringClassName = "stroke-paper",
}: PlateMarkProps) {
  const maskId = useId();

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("shrink-0", className)}>
      <defs>
        <mask id={maskId}>
          <rect width="32" height="32" fill="white" />
          <circle cx="27.5" cy="6.5" r="5.5" fill="black" />
          <circle cx="30" cy="13" r="3.8" fill="black" />
        </mask>
      </defs>
      <circle cx="16" cy="16" r="14.5" mask={`url(#${maskId})`} className={plateClassName} />
      <circle
        cx="16"
        cy="16"
        r="7.5"
        fill="none"
        strokeWidth="1.5"
        mask={`url(#${maskId})`}
        className={ringClassName}
      />
    </svg>
  );
}
