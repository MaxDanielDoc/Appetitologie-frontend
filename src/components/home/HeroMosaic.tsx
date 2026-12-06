import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import iceCream from "@/assets/images/upf-ice-cream-cones.jpg";
import lollipops from "@/assets/images/upf-lollipops.jpg";
import cola from "@/assets/images/upf-cola.jpg";
import noodles from "@/assets/images/upf-instant-noodles.jpg";
import { cn } from "@/lib/utils";

/** The four photos of the client's draft collage, in its order (alts: home.hero.images). */
const PHOTOS: readonly StaticImageData[] = [iceCream, lollipops, cola, noodles];

interface HeroMosaicProps {
  alts: readonly string[];
}

/**
 * The hero's picture: the client's collage of processed food (ice cream,
 * lollipops, cola, instant noodles) split into its four photos and set as a
 * staggered mosaic on the plate's rings. The right-hand column drops half a
 * tile so the set reads as a spread, not a grid. The first photo shows at
 * once (a likely LCP element); the other three settle in with the hero.
 */
export function HeroMosaic({ alts }: HeroMosaicProps) {
  return (
    <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[24rem] lg:max-w-[26rem]">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        className="diagram rise absolute -inset-[8%] size-[116%] [--i:2]"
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
          r="44"
          strokeDasharray="1 2.5"
          className="stroke-beet-200"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ul className="relative grid grid-cols-2 gap-3 pb-[10%] sm:gap-4">
        {PHOTOS.map((photo, i) => (
          <li
            key={photo.src}
            style={{ "--i": i + 1 } as CSSProperties}
            className={cn(i > 0 && "rise", i % 2 === 1 && "translate-y-[20%]")}
          >
            <Image
              src={photo}
              alt={alts[i] ?? ""}
              placeholder="blur"
              loading="eager"
              fetchPriority={i === 0 ? "high" : "auto"}
              // Half the mosaic: about 200px at its 26rem cap, under half the
              // phone width below 640px.
              sizes="(min-width: 1024px) 200px, (min-width: 640px) 185px, 45vw"
              className="aspect-square w-full rounded-[1.75rem] object-cover shadow-panel outline outline-1 -outline-offset-1 outline-ink/10"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
