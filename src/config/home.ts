import type { Dictionary } from "@/i18n/get-dictionary";
import { GNE_PAGES } from "./gne";
import {
  BLOG_PATH,
  GENERATIONS_PATH,
  NUTRITION_SECTION_PATH,
  RECOMMENDATIONS_PATH,
} from "./navigation";

type ConditionKey = keyof Dictionary["home"]["healthy"]["conditions"];

/**
 * Home page routes (requirement.md Stage 2). Paths are logical German slugs.
 * Where the Master Plan gives no URL yet, the link points at the nearest
 * section page and is listed in requirement.md (Q1).
 */
export const EXPERIMENT_PATH = GNE_PAGES.landing;
/** The three experiment entries on Home, in the order of home.experiment.entries. */
export const EXPERIMENT_ENTRY_PATHS = [GNE_PAGES.timeline, GNE_PAGES.world, GNE_PAGES.family] as const;
export const CONSULTATION_PATH = "/beratung";
export const ABOUT_PATH = "/ueber-dr-dienel";
/** Knowledge pages from the client's homepage draft (slugs proposed, client-focus.md Q-E). */
export { BLOG_PATH, GENERATIONS_PATH, RECOMMENDATIONS_PATH };
export const NEWSLETTER_PATH = "/blog#newsletter";
/** Slugs assumed from German convention until Q1 is answered. */
export const IMPRESSUM_PATH = "/impressum";
export const PRIVACY_PATH = "/datenschutz";

/** Same-page target of the hero's "See the facts". */
export const FACTS_ANCHOR = "fakten";

/** CDC NCHS Data Brief 536: share of daily calories from UPF, people aged 1+, 2021-2023. */
export const UPF_CALORIE_SHARE = 55;

/**
 * Date of the last real content change on the site, shown as "As of" in the footer
 * (requirement A6: change it only with a meaningful content change).
 */
export const SITE_UPDATED = "2026-12-16";

/** "Who are the UPF Educators?" (client draft 9). Slug proposed; the page is not built yet. */
export const UPF_EDUCATORS_PATH = "/upf-aufklaerer";

/**
 * The ten conditions from the client's homepage draft, in its order. Labels
 * come from home.healthy.conditions. Vitamin D and old age have no topic
 * page in the plan yet (Q14): vitamin D links to the section, old age to
 * the fit-and-vital page until the topic list is confirmed.
 */
export const HOME_CONDITIONS: readonly { key: ConditionKey; path: string }[] = [
  { key: "osteoarthritis", path: "/arthrose-ernaehrung" },
  { key: "atherosclerosis", path: "/arteriosklerose-verhindern" },
  { key: "weightLoss", path: "/abnehmen-appetit" },
  { key: "vitaminD", path: NUTRITION_SECTION_PATH },
  { key: "immune", path: "/abwehrkraefte-staerken" },
  { key: "dementia", path: "/alzheimer-vorbeugen" },
  { key: "cancer", path: "/krebs-ernaehrung" },
  { key: "adhd", path: "/ads-ernaehrung" },
  { key: "infant", path: "/saeuglinge-appetit" },
  { key: "fitVital", path: "/fit-vital-ernaehrung" },
];

/**
 * Proportions of the compressed year (Dr. Max's figures): 363 days,
 * 1.8 days and 39 minutes. Used as widths of the year strip.
 */
const DAYS = { stoneAge: 363, agricultural: 1.8, industrial: 39 / (24 * 60) };
const TOTAL = DAYS.stoneAge + DAYS.agricultural + DAYS.industrial;
export const YEAR_STRIP_SHARES = {
  stoneAge: (DAYS.stoneAge / TOTAL) * 100,
  agricultural: (DAYS.agricultural / TOTAL) * 100,
  industrial: (DAYS.industrial / TOTAL) * 100,
};
