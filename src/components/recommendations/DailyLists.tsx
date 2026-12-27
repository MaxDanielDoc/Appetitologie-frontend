import { CheckIcon, XIcon } from "lucide-react";
import { PlateRings } from "@/components/decor/PlateRings";
import { RichText } from "@/components/shared/RichText";
import { textLink } from "@/components/ui/styles";
import { STUDIES_ANCHOR } from "@/config/recommendations";
import type { RecommendationsContent } from "@/content/recommendations";

/** What to avoid and what to eat daily, then Dr. Max's recommendation in one sentence. */
export function DailyLists({ content: c }: { content: RecommendationsContent["daily"] }) {
  return (
    <section aria-labelledby="daily-title" className="container pb-[var(--section-gap)]">
      <h2 id="daily-title" className="text-tide-800">
        {c.title}
      </h2>
      <div className="mt-[var(--space-xl)] grid gap-y-12 lg:grid-cols-2 lg:gap-x-[var(--space-2xl)]">
        <div className="border-t-4 border-beet-500 pt-6">
          <h3 className="text-[length:var(--text-2xl)] text-beet-600">{c.avoid.title}</h3>
          <ul className="mt-4">
            {c.avoid.items.map((item) => (
              <li key={item} className="flex gap-3 border-b border-rule py-4 text-ink-2">
                <XIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-beet-500" />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t-4 border-tide-600 pt-6">
          <h3 className="text-[length:var(--text-2xl)] text-tide-800">{c.eat.title}</h3>
          <ul className="mt-4">
            {c.eat.items.map((item, i) => (
              <li key={item} className="flex gap-3 border-b border-rule py-4 text-ink-2">
                <CheckIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-tide-600" />
                <div>
                  <RichText text={item} />
                  {i === 0 ? (
                    <>
                      <p className="mt-3 text-[length:var(--text-sm)] text-ink-3">{c.eat.notesLabel}:</p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-tide-400">
                        {c.eat.notes.map((n) => (
                          <li key={n}>{n}</li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-ink-2">{c.rest}</p>
        </div>
      </div>

      <div
        data-reveal
        className="relative isolate mt-[var(--space-2xl)] overflow-hidden rounded-panel bg-field px-6 py-10 sm:px-12 lg:px-16 lg:py-14"
      >
        <PlateRings className="-right-28 -bottom-40 -z-10 size-[28rem] text-tide-300" />
        <p className="text-ink-2">{c.recommendationLabel}:</p>
        <p className="mt-3 max-w-[26ch] font-display text-[length:var(--text-section)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-tide-900">
          {c.recommendation}
        </p>
        <p className="mt-6 text-[length:var(--text-lg)] text-ink">
          <RichText text={c.liver} />
        </p>
        <a href={`#${STUDIES_ANCHOR}`} className={`mt-4 ${textLink}`}>
          {c.studiesLink}
        </a>
      </div>
    </section>
  );
}
