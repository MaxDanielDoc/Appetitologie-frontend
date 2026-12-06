/**
 * Global Nutrition Experiment section (requirement.md Stage 3). Paths are
 * logical German slugs; use localizedHref() for the public URL. The subpage
 * slugs are proposals until open question Q1 is answered.
 */
export const GNE_PATH = "/globales-ernaehrungs-experiment";

export const GNE_PAGES = {
  landing: GNE_PATH,
  timeline: `${GNE_PATH}/zeitleiste`,
  family: `${GNE_PATH}/generationen-familiengeschichten`,
  world: `${GNE_PATH}/welt-entdecken`,
  quiz: `${GNE_PATH}/untersuchungen-quiz`,
  evidence: `${GNE_PATH}/belege-quellen`,
} as const;

export type GnePageKey = keyof typeof GNE_PAGES;

/** Order of the section's sub-navigation. */
export const GNE_ORDER: readonly GnePageKey[] = [
  "landing",
  "timeline",
  "family",
  "world",
  "quiz",
  "evidence",
];

/** Anchor of the share-your-story form on the family page. */
export const SHARE_STORY_ANCHOR = "geschichte-teilen";
