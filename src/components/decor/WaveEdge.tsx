import { cn } from "@/lib/utils";

interface WaveEdgeProps {
  /**
   * Background utility = the surface above the seam; text utility = the
   * surface the waves are made of (they fill with currentColor).
   */
  className?: string;
  /** Stroke colour of the fine line along the outermost wave (a stroke-* utility). */
  lineClassName?: string;
  /** Hang the waves from the top edge (the header's lower edge) instead of rising into the next section. */
  hanging?: boolean;
}

/*
 * Three layered waves drawn as one long, uneven curve across the width: a
 * shallow dip in the left half, a soft rise, a second dip, and a sweep up
 * into the right corner. The solid layer is the surface itself; the two
 * behind it are see-through and sit a little further out, and a hairline
 * traces the outermost one. Paths fill from the top edge down to the curve;
 * a seam that rises into the next section is the same drawing flipped.
 */
const VIEW_H = 88;
const LAYERS = [
  { d: "M0 42C180 72 380 86 600 78S1010 60 1180 68S1400 66 1440 32V0H0Z", opacity: 0.3 },
  { d: "M0 33C200 60 400 74 620 68S1000 52 1170 60S1390 56 1440 24V0H0Z", opacity: 0.55 },
  { d: "M0 24C220 48 420 62 640 58S990 44 1160 50S1380 46 1440 15V0H0Z", opacity: 1 },
] as const;
const OUTER_LINE = "M0 42C180 72 380 86 600 78S1010 60 1180 68S1400 66 1440 32";

/**
 * The site's one divider, placed only where the surface colour changes.
 * Heights are whole pixels so no hairline shows at the edges. Decorative,
 * so hidden from assistive technology.
 */
export function WaveEdge({ className, lineClassName, hanging = false }: WaveEdgeProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none h-8 md:h-12 lg:h-16", !hanging && "-scale-y-100", className)}
    >
      <svg
        viewBox={`0 0 1440 ${VIEW_H}`}
        preserveAspectRatio="none"
        fill="currentColor"
        className="size-full overflow-visible"
      >
        {LAYERS.map((layer) =>
          hanging ? (
            // The hanging header wave sits over scrolling text, so its pale
            // layers are solid tints (the surface mixed into paper) rather
            // than see-through: same look, nothing shows through.
            <path
              key={layer.d}
              d={layer.d}
              style={{
                fill: `color-mix(in oklab, currentColor ${layer.opacity * 100}%, var(--color-paper))`,
              }}
            />
          ) : (
            <path key={layer.d} d={layer.d} opacity={layer.opacity} />
          ),
        )}
        <path
          d={OUTER_LINE}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.35}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          className={lineClassName}
        />
      </svg>
    </div>
  );
}
