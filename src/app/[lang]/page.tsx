import type { Metadata } from "next";
import { notFound } from "next/navigation";
import portrait from "@/assets/images/dr-med-max-dienel-portrait.jpg";
import { BigQuestion } from "@/components/home/BigQuestion";
import { CommunityBand } from "@/components/home/CommunityBand";
import { DoctorPortrait } from "@/components/home/DoctorPortrait";
import { FactsSection } from "@/components/home/FactsSection";
import { HealthSection } from "@/components/home/HealthSection";
import { Hero } from "@/components/home/Hero";
import { KnowledgeTeasers } from "@/components/home/KnowledgeTeasers";
import { ABOUT_PATH } from "@/config/home";
import { isPublished } from "@/config/published";
import {
  isLocale,
  languageAlternates,
  locales,
  localizedHref,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { serializeJsonLd } from "@/lib/json-ld";
import { siteUrl } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { home, brand } = getDictionary(lang);
  const canonical = localizedHref(lang, "/");

  return {
    title: { absolute: home.meta.title },
    description: home.meta.description,
    alternates: { canonical, languages: languageAlternates("/") },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: brand.name,
      title: home.meta.title,
      description: home.meta.description,
      locale: lang === "de" ? "de_DE" : "en_US",
      alternateLocale: lang === "de" ? "en_US" : "de_DE",
    },
  };
}

/**
 * Schema.org for facts visible on the home page only (requirement E1). One
 * WebSite entity for both languages (same @id, same root url); the Person
 * links to the about page only once that page is published (config/published.ts).
 */
function homeJsonLd(lang: Locale, qualifications: string[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl.origin}/#website`,
        url: `${siteUrl.origin}/`,
        name: "Appetitologie",
        inLanguage: [...locales],
        publisher: { "@id": `${siteUrl.origin}/#dr-max-dienel` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl.origin}/#dr-max-dienel`,
        name: "Max Dienel",
        honorificPrefix: "Dr. med.",
        jobTitle: qualifications,
        image: new URL(portrait.src, siteUrl).href,
        ...(isPublished(ABOUT_PATH) && { url: new URL(localizedHref(lang, ABOUT_PATH), siteUrl).href }),
      },
    ],
  };
}

/**
 * Home, in the block order of the client's homepage draft
 * (client-focus.md section 7), which replaces requirement.md Stage 2.
 */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { home } = dict;

  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(homeJsonLd(lang, home.doctor.qualifications)),
        }}
      />
      <Hero lang={lang} hero={home.hero} />
      <FactsSection lang={lang} facts={home.facts} />
      <BigQuestion lang={lang} question={home.question} experiment={home.experiment} />
      <DoctorPortrait lang={lang} doctor={home.doctor} />
      <HealthSection lang={lang} healthy={home.healthy} />
      <KnowledgeTeasers lang={lang} knowledge={home.knowledge} />
      <CommunityBand lang={lang} community={home.community} updatedLabel={home.updated} />
    </main>
  );
}
