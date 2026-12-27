import type { CSSProperties } from "react";
import { SourceCite } from "@/components/gne/SourceCite";
import { RichText } from "@/components/shared/RichText";
import type { GneContent } from "@/content/gne";
import type { RecommendationsContent } from "@/content/recommendations";
import { cn } from "@/lib/utils";

/** Card colours of groups 1 to 4, on the same teal-to-beet scale as Kollath's stages. */
const GROUP_FILLS = [
  "bg-tide-600 text-paper",
  "bg-tide-200 text-ink",
  "bg-beet-200 text-ink",
  "bg-beet-600 text-paper",
] as const;

const inlineLink = "underline decoration-1 underline-offset-4 hover:decoration-2";

interface NovaSectionProps {
  content: RecommendationsContent["nova"];
  section: GneContent["section"];
}

/** From Monteiro to NOVA: the four groups as cards that stack while scrolling, then Dr. Max's own comment. */
export function NovaSection({ content: c, section }: NovaSectionProps) {
  const { grain } = c;
  return (
    <section aria-labelledby="nova-title" className="container py-[var(--section-gap)]">
      <div className="grid gap-y-5 text-ink-2 lg:grid-cols-2 lg:gap-x-[var(--space-2xl)]">
        {c.before.map((p) => (
          <p key={p} className="max-w-[65ch]">
            <RichText text={p} />
          </p>
        ))}
      </div>
      <p className="mt-[var(--space-2xl)] max-w-[60ch] text-[length:var(--text-lead)] text-ink-2">
        <span className="figure mr-2 font-display text-[length:var(--text-3xl)] font-semibold text-tide-800">
          {c.year}
        </span>
        <RichText text={c.coined} />
      </p>
      <h2 id="nova-title" className="mt-[var(--space-xl)] text-tide-800">
        {c.title}
      </h2>
      <p className="mt-5 max-w-[65ch] text-ink-2">
        <RichText text={c.intro} />
      </p>

      <ol className="mt-[var(--space-xl)] grid gap-4">
        {c.groups.map((g, i) => (
          <li
            key={g.name}
            style={{ "--i": i } as CSSProperties}
            className={cn(
              "nova-card grid content-start gap-y-6 rounded-panel p-6 hyphens-auto sm:p-10 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)] xl:p-12",
              GROUP_FILLS[i],
            )}
          >
            <div className="lg:col-span-4">
              <span
                className="figure block font-display text-[length:clamp(4.5rem,11vw,10rem)] leading-[0.8] font-semibold tracking-[-0.04em]"
              >
                {i + 1}
              </span>
              <h3 className="mt-5 lg:mt-8 xl:text-[length:var(--text-2xl)]">{g.name}</h3>
            </div>
            <dl className="grid gap-5 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3 lg:gap-x-[var(--gap-columns)]">
              <div>
                <dt className="border-t border-current pt-3 text-[length:var(--text-sm)]">{c.labels.processing}</dt>
                <dd className="mt-1.5">
                  {g.processing}
                  {g.purpose ? <span className="mt-3 block">→ {g.purpose}</span> : null}
                </dd>
              </div>
              <div>
                <dt className="border-t border-current pt-3 text-[length:var(--text-sm)]">{c.labels.examples}</dt>
                <dd className="mt-1.5">
                  <ul className="list-disc space-y-1 pl-5">
                    {g.examples.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="sm:max-xl:col-span-2">
                <dt className="border-t border-current pt-3 text-[length:var(--text-sm)]">{c.labels.advice}</dt>
                <dd className="mt-1.5 text-[length:var(--text-lg)] leading-snug">
                  <RichText text={g.advice} />
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
      <SourceCite refs={["monteiro2010"]} section={section} className="mt-5" />

      <div className="mt-[var(--space-2xl)] grid gap-y-10 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
        <div className="rounded-panel bg-tide-50 p-6 text-ink-2 sm:p-8 lg:col-span-7">
          <p>
            {grain.before}{" "}
            <a href={grain.pyramid.href} rel="noopener" className={`text-tide-800 ${inlineLink}`}>
              {grain.pyramid.label}
            </a>
            {grain.middle}
          </p>
          <p className="my-5 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={grain.good.href}
              rel="noopener"
              className={`rounded-lg bg-tide-600 px-4 py-2.5 font-semibold text-paper ${inlineLink}`}
            >
              {grain.good.label}
            </a>
            <span>{grain.and}</span>
            <a
              href={grain.bad.href}
              rel="noopener"
              className={`rounded-lg bg-beet-600 px-4 py-2.5 font-semibold text-paper ${inlineLink}`}
            >
              {grain.bad.label}
            </a>
          </p>
          <p>{grain.after}</p>
        </div>
        <figure className="self-center lg:col-span-5">
          <blockquote className="border-l-2 border-beet pl-5">
            <p className="text-ink-2">{c.comment}</p>
            <p className="mt-4 font-display text-[length:var(--text-lg)] leading-snug font-semibold text-tide-900">
              {c.commentStrong}
            </p>
          </blockquote>
          <figcaption className="mt-3 pl-5 text-[length:var(--text-sm)] text-ink-3">{c.commentBy}</figcaption>
        </figure>
      </div>
    </section>
  );
}
