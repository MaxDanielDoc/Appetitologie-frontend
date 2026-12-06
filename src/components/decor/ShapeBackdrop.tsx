import { cn } from "@/lib/utils";

interface ShapeBackdropProps {
  /** Position and size; the box is kept square. */
  className?: string;
  /** Tilt the capsule the other way. */
  mirror?: boolean;
}

/**
 * A thin plate-rim circle crossed by a tilted capsule, teal fading into a
 * faint beet for warmth. Flat and unblurred; sits behind a section's content.
 */
export function ShapeBackdrop({ className, mirror = false }: ShapeBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10 aspect-square", className)}
    >
      <div className="absolute inset-0 rounded-full border border-tide-200" />
      <div
        className={cn(
          "absolute top-1/2 left-1/2 h-[40%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-r from-tide-100/90 via-tide-50/70 to-beet-50",
          mirror ? "rotate-[28deg]" : "-rotate-[28deg]",
        )}
      />
    </div>
  );
}
