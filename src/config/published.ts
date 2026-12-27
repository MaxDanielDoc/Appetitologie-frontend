import { GNE_ORDER, GNE_PAGES } from "./gne";
import { RECOMMENDATIONS_PATH } from "./navigation";

/**
 * Routes that exist and return 200 today, as logical (German-slug) paths.
 * Add a path when its page ships. The sitemap lists exactly these, and
 * structured data links only to these, so nothing points at a 404.
 */
export const PUBLISHED_PATHS: readonly string[] = [
  "/",
  ...GNE_ORDER.map((key) => GNE_PAGES[key]),
  RECOMMENDATIONS_PATH,
];

export const isPublished = (path: string) => PUBLISHED_PATHS.includes(path);
