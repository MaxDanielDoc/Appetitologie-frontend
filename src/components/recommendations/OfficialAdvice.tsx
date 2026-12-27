import { RichText } from "@/components/shared/RichText";
import { textLink } from "@/components/ui/styles";
import type { RecommendationsContent } from "@/content/recommendations";

type Official = RecommendationsContent["official"];

/** A recommendation as shares of the day's energy; a range continues as a striped end. */
function EnergyBar({
  energy: { carbs, upTo, fat },
  labels,
}: {
  energy: NonNullable<Official["steps"][number]["energy"]>;
  labels: Official["energyLabels"];
}) {
  return (
    <div data-chart className="my-4 max-w-[34rem]">
      <div aria-hidden="true" className="h-7 overflow-hidden rounded-[4px] bg-paper-4">
        <div data-bar className="flex h-full origin-left gap-0.5">
          <span style={{ width: `${carbs}%` }} className="bg-beet-500" />
          {upTo ? <span style={{ width: `${upTo - carbs}%` }} className="energy-range" /> : null}
          {fat ? <span style={{ width: `${fat}%` }} className="bg-tide-500" /> : null}
        </div>
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-5 text-[length:var(--text-sm)] text-ink">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-[3px] bg-beet-500" />
          {labels.carbs} {upTo ? `${carbs}–${upTo}` : `> ${carbs}`} %
        </li>
        {fat ? (
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3 rounded-[3px] bg-tide-500" />
            {labels.fat} {fat} %
          </li>
        ) : null}
      </ul>
    </div>
  );
}

/** How official carbohydrate advice changed, as a dated list, then Dr. Max's two verdicts. */
export function OfficialAdvice({ content: c }: { content: RecommendationsContent["official"] }) {
  return (
    <section aria-labelledby="official-title" className="container pb-[var(--section-gap)]">
      <h2 id="official-title" className="text-[length:var(--text-2xl)] leading-tight text-tide-800 lg:text-[length:var(--text-3xl)]">
        {c.title}
      </h2>
      <ol className="mt-[var(--space-xl)]">
        {c.steps.map((s) => (
          <li
            key={s.when}
            data-reveal
            className="relative ml-1.5 border-l-2 border-tide-200 pb-8 pl-7 last:border-transparent last:pb-0 md:grid md:items-baseline md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-[var(--gap-columns)]"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-tide-600 ring-4 ring-paper"
            />
            <p className="font-display text-[length:var(--text-title)] leading-tight font-semibold text-tide-800">
              {s.when}
            </p>
            <div className="mt-2 text-ink-2 md:mt-0">
              <p className="max-w-[65ch]">
                <RichText text={s.text} />
              </p>
              {s.energy ? <EnergyBar energy={s.energy} labels={c.energyLabels} /> : null}
              {s.link ? (
                <a href={s.link.href} rel="noopener" className={`mt-1 ${textLink}`}>
                  {s.link.label}
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-[var(--space-2xl)] grid gap-x-[var(--space-2xl)] gap-y-8 text-ink md:grid-cols-2">
        <p className="border-t-4 border-beet-500 pt-5">{c.against}</p>
        <p className="border-t-4 border-tide-600 pt-5">{c.changed}</p>
      </div>
    </section>
  );
}
