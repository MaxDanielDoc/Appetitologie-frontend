import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRightIcon } from "lucide-react";
import ogImage from "@/assets/images/og-dietary-recommendations.jpg";
import { CommunityBand } from "@/components/home/CommunityBand";
import { DailyLists } from "@/components/recommendations/DailyLists";
import { FatSection } from "@/components/recommendations/FatSection";
import { FoodPyramid } from "@/components/recommendations/FoodPyramid";
import { GuidelinesSection } from "@/components/recommendations/GuidelinesSection";
import { KollathOrder } from "@/components/recommendations/KollathOrder";
import { NovaSection } from "@/components/recommendations/NovaSection";
import { OfficialAdvice } from "@/components/recommendations/OfficialAdvice";
import { ReviewSection } from "@/components/recommendations/ReviewSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { ShareButton } from "@/components/shared/ShareButton";
import { RECOMMENDATIONS_PATH } from "@/config/navigation";
import { RECOMMENDATIONS_UPDATED } from "@/config/recommendations";
import { getGneContent } from "@/content/gne";
import { getRecommendationsContent } from "@/content/recommendations";
import { isLocale, languageAlternates, localizedHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteUrl } from "@/lib/site";

type Props = PageProps<"/[lang]/wissen/ernaehrungsempfehlungen">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { meta, pyramid } = getRecommendationsContent(lang);
  const canonical = localizedHref(lang, RECOMMENDATIONS_PATH);

  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical, languages: languageAlternates(RECOMMENDATIONS_PATH) },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: getDictionary(lang).brand.name,
      title: meta.title,
      description: meta.description,
      images: [{ url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: pyramid.imageAlt }],
      locale: lang === "de" ? "de_DE" : "en_US",
      alternateLocale: lang === "de" ? "en_US" : "de_DE",
    },
  };
}

/** Breadcrumbs and the article itself; the author is the Person described on Home. */
function pageJsonLd(lang: Locale) {
  const c = getRecommendationsContent(lang);
  const absolute = (path: string) => new URL(path, siteUrl).href;
  const url = absolute(localizedHref(lang, RECOMMENDATIONS_PATH));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.home, item: absolute(localizedHref(lang, "/")) },
          { "@type": "ListItem", position: 2, name: c.name, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: c.name,
        description: c.meta.description,
        mainEntityOfPage: url,
        inLanguage: lang,
        image: absolute(ogImage.src),
        dateModified: RECOMMENDATIONS_UPDATED,
        author: {
          "@type": "Person",
          "@id": `${siteUrl.origin}/#dr-max-dienel`,
          name: "Max Dienel",
          honorificPrefix: "Dr. med.",
        },
      },
    ],
  };
}

/**
 * Dietary recommendations, in the order of the client's documents
 * "4. Update Dietary_Recommendations_EN" and "5. Update Ernaehrungsempfehlungen".
 * Ends with sharing and the community (client-focus.md R1, R4).
 */
export default async function RecommendationsPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getRecommendationsContent(lang);
  const { section } = getGneContent(lang);
  const { home, brand } = getDictionary(lang);

  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <JsonLd data={pageJsonLd(lang)} />
      <header className="container pt-12 pb-[var(--space-xl)] md:pt-16">
        <nav aria-label={c.breadcrumbLabel}>
          <ol className="flex flex-wrap items-center gap-1.5 text-[length:var(--text-sm)] text-ink-3">
            <li className="flex items-center gap-1.5">
              <Link
                href={localizedHref(lang, "/")}
                className="rounded-sm py-1 underline-offset-4 hover:text-tide-800 hover:underline"
              >
                {c.home}
              </Link>
              <ChevronRightIcon aria-hidden="true" className="size-3.5 text-tide-300" />
            </li>
            <li aria-current="page" className="text-ink-2">
              {c.name}
            </li>
          </ol>
        </nav>
        <div className="mt-6 grid items-end gap-y-8 md:grid-cols-12 md:gap-x-[var(--gap-columns)]">
          <div className="min-w-0 md:col-span-7 lg:col-span-8">
            <h1 className="max-w-none text-[length:var(--text-display-s)] text-tide-800">{c.title}</h1>
            <p className="lead mt-4 text-ink-2">{c.lead}</p>
            <p className="mt-3 text-[length:var(--text-sm)] text-ink-3">{brand.byline}</p>
          </div>
          <figure className="border-l-2 border-beet pl-5 md:col-span-5 lg:col-span-4">
            <blockquote className="max-w-[20ch] font-display text-[length:var(--text-2xl)] leading-tight font-semibold text-balance text-tide-900">
              {c.quote.text}
            </blockquote>
            <figcaption className="mt-2 text-ink-2">{c.quote.by}</figcaption>
          </figure>
        </div>
      </header>

      <FoodPyramid content={c.pyramid} />
      <DailyLists content={c.daily} />
      <GuidelinesSection content={c.guidelines} />
      <KollathOrder lang={lang} content={c.kollath} />
      <NovaSection content={c.nova} section={section} />
      <ReviewSection review={c.review} rats={c.rats} section={section} />
      <FatSection lang={lang} content={c.fat} section={section} />
      <OfficialAdvice content={c.official} />

      <section
        aria-labelledby="share-title"
        className="container flex flex-col gap-6 pb-[var(--space-2xl)] md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h2 id="share-title" className="text-[length:var(--text-2xl)] text-tide-800">
            {c.share.title}
          </h2>
          <p className="mt-2 text-ink-2">{c.share.text}</p>
        </div>
        <ShareButton title={c.name} labels={c.share} />
      </section>
      <CommunityBand lang={lang} community={home.community} />
    </main>
  );
}
