import Image from "next/image";
import heroPhoto from "@/assets/images/hero-plate-of-industrial-sweets.jpg";

interface HeroImageProps {
  alt: string;
}

/**
 * The hero's picture: a plate overloaded with industrial sweets (generated
 * for the site; replace with Dr. Max's own collage when it arrives), cut to
 * a circle like the brand's plate and ringed like the plate chart below.
 * It is the likely LCP element on desktop, so it loads eagerly at high
 * priority and does not fade in; only the rings settle on load.
 */
export function HeroImage({ alt }: HeroImageProps) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-[34rem]">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        className="diagram rise absolute inset-0 size-full [--i:2]"
      >
        <circle
          cx="50"
          cy="50"
          r="49"
          className="stroke-tide-200"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="50"
          cy="50"
          r="45.5"
          strokeDasharray="1 2.5"
          className="stroke-beet-200"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <Image
        src={heroPhoto}
        alt={alt}
        placeholder="blur"
        loading="eager"
        fetchPriority="high"
        // About 84% of the hero column: 440px at the 1440px cap, ~31vw from
        // 1024px, at most 296px (22rem × 0.84) below that.
        sizes="(min-width: 1440px) 440px, (min-width: 1024px) 31vw, 296px"
        className="absolute inset-[8%] size-[84%] rounded-full object-cover shadow-panel outline outline-1 -outline-offset-1 outline-ink/10"
      />
    </div>
  );
}
