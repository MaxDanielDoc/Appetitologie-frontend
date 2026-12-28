import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * Site navigation (requirement.md 1.1). Paths are logical German slugs;
 * use localizedHref() to build the public URL for a language.
 */

type NavKey = keyof Dictionary["nav"];
type AreaKey = keyof Dictionary["nutrition"]["areas"];
type TopicKey = keyof Dictionary["nutrition"]["topics"];

export type LegalCheck = "none" | "wording" | "required";

export interface Topic {
  key: TopicKey;
  area: AreaKey;
  path: string;
  /** requirement.md Stage 4 "Legal check" column */
  legalCheck: LegalCheck;
}

/** Topic URLs as listed in the Master Plan (root level; see open question Q2). */
const TOPICS: readonly Topic[] = [
  { key: "osteoarthritis", area: "illness", path: "/arthrose-ernaehrung", legalCheck: "wording" },
  { key: "atherosclerosis", area: "illness", path: "/arteriosklerose-verhindern", legalCheck: "wording" },
  { key: "adhd", area: "illness", path: "/ads-ernaehrung", legalCheck: "required" },
  { key: "cancer", area: "illness", path: "/krebs-ernaehrung", legalCheck: "required" },
  { key: "fitVital", area: "fitness", path: "/fit-vital-ernaehrung", legalCheck: "none" },
  { key: "weightLoss", area: "fitness", path: "/abnehmen-appetit", legalCheck: "none" },
  { key: "immune", area: "prevention", path: "/abwehrkraefte-staerken", legalCheck: "wording" },
  { key: "happiness", area: "prevention", path: "/gluecklich-ernaehrung", legalCheck: "none" },
  { key: "infant", area: "family", path: "/saeuglinge-appetit", legalCheck: "wording" },
  { key: "dementia", area: "ageing", path: "/alzheimer-vorbeugen", legalCheck: "required" },
];

/**
 * Topics whose legal (HWG) check is done (decision D1). Titles and URLs of
 * "required" topics must not be published until they are listed here.
 */
const LEGALLY_CLEARED: ReadonlySet<TopicKey> = new Set<TopicKey>([]);

export const AREA_ORDER: readonly AreaKey[] = [
  "illness",
  "fitness",
  "prevention",
  "family",
  "ageing",
];

export function publishedTopics(): Topic[] {
  return TOPICS.filter(
    (t) => t.legalCheck !== "required" || LEGALLY_CLEARED.has(t.key),
  );
}

export const NUTRITION_SECTION_PATH = "/ernaehrung-gesundheit";
export const NUTRITION_OVERVIEW_PATH = "/appetitologie";
export const CONTACT_PATH = "/kontakt";
export const KNOWLEDGE_PATH = "/wissen";
/** Knowledge pages named in the client's homepage draft (slugs proposed, see Q1). */
export const RECOMMENDATIONS_PATH = `${KNOWLEDGE_PATH}/ernaehrungsempfehlungen`;
export const GENERATIONS_PATH = `${KNOWLEDGE_PATH}/langzeitfolgen-generationen`;
export const BLOG_PATH = "/blog";

export type PanelId = "nutrition" | "knowledge" | "about";
/** Panels that are a short list of links (the nutrition panel has its own layout). */
export type ListPanelId = Exclude<PanelId, "nutrition">;

export interface PrimaryNavItem {
  key: NavKey;
  path: string;
  panel?: PanelId;
  /** Shown as a button in the header menus. */
  button?: boolean;
}

/** The main menu, in order. Dietary recommendations is its own item (client draft 9). */
export const PRIMARY_NAV: readonly PrimaryNavItem[] = [
  { key: "home", path: "/" },
  { key: "experiment", path: "/globales-ernaehrungs-experiment" },
  { key: "nutritionHealth", path: NUTRITION_SECTION_PATH, panel: "nutrition" },
  { key: "recommendations", path: RECOMMENDATIONS_PATH },
  { key: "knowledge", path: KNOWLEDGE_PATH, panel: "knowledge" },
  { key: "aboutContact", path: "/ueber-dr-dienel", panel: "about" },
  { key: "consultation", path: "/beratung", button: true },
];

/**
 * Links in the list panels. Knowledge holds the client's Long-Term Effects
 * page (client-focus.md Q-E) and the articles. FAQ, Impressum and Privacy join About once their slugs are decided (Q1).
 */
export const PANEL_LINKS: Record<ListPanelId, readonly { key: NavKey; path: string }[]> = {
  knowledge: [
    { key: "generations", path: GENERATIONS_PATH },
    { key: "articles", path: BLOG_PATH },
  ],
  about: [
    { key: "about", path: "/ueber-dr-dienel" },
    { key: "contact", path: CONTACT_PATH },
  ],
};

function pathMatches(current: string, path: string): boolean {
  if (path === "/") return current === "/";
  return current === path || current.startsWith(`${path}/`);
}

/** Whether a primary item should show as the current section. */
export function isItemActive(item: PrimaryNavItem, current: string): boolean {
  if (pathMatches(current, item.path)) return true;
  if (item.panel === "nutrition") {
    return (
      pathMatches(current, NUTRITION_OVERVIEW_PATH) ||
      TOPICS.some((t) => pathMatches(current, t.path))
    );
  }
  if (!item.panel) return false;
  return PANEL_LINKS[item.panel].some((l) => pathMatches(current, l.path));
}

export function isPathActive(current: string, path: string): boolean {
  return pathMatches(current, path);
}
