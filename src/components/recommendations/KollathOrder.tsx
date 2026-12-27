import type { StaticImageData } from "next/image";
import chartDe from "@/assets/images/kollath-chart-illustrated-de.jpg";
import chartEn from "@/assets/images/kollath-chart-illustrated-en.jpg";
import { RichText } from "@/components/shared/RichText";
import type { RecommendationsContent } from "@/content/recommendations";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { ZoomFigure } from "./ZoomFigure";

const CHARTS: Record<Locale, StaticImageData> = { de: chartDe, en: chartEn };

/** Head colour of the six stages: the site's teal (natural) turning to beet (prepared). */
const STAGE_HEADS = [
  "bg-tide-700 text-paper",
  "bg-tide-600 text-paper",
  "bg-tide-300 text-ink",
  "bg-beet-200 text-ink",
  "bg-beet-500 text-paper",
  "bg-beet-700 text-paper",
] as const;

interface KollathOrderProps {
  lang: Locale;
  content: RecommendationsContent["kollath"];
}

/**
 * Kollath's order of food: the value scale, then his chart as real text. All
 * six stages sit side by side from 1280px with their rows aligned (subgrid);
 * below that the chart scrolls sideways, so "from left to right" stays true.
 */
export function KollathOrder({ lang, content: c }: KollathOrderProps) {
  return (
    <section aria-labelledby="kollath-title" className="bg-paper-2 py-[var(--section-gap-s)]">
      <div className="container">
        <h2 id="kollath-title" className="text-tide-800">
          {c.title}
        </h2>
        <p className="lead mt-5 text-ink-2">
          <strong className="font-semibold text-tide-800">{c.period}</strong> {c.intro}
        </p>

        <div className="mt-[var(--space-xl)]">
          <div className="flex items-end justify-between gap-6 text-ink">
            <p className="max-w-[28ch] md:max-w-none">
              <RichText text={c.scale.from} />
            </p>
            <p className="max-w-[20ch] text-right text-beet-700">
              <RichText text={c.scale.to} />
            </p>
          </div>
          <div
            aria-hidden="true"
            data-strip-grow
            className="mt-3 h-4 rounded-full bg-linear-to-r from-tide-600 via-tide-200 via-45% to-beet-600"
          />
          <p className="mt-3 text-ink-2">{c.scale.text}</p>
          <p className="mt-4 max-w-[44ch] font-display text-[length:var(--text-title)] leading-snug font-semibold text-tide-900">
            {c.scale.advice}
          </p>
        </div>

        <h3 className="mt-[var(--space-2xl)] text-tide-900">{c.chartTitle}</h3>
        <div
          role="region"
          aria-label={c.regionLabel}
          tabIndex={0}
          className="-mx-[var(--gutter)] mt-5 snap-x scroll-px-[var(--gutter)] overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:thin]"
        >
          <ol className="grid w-max grid-cols-[repeat(6,16rem)] grid-rows-[repeat(5,auto)] gap-x-1.5 xl:w-full xl:grid-cols-6">
            {c.stages.map((s, i) => (
              <li key={s.name} className="row-span-5 grid snap-start grid-cols-[minmax(0,1fr)] grid-rows-subgrid bg-paper-raised">
                <p
                  className={cn(
                    "bg-paper-2 pb-2 font-display text-[length:var(--text-lg)] leading-tight font-semibold",
                    i < 3 ? "text-tide-800" : "text-beet-700",
                    // Repeated while the chart scrolls; once per half when all six show.
                    i % 3 === 0 && "xl:relative xl:z-1 xl:whitespace-nowrap",
                  )}
                >
                  <span className={cn(i % 3 !== 0 && "xl:sr-only")}>{i < 3 ? c.living : c.processed}</span>
                </p>
                <div className={cn("p-4", STAGE_HEADS[i])}>
                  <h4 className="font-display text-[length:var(--text-lg)] leading-tight font-semibold">{s.name}</h4>
                  {s.detail ? (
                    <p className="mt-1 text-[length:var(--text-sm)] leading-snug hyphens-auto">{s.detail}</p>
                  ) : null}
                </div>
                {s.groups.map((items, g) => (
                  <div key={c.groupLabels[g]} className="border-b border-rule p-4">
                    <p className="text-[length:var(--text-xs)] text-ink-3">{c.groupLabels[g]}</p>
                    <ul className="mt-2 space-y-2.5">
                      {items.map((item) => (
                        <li key={item.name} className="leading-snug hyphens-auto text-ink">
                          {item.name}
                          {item.note ? (
                            <span className="block text-[length:var(--text-sm)] text-ink-3">({item.note})</span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-2 grid gap-x-[var(--gap-columns)] gap-y-2 md:grid-cols-2">
          <p className="text-ink-2">{c.footnote}</p>
          <p className="font-semibold text-beet-700">{c.footnoteStrong}</p>
        </div>
        <p className="mt-4 max-w-[75ch] text-[length:var(--text-sm)] text-ink-3">{c.credit}</p>

        <h3 className="mt-[var(--space-2xl)] text-tide-900">{c.illustrated.title}</h3>
        <ZoomFigure
          src={CHARTS[lang]}
          alt={c.illustrated.alt}
          credit={c.illustrated.credit}
          open={c.illustrated.open}
          sizes="(min-width: 1152px) 1024px, 100vw"
          className="mt-5 max-w-5xl"
        />
      </div>
    </section>
  );
}
