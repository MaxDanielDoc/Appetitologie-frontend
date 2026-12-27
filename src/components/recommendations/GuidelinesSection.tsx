import Image from "next/image";
import poster from "@/assets/images/dietary-guidelines-for-americans-2026.jpg";
import { RichText } from "@/components/shared/RichText";
import type { RecommendationsContent } from "@/content/recommendations";

/** The US guidelines of January 2026 beside their poster. */
export function GuidelinesSection({ content: c }: { content: RecommendationsContent["guidelines"] }) {
  return (
    <section aria-labelledby="guidelines-title" className="container pb-[var(--section-gap-s)]">
      <div
        data-reveal
        className="grid items-center gap-y-10 md:grid-cols-2 md:gap-x-[var(--space-xl)] lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]"
      >
        <figure className="mx-auto w-full max-w-[26rem] lg:col-span-5 lg:mx-0">
          <Image
            src={poster}
            alt={c.imageAlt}
            placeholder="blur"
            sizes="(min-width: 768px) min(416px, 45vw), min(416px, 100vw)"
            className="w-full rounded-lg shadow-panel outline outline-1 -outline-offset-1 outline-ink/10"
          />
          <figcaption className="mt-3 text-[length:var(--text-sm)] text-ink-3">{c.caption}</figcaption>
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="font-display text-[length:var(--text-title)] font-semibold text-beet-600">{c.date}</p>
          <h2 id="guidelines-title" lang="en" className="mt-2 text-tide-800">
            {c.title}
          </h2>
          {c.paragraphs.map((p) => (
            <p key={p} className="mt-5 max-w-[60ch] text-ink-2">
              <RichText text={p} />
            </p>
          ))}
          <p className="mt-8 font-display text-[length:var(--text-3xl)] leading-tight font-semibold text-tide-800">
            <span lang="en">{c.motto}</span>
            {c.mottoTranslation ? (
              <span className="mt-1 block font-body text-[length:var(--text-md)] font-normal text-ink-2">
                {c.mottoTranslation}
              </span>
            ) : null}
          </p>
          {c.after.map((p) => (
            <p key={p} className="mt-5 max-w-[60ch] text-ink-2">
              <RichText text={p} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
