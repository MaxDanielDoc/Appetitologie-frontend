export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "de";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Public URL for a logical (German-slug) path in a given language.
 * German lives at the root, English under /en/ (requirement D1).
 * English slugs are still German until open question Q3 is answered.
 */
export function localizedHref(lang: Locale, path: string): string {
  if (lang === defaultLocale) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/**
 * Strips a leading /de or /en from a pathname. The proxy serves German pages
 * from the internal /de segment, so the server sees "/de/..." while the
 * browser sees "/...". Normalising both keeps hydration consistent.
 */
export function toLogicalPath(pathname: string): string {
  const stripped = pathname.replace(/^\/(?:de|en)(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

/** Reciprocal hreflang alternates for a logical path (requirement D2). */
export function languageAlternates(path: string) {
  return {
    de: localizedHref("de", path),
    en: localizedHref("en", path),
    "x-default": localizedHref(defaultLocale, path),
  };
}
