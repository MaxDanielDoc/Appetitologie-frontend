import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BookOpenIcon,
  CheckIcon,
  GlobeIcon,
  HistoryIcon,
  ListChecksIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import { PlateRings } from "@/components/decor/PlateRings";
import { ShapeBackdrop } from "@/components/decor/ShapeBackdrop";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { GnePageHeader } from "@/components/gne/GnePageHeader";
import { SourceCite } from "@/components/gne/SourceCite";
import { HeroImage } from "@/components/home/HeroImage";
import { JsonLd } from "@/components/shared/JsonLd";
import { YearStrip } from "@/components/shared/YearStrip";
import { Button } from "@/components/ui/button";
import { textLink, textLinkInverse } from "@/components/ui/styles";
import { GNE_ORDER, GNE_PAGES, SHARE_STORY_ANCHOR, type GnePageKey } from "@/config/gne";
import { RECOMMENDATIONS_PATH } from "@/config/home";
import { getGneContent } from "@/content/gne";
import { isLocale, localizedHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { gneBreadcrumbJsonLd, gneMetadata } from "@/lib/gne-page";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/globales-ernaehrungs-experiment">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return gneMetadata(lang, "landing");
}

const SUBPAGE_ICONS: Record<Exclude<GnePageKey, "landing">, LucideIcon> = {
  timeline: HistoryIcon,
  family: UsersIcon,
  world: GlobeIcon,
  quiz: ListChecksIcon,
  evidence: BookOpenIcon,
};

/**
 * The Big Question (requirement 3.1): current evidence first, then Dr. Max's
 * text in his order, the five ways into the section, and a teaser of the
 * family entries that leads to the stories page and its share form.
 */
export default async function GneLandingPage({
  params,
}: PageProps<"/[lang]/globales-ernaehrungs-experiment">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const gne = getGneContent(lang);
  const { landing: c, section } = gne;
  const { home } = getDictionary(lang);
  const href = (key: GnePageKey) => localizedHref(lang, GNE_PAGES[key]);

  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <JsonLd data={gneBreadcrumbJsonLd(lang, "landing")} />
      <GnePageHeader
        lang={lang}
        section={section}
        current="landing"
        title={c.title}
        lead={
          <>
            <p>{c.lead}</p>
            <p className="mt-2 font-semibold text-tide-800">{c.sublead}</p>
          </>
        }
        aside={
          <div className="mx-auto w-full max-w-[26rem]">
            <HeroImage alt={c.imageAlt} />
          </div>
        }
      />

      {/* Dr. Max's opening, then the evidence the plan puts first (3.1). */}
      <section aria-labelledby="gne-evidence" className="container pb-[var(--section-gap)]">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          {c.intro.map((p) => (
            <p key={p} className="text-[length:var(--text-lead)] leading-relaxed lg:col-span-6 lg:even:col-start-7">
              {p}
            </p>
          ))}
        </div>

        <div data-reveal className="mt-[var(--space-3xl)]">
          <h2 id="gne-evidence" className="text-tide-800">
            {c.evidence.title}
          </h2>
          <p className="lead mt-4 text-ink-2">{c.evidence.lead}</p>
          <ul className="mt-[var(--space-xl)] grid border-t border-rule lg:grid-cols-3">
            {c.evidence.facts.map((f) => (
              <li
                key={f.source}
                className="flex flex-col gap-3 border-b border-rule py-8 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
              >
                <p className="font-display leading-none text-tide-800">
                  <span className="figure block text-[length:clamp(2.5rem,4vw,3.5rem)] font-semibold tracking-[-0.03em]">
                    {f.figure}
                  </span>
                  <span className="mt-2 block text-[length:var(--text-lg)] text-tide-700">{f.label}</span>
                </p>
                <p className="text-ink-2">{f.text}</p>
                <SourceCite refs={[f.source]} section={section} className="mt-auto" />
              </li>
            ))}
          </ul>
          <Link href={href("evidence")} className={`mt-6 ${textLink}`}>
            {c.evidence.link}
          </Link>
        </div>
      </section>

      {/* A global experiment without a control group, on the deep field. */}
      <WaveEdge className="text-field-deep" />
      <section aria-labelledby="gne-experiment" className="bg-field-deep py-[var(--section-gap-s)] text-paper">
        <div data-reveal className="container">
          <h2 id="gne-experiment" className="text-paper">
            {c.experiment.title}
          </h2>
          <div className="mt-[var(--space-xl)] grid gap-6 text-tide-100 lg:grid-cols-2 lg:gap-x-[var(--gap-columns)]">
            {c.experiment.paragraphs.map((p) => (
              <p key={p} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <YearStrip experiment={home.experiment} className="mt-[var(--space-2xl)]" />
          <p className="mt-[var(--space-2xl)] max-w-[34ch] font-display text-[length:var(--text-2xl)] leading-tight font-semibold text-paper">
            {c.experiment.question}
          </p>
          <Link href={href("timeline")} className={`mt-6 ${textLinkInverse}`}>
            {section.nav.timeline}
          </Link>
        </div>
      </section>
      <WaveEdge className="bg-field-deep text-paper" />

      {/* First consequences. */}
      <section aria-labelledby="gne-consequences" className="container py-[var(--section-gap)]">
        <div data-reveal className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          <div className="lg:col-span-5">
            <h2 id="gne-consequences" className="text-tide-800">
              {c.consequences.title}
            </h2>
            <p className="mt-5 text-ink-2">{c.consequences.lead}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-rule">
              {c.consequences.diseases.map((d) => (
                <li
                  key={d}
                  className="flex items-center gap-4 border-b border-rule py-4 font-display text-[length:var(--text-title)] text-ink"
                >
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-beet" />
                  {d}
                </li>
              ))}
            </ul>
            {c.consequences.paragraphs.map((p) => (
              <p key={p} className="mt-5 text-ink-2">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* The five ways into the section. */}
      <section aria-labelledby="gne-explore" className="relative isolate overflow-x-clip pb-[var(--section-gap)]">
        <div data-reveal className="container">
          <h2 id="gne-explore" className="text-tide-800">
            {c.explore.title}
          </h2>
          <p className="lead mt-4 text-ink-2">{c.explore.lead}</p>
          <ul className="mt-[var(--space-xl)] grid border-t border-rule md:grid-cols-2 md:gap-x-[var(--gap-columns)]">
            {GNE_ORDER.filter((k): k is Exclude<GnePageKey, "landing"> => k !== "landing").map((key) => {
              const Icon = SUBPAGE_ICONS[key];
              return (
                <li key={key} className="border-b border-rule">
                  <Link
                    href={href(key)}
                    className="group -mx-3 flex items-start gap-4 rounded-md px-3 py-6 transition-colors hover:bg-tide-50"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-tide-200 bg-paper-raised text-tide-700 transition-colors group-hover:border-tide-600 group-hover:bg-tide-600 group-hover:text-paper">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display text-[length:var(--text-title)] leading-tight text-ink group-hover:text-tide-800">
                        {section.nav[key]}
                      </span>
                      <span className="mt-1.5 block text-ink-2">{c.explore.cards[key]}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Teaser of the family entries (owner's request), leading to the stories page. */}
      <section aria-labelledby="gne-family" className="relative isolate overflow-x-clip pb-[var(--section-gap)]">
        <div data-reveal className="container">
          <div className="relative isolate overflow-hidden rounded-panel bg-tide-50 p-6 sm:p-10 lg:p-14">
            <PlateRings className="-top-24 -right-24 -z-10 size-80 text-tide-200" />
            <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
              <div className="lg:col-span-5">
                <h2 id="gne-family" className="text-tide-900">
                  {c.family.title}
                </h2>
                <p className="mt-5 text-ink-2">{c.family.lead}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href={href("family")}>{c.family.entriesLink}</Link>
                  </Button>
                  <Button asChild variant="outline" className="bg-paper-raised">
                    <Link href={`${href("family")}#${SHARE_STORY_ANCHOR}`}>{c.family.shareLink}</Link>
                  </Button>
                </div>
              </div>
              <ul className="grid gap-4 lg:col-span-6 lg:col-start-7">
                {gne.family.entries.map((e) => (
                  <li key={e.id}>
                    <Link
                      href={`${href("family")}#${e.id}`}
                      className="group flex gap-4 rounded-lg bg-paper-raised p-5 shadow-raise ring-1 ring-rule transition-colors hover:bg-paper"
                    >
                      <UsersIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-tide-600" />
                      <span>
                        <span className="block font-display text-[length:var(--text-lg)] leading-snug text-ink group-hover:text-tide-800">
                          {e.title}
                        </span>
                        <span className="mt-1 block text-[length:var(--text-sm)] text-ink-2">{e.text}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Dr. Max created the site. */}
      <section aria-labelledby="gne-why" className="relative isolate overflow-x-clip pb-[var(--section-gap)]">
        <div data-reveal className="container grid gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          <h2 id="gne-why" className="text-tide-800 lg:col-span-4">
            {c.why.title}
          </h2>
          <div className="relative lg:col-span-7 lg:col-start-6">
            <ShapeBackdrop className="-top-16 -right-24 w-[26rem] opacity-60" mirror />
            <p className="font-display text-[length:var(--text-2xl)] leading-snug font-semibold text-tide-900">
              {c.why.strong}
            </p>
            <p className="mt-6 text-[length:var(--text-lead)] leading-relaxed text-ink-2">{c.why.text}</p>
          </div>
        </div>
      </section>

      {/* What this means for us, and the open question. */}
      <section aria-labelledby="gne-meaning" className="container pb-[var(--section-gap)]">
        <div data-reveal className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          <div className="lg:col-span-6">
            <h2 id="gne-meaning" className="text-tide-800">
              {c.meaning.title}
            </h2>
            <p className="mt-5 text-ink-2">{c.meaning.lead}</p>
            {c.meaning.strong.map((s) => (
              <p key={s} className="mt-4 font-semibold text-tide-900">
                {s}
              </p>
            ))}
            <p className="mt-5 text-ink-2">{c.meaning.text}</p>
            <ul className="mt-4 border-t border-rule">
              {c.meaning.points.map((p) => (
                <li key={p} className="flex items-start gap-3 border-b border-rule py-3 text-ink">
                  <CheckIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-tide-600" />
                  {p}
                </li>
              ))}
            </ul>
            <Link href={localizedHref(lang, RECOMMENDATIONS_PATH)} className={`mt-6 ${textLink}`}>
              {c.meaning.link}
            </Link>
          </div>
          <div className="rounded-panel border border-tide-200 bg-paper-raised p-6 sm:p-10 lg:col-span-5 lg:col-start-8 lg:self-start">
            <h2 className="text-[length:var(--text-2xl)] text-tide-800">{c.open.title}</h2>
            <p className="mt-5 font-semibold text-tide-900">{c.open.strong}</p>
            {c.open.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-ink-2">
                {p}
              </p>
            ))}
            <p className="mt-6 border-l-2 border-beet pl-4 font-display text-[length:var(--text-lg)] leading-snug text-tide-900">
              {c.open.question}
            </p>
          </div>
        </div>
      </section>

      {/* What can we do: the individual and the political solution. */}
      <section aria-labelledby="gne-act" className="container pb-[var(--section-gap-l)]">
        <div data-reveal>
          <h2 id="gne-act" className="text-tide-800">
            {c.act.title}
          </h2>
          <p className="lead mt-5 text-ink-2">{c.act.lead}</p>
          <div className="mt-[var(--space-xl)] grid gap-6 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
            <div className="rounded-panel bg-tide-50 p-6 sm:p-8 lg:col-span-5">
              <h3 className="text-tide-900">{c.act.individual.title}</h3>
              <p className="mt-4 text-ink-2">{c.act.individual.text}</p>
              <Link href={localizedHref(lang, RECOMMENDATIONS_PATH)} className={`mt-4 ${textLink}`}>
                {c.act.individual.link}
              </Link>
            </div>
            <div className="lg:col-span-7">
              <h3 className="text-tide-900">{c.act.political.title}</h3>
              {c.act.political.paragraphs.map((p) => (
                <p key={p} className="mt-4 text-ink-2">
                  {p}
                </p>
              ))}
              <ol className="mt-6 grid gap-3">
                {c.act.political.demands.map((d, i) => (
                  <li key={d} className="flex items-start gap-4 font-display text-[length:var(--text-lg)] text-tide-900">
                    <span className="figure grid size-8 shrink-0 place-items-center rounded-full bg-tide-600 font-body text-[length:var(--text-sm)] font-semibold text-paper">
                      {i + 1}
                    </span>
                    {d}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
