import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GnePageHeader } from "@/components/gne/GnePageHeader";
import { TimelineList } from "@/components/gne/TimelineList";
import { JsonLd } from "@/components/shared/JsonLd";
import { getGneContent } from "@/content/gne";
import { isLocale } from "@/i18n/config";
import { gneBreadcrumbJsonLd, gneMetadata } from "@/lib/gne-page";

type Props = PageProps<"/[lang]/globales-ernaehrungs-experiment/zeitleiste">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return gneMetadata(lang, "timeline");
}

/** Interactive timeline (requirement 3.2). */
export default async function TimelinePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { timeline: c, section } = getGneContent(lang);

  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <JsonLd data={gneBreadcrumbJsonLd(lang, "timeline")} />
      <GnePageHeader lang={lang} section={section} current="timeline" title={c.title} lead={<p>{c.lead}</p>} />
      <div className="container pb-[var(--section-gap-l)]">
        <TimelineList content={c} section={section} />
        <p className="mt-[var(--space-2xl)] max-w-[65ch] border-t border-rule pt-6 text-[length:var(--text-sm)] text-ink-3">
          {c.note}
        </p>
      </div>
    </main>
  );
}
