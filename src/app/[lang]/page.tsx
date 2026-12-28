import type { Metadata } from "next";
import { notFound } from "next/navigation";
import portrait from "@/assets/images/dr-med-max-dienel-portrait.jpg";
import { CommunityBand } from "@/components/home/CommunityBand";
import { DoctorPortrait } from "@/components/home/DoctorPortrait";
import { FoodHistory } from "@/components/home/FoodHistory";
import { HealthSection } from "@/components/home/HealthSection";
import { Hero } from "@/components/home/Hero";
import { InteractiveFactStats } from "@/components/home/InteractiveFactStats";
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
function homeJsonLd(
  lang: Locale,
  qualifications: string[],
  meta: { title: string; description: string },
) {
  const pageUrl = new URL(localizedHref(lang, "/"), siteUrl).href;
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
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: lang,
        isPartOf: { "@id": `${siteUrl.origin}/#website` },
        author: { "@id": `${siteUrl.origin}/#dr-max-dienel` },
        about: [
          { "@type": "Thing", name: lang === "de" ? "Hochverarbeitete Lebensmittel (UPF)" : "Ultra-processed food (UPF)" },
          { "@type": "Thing", name: lang === "de" ? "Ernährungsmedizin" : "Nutritional medicine" },
        ],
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
    <main id="main" tabIndex={-1} className="home-main flex-1 bg-night text-night-ink-2 outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            homeJsonLd(lang, home.doctor.qualifications, home.meta),
          ),
        }}
      />
      <Hero lang={lang} hero={home.hero} doctor={home.doctor} />
      <InteractiveFactStats
        lang={lang}
        hero={home.hero}
        facts={home.facts}
        question={home.question}
      />
      <DoctorPortrait lang={lang} doctor={home.doctor} variant="intro" />
      <HealthSection lang={lang} healthy={home.healthy} />
      <KnowledgeTeasers lang={lang} knowledge={home.knowledge} />
      <FoodHistory lang={lang} history={home.experiment.history} />
      <DoctorPortrait lang={lang} doctor={home.doctor} variant="story" />
      <CommunityBand lang={lang} community={home.community} />
    </main>
  );
}
