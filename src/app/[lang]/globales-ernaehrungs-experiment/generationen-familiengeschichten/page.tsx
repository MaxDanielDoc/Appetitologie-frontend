import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CameraIcon, CheckIcon, MessageCircleIcon, ShieldCheckIcon } from "lucide-react";
import { PlateRings } from "@/components/decor/PlateRings";
import { GnePageHeader } from "@/components/gne/GnePageHeader";
import { HistoricalTag } from "@/components/gne/HistoricalTag";
import { ShareStoryForm } from "@/components/gne/ShareStoryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { Button } from "@/components/ui/button";
import { textLink } from "@/components/ui/styles";
import { GNE_PAGES, SHARE_STORY_ANCHOR } from "@/config/gne";
import { CONSULTATION_PATH, PRIVACY_PATH } from "@/config/home";
import { getGneContent } from "@/content/gne";
import { isLocale, localizedHref } from "@/i18n/config";
import { gneBreadcrumbJsonLd, gneMetadata } from "@/lib/gne-page";

type Props = PageProps<"/[lang]/globales-ernaehrungs-experiment/generationen-familiengeschichten">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return gneMetadata(lang, "family");
}

/**
 * Generations & family stories (requirement 3.3): a personal story with
 * factual captions, not proof. The family entries wait for Dr. Max's photos
 * (each has a picture slot that a photo replaces); the share form sits at
 * #geschichte-teilen and sends nothing until the backend exists.
 */
export default async function FamilyStoriesPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { family: c, section } = getGneContent(lang);

  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <JsonLd data={gneBreadcrumbJsonLd(lang, "family")} />
      <GnePageHeader
        lang={lang}
        section={section}
        current="family"
        title={c.title}
        lead={
          <>
            {c.lead.map((p) => (
              <p key={p} className="mt-3 first:mt-0">
                {p}
              </p>
            ))}
          </>
        }
      />

      <div className="container">
        <p className="flex max-w-[60ch] items-start gap-3 rounded-md border-l-2 border-beet bg-beet-50 p-4 text-ink-2">
          <ShieldCheckIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-beet-700" />
          {c.notProof}
        </p>
      </div>

      {/* The family entries; each picture slot takes a photo when Dr. Max supplies it. */}
      <section aria-labelledby="family-entries" className="container py-[var(--section-gap-s)]">
        <h2 id="family-entries" className="text-tide-800">
          {c.entriesTitle}
        </h2>
        <ul className="mt-[var(--space-xl)] grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[var(--gap-columns)]">
          {c.entries.map((e) => (
            <li key={e.id} id={e.id} className="scroll-mt-[calc(var(--header-h)+3rem)]">
              <article className="flex h-full flex-col">
                {/* Picture slot: a photo placed as its first child replaces the
                    waiting state (base.css hides the rest once an img is in). */}
                <div
                  data-slot="family"
                  data-alt={e.title}
                  className="isolate grid aspect-[3/2] place-items-center rounded-lg bg-tide-50 outline outline-1 -outline-offset-1 outline-tide-200"
                >
                  <PlateRings className="-right-16 -bottom-20 -z-10 size-56 text-tide-200" />
                  <span className="flex flex-col items-center gap-3 px-6 text-center text-[length:var(--text-sm)] text-tide-900">
                    <span className="grid size-12 place-items-center rounded-full border border-tide-200 bg-paper-raised text-tide-600 shadow-raise">
                      <CameraIcon aria-hidden="true" className="size-5" />
                    </span>
                    {e.status}
                  </span>
                </div>
                {e.id === "price" ? <HistoricalTag label={section.historicalLabel} className="mt-4 self-start" /> : null}
                <h3 className="mt-4 text-tide-900">{e.title}</h3>
                <p className="mt-2 text-ink-2">{e.text}</p>
                {e.id === "price" ? (
                  <Link href={`${localizedHref(lang, GNE_PAGES.evidence)}#price`} className={`mt-2 ${textLink}`}>
                    {section.nav.evidence}
                  </Link>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[65ch] text-[length:var(--text-sm)] text-ink-3">{c.privacy}</p>
      </section>

      {/* Dr. Max's request, and the paid assessment of family photos. */}
      <section aria-labelledby="family-request" className="container pb-[var(--section-gap)]">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          <div className="lg:col-span-6">
            <h2 id="family-request" className="text-tide-800">
              {c.request.title}
            </h2>
            <ul className="mt-6 border-t border-rule">
              {c.request.points.map((p) => (
                <li key={p} className="flex items-start gap-3 border-b border-rule py-4 text-ink">
                  <CheckIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-tide-600" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative isolate overflow-hidden rounded-panel bg-tide-50 p-6 sm:p-8 lg:col-span-5 lg:col-start-8 lg:self-start">
            <PlateRings className="-right-20 -bottom-24 -z-10 size-64 text-beet-200" />
            <MessageCircleIcon aria-hidden="true" className="size-6 text-tide-600" />
            <h2 className="mt-3 text-[length:var(--text-2xl)] text-tide-900">{c.consultation.title}</h2>
            <p className="mt-4 text-ink-2">{c.consultation.text}</p>
            <p className="mt-3 font-semibold text-tide-900">{c.consultation.price}</p>
            <Button asChild className="mt-6">
              <Link href={localizedHref(lang, CONSULTATION_PATH)}>{c.consultation.link}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Share your story: the form posts nowhere until the backend exists. */}
      <section
        id={SHARE_STORY_ANCHOR}
        aria-labelledby="share-title"
        className="container scroll-mt-[calc(var(--header-h)+3rem)] pb-[var(--section-gap-l)]"
      >
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          <div className="lg:col-span-4">
            <h2 id="share-title" className="text-tide-800">
              {c.share.title}
            </h2>
            <p className="mt-5 text-ink-2">{c.share.lead}</p>
          </div>
          <div className="lg:col-span-8">
            <ShareStoryForm content={c.share} privacyHref={localizedHref(lang, PRIVACY_PATH)} />
          </div>
        </div>
      </section>
    </main>
  );
}
