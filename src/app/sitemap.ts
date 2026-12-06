import type { MetadataRoute } from "next";
import { PUBLISHED_PATHS } from "@/config/published";
import { languageAlternates, localizedHref, locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

/**
 * Every published route in both languages, each with reciprocal hreflang
 * alternates (itself included). Linked-but-unbuilt pages (they 404 now) stay
 * out. No lastModified: there is no reliable content date yet, and a build
 * timestamp would claim changes that did not happen.
 */
const absolute = (href: string) => new URL(href, siteUrl).href;

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLISHED_PATHS.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([code, href]) => [code, absolute(href)]),
    );
    return locales.map((lang) => ({
      url: absolute(localizedHref(lang, path)),
      alternates: { languages },
    }));
  });
}
