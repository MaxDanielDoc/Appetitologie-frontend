import type { CSSProperties } from "react";
import Image from "next/image";
import pyramid from "@/assets/images/food-pyramid-four-shelves.jpg";
import type { RecommendationsContent } from "@/content/recommendations";
import { cn } from "@/lib/utils";

/** Colour of each shelf's marker, top (avoid) to bottom (plenty). */
const MARKERS = ["bg-beet-400", "bg-beet-200", "bg-tide-400", "bg-tide-200"] as const;

/**
 * The client's food pyramid. The picture holds no text (it serves every
 * language); the four labels are real text, level with their shelves from
 * 1024px and listed below the picture on smaller screens. Pointing at a label
 * dims the other shelves (globals.css, food pyramid).
 */
export function FoodPyramid({ content }: { content: RecommendationsContent["pyramid"] }) {
  return (
    <section aria-labelledby="pyramid-title" className="container pb-[var(--section-gap)]">
      <h2 id="pyramid-title" className="sr-only">
        {content.title}
      </h2>
      <div className="pyramid overflow-hidden rounded-panel bg-field-deep text-paper shadow-panel lg:grid lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]">
        <div className="relative lg:order-2">
          <Image
            src={pyramid}
            alt={content.imageAlt}
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            // The container minus the label column from 1024px, the container below.
            sizes="(min-width: 1440px) 832px, (min-width: 1280px) calc(100vw - 608px), (min-width: 1024px) calc(100vw - 432px), 100vw"
            className="w-full"
          />
          <div aria-hidden="true" className="pyramid-rows pointer-events-none absolute inset-0 grid">
            {content.tiers.map((t) => (
              <span key={t.title} className="pyramid-shade bg-field-deep" />
            ))}
          </div>
        </div>
        <ol className="pyramid-rows grid divide-y divide-tide-800 lg:order-1">
          {content.tiers.map((t, i) => (
            <li
              key={t.title}
              style={{ "--i": content.tiers.length - i } as CSSProperties}
              className="rise flex gap-4 p-5 transition-colors sm:px-8 lg:items-center lg:p-6 xl:px-10 lg:hover:bg-tide-800"
            >
              <span aria-hidden="true" className={cn("w-1.5 shrink-0 self-stretch rounded-full", MARKERS[i])} />
              <div>
                <h3 className="text-paper">{t.title}</h3>
                <p className="mt-1.5 text-tide-100 xl:text-[length:var(--text-lg)] xl:leading-snug">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
