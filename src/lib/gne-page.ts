import type { Metadata } from "next";
import { GNE_PAGES, type GnePageKey } from "@/config/gne";
import { getGneContent } from "@/content/gne";
import { languageAlternates, localizedHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteUrl } from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).href;

/**
 * Metadata for a page in the Global Nutrition Experiment section: its own
 * title and description, self canonical, reciprocal hreflang (de, en,
 * x-default) and Open Graph. The OG image comes from [lang]/opengraph-image.
 */
export function gneMetadata(lang: Locale, key: GnePageKey): Metadata {
  const { meta } = getGneContent(lang)[key];
  const { brand, home } = getDictionary(lang);
  const path = GNE_PAGES[key];
  const canonical = localizedHref(lang, path);
  // A page's openGraph object replaces the parent's, so the default image of
  // [lang]/opengraph-image is named here (served at its internal /de|/en path).
  const image = {
    url: `/${lang}/opengraph-image/og`,
    width: 1200,
    height: 630,
    alt: `${brand.name}: ${home.hero.title.replace(/­/g, "")} ${brand.byline}`,
  };
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: brand.name,
      images: [image],
      title: meta.title,
      description: meta.description,
      locale: lang === "de" ? "de_DE" : "en_US",
      alternateLocale: lang === "de" ? "en_US" : "de_DE",
    },
  };
}

/** Schema.org BreadcrumbList matching the visible breadcrumbs. */
export function gneBreadcrumbJsonLd(lang: Locale, key: GnePageKey) {
  const { section } = getGneContent(lang);
  const items = [
    { name: section.home, path: "/" },
    { name: section.name, path: GNE_PAGES.landing },
    ...(key === "landing" ? [] : [{ name: section.nav[key], path: GNE_PAGES[key] }]),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      // Soft hyphens are line-break hints for headings, not part of the name.
      name: item.name.replace(/­/g, ""),
      item: absolute(localizedHref(lang, item.path)),
    })),
  };
}
