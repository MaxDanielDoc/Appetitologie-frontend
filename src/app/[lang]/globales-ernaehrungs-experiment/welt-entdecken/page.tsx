import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GnePageHeader } from "@/components/gne/GnePageHeader";
import { HistoricalTag } from "@/components/gne/HistoricalTag";
import { SourceCite } from "@/components/gne/SourceCite";
import { WorldMap } from "@/components/gne/WorldMap";
import { JsonLd } from "@/components/shared/JsonLd";
import { cn } from "@/lib/utils";
import { getGneContent } from "@/content/gne";
import { isLocale } from "@/i18n/config";
import { gneBreadcrumbJsonLd, gneMetadata } from "@/lib/gne-page";

type Props = PageProps<"/[lang]/globales-ernaehrungs-experiment/welt-entdecken">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return gneMetadata(lang, "world");
}

/** Explore the world (requirement 3.4): the map, then one card per region. */
export default async function WorldPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { world: c, section } = getGneContent(lang);

  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <JsonLd data={gneBreadcrumbJsonLd(lang, "world")} />
      <GnePageHeader lang={lang} section={section} current="world" title={c.title} lead={<p>{c.lead}</p>} />

      <div className="container pb-[var(--section-gap-l)]">
        <div className="rounded-panel bg-paper-raised p-4 ring-1 ring-rule sm:p-8">
          <WorldMap
            regions={c.regions}
            label={c.mapLabel}
            legendHistorical={c.legendHistorical}
            legendToday={c.legendToday}
          />
        </div>

        <ol className="mt-[var(--space-2xl)] grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-[var(--gap-columns)]">
          {c.regions.map((r, i) => (
            <li
              key={r.key}
              id={`region-${r.key}`}
              className="scroll-mt-[calc(var(--header-h)+3rem)] rounded-lg bg-paper-raised p-6 ring-1 ring-rule transition-[box-shadow] target:ring-2 target:ring-beet"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "figure grid size-8 shrink-0 place-items-center rounded-full text-[length:var(--text-sm)] font-semibold text-paper",
                    r.historical ? "bg-tide-700" : "bg-beet",
                  )}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[length:var(--text-title)] text-tide-900">{r.name}</h2>
                  <p className="text-[length:var(--text-sm)] text-ink-3">{r.period}</p>
                </div>
              </div>
              {r.historical ? <HistoricalTag label={section.historicalLabel} className="mt-4" /> : null}
              <p className="mt-3 text-ink-2">{r.text}</p>
              <SourceCite refs={r.sources} section={section} className="mt-3" />
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
