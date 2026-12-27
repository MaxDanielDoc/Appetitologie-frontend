import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpIcon } from "lucide-react";
import bmj from "@/assets/images/bmj-visual-abstract-upf.jpg";
import ratsNatural from "@/assets/images/rats-fed-natural-food.png";
import ratsProcessed from "@/assets/images/rats-fed-processed-food.png";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { HistoricalTag } from "@/components/gne/HistoricalTag";
import { SourceCite } from "@/components/gne/SourceCite";
import { RichText } from "@/components/shared/RichText";
import { STUDIES_ANCHOR } from "@/config/recommendations";
import type { GneContent } from "@/content/gne";
import type { RecommendationsContent } from "@/content/recommendations";
import { CrowdStory } from "./CrowdStory";
import { ZoomFigure } from "./ZoomFigure";

/** The drawings of the two pairs, in the order of rats.pairs. */
const RATS = [ratsNatural, ratsProcessed] as const;

/** review.figures as the crowd tells them: participants, meta-analyses, pooled analyses, outcomes. */
const STORY_ORDER = [2, 0, 1, 3] as const;

interface ReviewSectionProps {
  review: RecommendationsContent["review"];
  rats: RecommendationsContent["rats"];
  section: GneContent["section"];
}

/** The umbrella review (Lane 2024) as a crowd of dots, its outcomes and visual abstract, then the 1980s feeding experiment. */
export function ReviewSection({ review: r, rats, section }: ReviewSectionProps) {
  return (
    <>
      <WaveEdge className="text-field-deep" />
      <section id={STUDIES_ANCHOR} aria-labelledby="review-title" className="bg-field-deep pt-[var(--section-gap-s)] text-paper">
        <div className="container">
          <p className="lead text-tide-100">
            <RichText text={r.intro} />
          </p>
          <h2 id="review-title" className="mt-4 text-paper">
            {r.title}
          </h2>
        </div>
        <CrowdStory steps={STORY_ORDER.map((i) => r.figures[i])} labels={r.crowd} />
      </section>
      <WaveEdge className="bg-field-deep text-paper" />

      <div className="container py-[var(--section-gap-s)]">
      <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
        <div className="lg:col-span-5">
          <p className="text-[length:var(--text-lg)] leading-snug text-ink">{r.lead}</p>
          {r.outcomes.map((o) => (
            <div key={o.title} className="mt-8">
              <h3 className="text-[length:var(--text-lg)] text-beet-700">{o.title}</h3>
              <ul data-story className="mt-4 flex flex-wrap gap-2">
                {o.items.map((item, i) => (
                  <li
                    key={item}
                    data-outcome
                    style={{ "--i": i } as CSSProperties}
                    className="flex items-center gap-2 rounded-full border border-beet-200 bg-beet-50 px-4 py-2 font-semibold text-ink"
                  >
                    <ArrowUpIcon aria-hidden="true" className="size-4 shrink-0 text-beet-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <SourceCite refs={["lane2024"]} section={section} className="mt-8" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-tide-900">{r.summaryTitle}</h3>
          <ZoomFigure
            src={bmj}
            alt={r.summaryAlt}
            credit={r.summaryCredit}
            open={r.open}
            sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, 100vw"
            className="mt-5 max-w-[40rem]"
          />
        </div>
      </div>

      <div className="mt-[var(--section-gap-s)] grid gap-y-10 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
        <div className="lg:col-span-7">
          <HistoricalTag label={section.historicalLabel} />
          <h3 className="mt-3 text-[length:var(--text-2xl)] text-tide-800">{rats.title}</h3>
          <p className="mt-2 text-ink-2">{rats.by}</p>
          <ul className="mt-6 border-t border-rule">
            {rats.pairs.map((pair, i) => (
              <li
                key={pair.name}
                className="grid gap-x-6 gap-y-4 border-b border-rule py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center"
              >
                <div>
                  <Image
                    src={RATS[i] ?? ratsNatural}
                    alt={pair.alt}
                    sizes="160px"
                    className="h-32 w-40 object-contain object-left mix-blend-multiply"
                  />
                  <h4 className="mt-2 font-display font-semibold text-tide-900">{pair.name}</h4>
                </div>
                <dl className="grid grid-cols-2 gap-x-6">
                  {[
                    { label: rats.foodLabel, items: pair.food },
                    { label: rats.observationLabel, items: pair.observed },
                  ].map((col) => (
                    <div key={col.label}>
                      <dt className="text-[length:var(--text-sm)] text-ink-3">{col.label}</dt>
                      {col.items.map((item) => (
                        <dd key={item} className="mt-1 text-ink">
                          {item}
                        </dd>
                      ))}
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[length:var(--text-sm)] text-ink-3">{rats.credit}</p>
        </div>
        <div className="space-y-5 text-ink-2 lg:col-span-4 lg:col-start-9 lg:self-center">
          {[...rats.paragraphs, ...rats.after].map((p) => (
            <p key={p} className="max-w-[60ch]">
              <RichText text={p} />
            </p>
          ))}
        </div>
      </div>
      </div>
    </>
  );
}
