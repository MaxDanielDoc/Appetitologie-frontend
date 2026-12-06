import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GnePageHeader } from "@/components/gne/GnePageHeader";
import { HistoricalTag } from "@/components/gne/HistoricalTag";
import { SourceCite } from "@/components/gne/SourceCite";
import { JsonLd } from "@/components/shared/JsonLd";
import { getGneContent } from "@/content/gne";
import { SOURCES, type Source } from "@/content/gne/sources";
import type { EvidenceItem, GneContent } from "@/content/gne/types";
import { isLocale } from "@/i18n/config";
import { gneBreadcrumbJsonLd, gneMetadata } from "@/lib/gne-page";

type Props = PageProps<"/[lang]/globales-ernaehrungs-experiment/belege-quellen">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return gneMetadata(lang, "evidence");
}

function EvidenceBlock({ item, section }: { item: EvidenceItem; section: GneContent["section"] }) {
  return (
    <article id={item.id} className="scroll-mt-[calc(var(--header-h)+3rem)] border-t border-rule py-10 lg:grid lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
      <div className="lg:col-span-4">
        {item.historical ? <HistoricalTag label={section.historicalLabel} className="mb-3" /> : null}
        <h3 className="text-tide-900">{item.title}</h3>
      </div>
      <div className="mt-4 lg:col-span-7 lg:col-start-6 lg:mt-0">
        {item.paragraphs.map((p) => (
          <p key={p} className="mt-4 text-ink-2 first:mt-0">
            {p}
          </p>
        ))}
        {item.points ? (
          <ul className="mt-4 list-disc space-y-1 pl-5 text-ink-2 marker:text-beet">
            {item.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
        {item.note ? (
          <p className="mt-5 rounded-md bg-tide-50 p-4 text-[length:var(--text-sm)] text-tide-900">{item.note}</p>
        ) : null}
        <SourceCite refs={item.sources} section={section} className="mt-4" />
      </div>
    </article>
  );
}

/**
 * Evidence & sources (requirement 3.6): current studies first, Price and
 * Pottenger labelled historical (Pottenger with the taurine explanation),
 * open questions, then every reference used in the section.
 */
export default async function EvidencePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { evidence: c, section } = getGneContent(lang);
  const groups = [
    { id: "current", title: c.currentTitle, items: c.current },
    { id: "historical", title: c.historicalTitle, items: c.historical },
    { id: "open", title: c.openTitle, items: c.open },
  ] as const;
  const references = Object.values(SOURCES) as Source[];

  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <JsonLd data={gneBreadcrumbJsonLd(lang, "evidence")} />
      <GnePageHeader lang={lang} section={section} current="evidence" title={c.title} lead={<p>{c.lead}</p>} />

      <div className="container pb-[var(--section-gap)]">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`evidence-${g.id}`} className="mt-[var(--space-2xl)] first:mt-0">
            <h2 id={`evidence-${g.id}`} className="text-tide-800">
              {g.title}
            </h2>
            <div className="mt-6">
              {g.items.map((item) => (
                <EvidenceBlock key={item.id} item={item} section={section} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="evidence-references" className="bg-paper-2 py-[var(--section-gap-s)]">
        <div className="container">
          <h2 id="evidence-references" className="text-tide-800">
            {c.referencesTitle}
          </h2>
          <ul className="mt-[var(--space-xl)] grid gap-x-[var(--gap-columns)] gap-y-5 md:grid-cols-2">
            {references.map((s) => (
              <li key={s.title} className="text-[length:var(--text-sm)] text-ink-2">
                <span className="block font-semibold text-ink">{s.authors}</span>
                {s.href ? (
                  <a href={s.href} rel="noopener" className="rounded-sm text-tide-800 underline decoration-tide-300 underline-offset-4 hover:decoration-tide-800">
                    {s.title}
                  </a>
                ) : (
                  <span>{s.title}</span>
                )}
                <span className="block text-ink-3">{s.published}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
