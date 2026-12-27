import Link from "next/link";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { SourceCite } from "@/components/gne/SourceCite";
import { RichText } from "@/components/shared/RichText";
import { textLink } from "@/components/ui/styles";
import { GNE_PAGES } from "@/config/gne";
import type { GneContent } from "@/content/gne";
import type { RecommendationsContent } from "@/content/recommendations";
import { localizedHref, type Locale } from "@/i18n/config";
import { studyVisuals } from "./StudyVisuals";

interface FatSectionProps {
  lang: Locale;
  content: RecommendationsContent["fat"];
  section: GneContent["section"];
}

/**
 * The old advice on fat, struck out as it scrolls in, the three studies
 * against it, what holds, and the conclusion on the deep teal field.
 */
export function FatSection({ lang, content: c, section }: FatSectionProps) {
  const visuals = studyVisuals(c.visuals);
  return (
    <>
      <section aria-labelledby="fat-title" className="container pb-[var(--section-gap)]">
        <p className="text-ink-2">{c.claimIntro}</p>
        <p className="mt-3 max-w-[36ch] font-display text-[length:var(--text-2xl)] leading-[1.35] text-ink-3">
          <s className="strike">{c.claim}</s>
        </p>
        <h2 id="fat-title" className="mt-[var(--space-xl)] text-tide-800">
          {c.title}
        </h2>

        <ol className="mt-[var(--space-xl)] grid gap-x-[var(--gap-columns)] gap-y-14 lg:grid-cols-3">
          {c.studies.map((s, i) => (
            <li
              key={s.title}
              className="flex flex-col"
            >
              <div data-chart className="mb-7 h-[19rem] rounded-panel bg-field p-6 sm:p-8 lg:p-6 xl:p-8">{visuals[i]}</div>
              <h3 className="text-tide-900 lg:min-h-[2.4em]">{s.title}</h3>
              <p className="mt-4">
                <span className="figure block font-display text-[length:clamp(2rem,3.2vw,2.75rem)] leading-none font-semibold tracking-[-0.02em] text-tide-800">
                  {s.figure}
                </span>
                <span className="mt-1.5 block text-ink-2">{s.figureLabel}</span>
              </p>
              <p className="my-5 max-w-[60ch] text-ink-2">
                <RichText text={s.text} />
              </p>
              <div className="mt-auto">
                <SourceCite refs={[s.source]} section={section} />
                {s.extraLink ? (
                  <a
                    href={s.extraLink.href}
                    rel="noopener"
                    className="mt-1 inline-block rounded-sm py-1 text-[length:var(--text-sm)] text-tide-800 underline decoration-tide-300 underline-offset-4 hover:decoration-tide-800"
                  >
                    {s.extraLink.label}
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[75ch] text-ink-2">{c.limits}</p>

        <h3 className="mt-[var(--space-2xl)] text-[length:var(--text-2xl)] text-tide-800">{c.holdsTitle}</h3>
        <div data-reveal className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-x-[var(--gap-columns)]">
          <p className="rounded-panel bg-tide-600 p-6 text-[length:var(--text-lg)] leading-snug text-paper sm:p-8">
            <RichText text={c.good} />
          </p>
          <p className="rounded-panel bg-beet-600 p-6 text-[length:var(--text-lg)] leading-snug text-paper sm:p-8">
            <RichText text={c.bad} />
          </p>
        </div>
        <div className="mt-8 grid gap-x-[var(--gap-columns)] gap-y-8 text-ink-2 md:grid-cols-2">
          <p className="max-w-[60ch]">
            <RichText text={c.butter} />
          </p>
          <div>
            <p className="max-w-[60ch]">
              <RichText text={c.margarine} />
            </p>
            <SourceCite refs={["sydney2013", "minnesota2016"]} section={section} className="mt-3" />
          </div>
        </div>
      </section>

      <WaveEdge className="text-field-deep" />
      <section aria-labelledby="fat-now" className="bg-field-deep py-[var(--section-gap-s)] text-paper">
        <div data-reveal className="container">
          <p className="text-tide-100">{c.nowIntro}</p>
          <h2 id="fat-now" className="mt-3 text-[length:var(--text-display)] text-paper">
            {c.now}
          </h2>
          <p className="lead mt-6 text-tide-100">{c.nowText}</p>
          <p className="mt-6 max-w-[40ch] font-display text-[length:var(--text-title)] leading-snug font-semibold text-paper">
            {c.nowStrong}
          </p>
        </div>
      </section>
      <WaveEdge className="bg-field-deep text-paper" />

      <div className="container grid gap-x-[var(--space-2xl)] gap-y-12 py-[var(--section-gap)] md:grid-cols-2">
        <div>
          <p className="text-ink-2">{c.book.label}:</p>
          <p className="mt-2 font-display text-[length:var(--text-2xl)] leading-tight font-semibold text-tide-800">
            {c.book.title}
          </p>
          <p className="mt-3 max-w-[50ch] text-ink">{c.book.text}</p>
          <p className="mt-2 text-[length:var(--text-sm)] text-ink-3">{c.book.by}</p>
        </div>
        <div>
          <p className="text-ink-2">{c.history.label}:</p>
          <p className="mt-2 max-w-[34ch] font-display text-[length:var(--text-title)] leading-snug font-semibold text-tide-900">
            {c.history.text}
          </p>
          <Link href={localizedHref(lang, GNE_PAGES.timeline)} className={`mt-3 ${textLink}`}>
            {c.history.link}
          </Link>
        </div>
      </div>
    </>
  );
}
