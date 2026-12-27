import type { Locale } from "@/i18n/config";
import { de } from "./de";
import { en } from "./en";
import type { RecommendationsContent } from "./types";

const content: Record<Locale, RecommendationsContent> = { de, en };

export function getRecommendationsContent(lang: Locale): RecommendationsContent {
  return content[lang];
}

export type { RecommendationsContent } from "./types";
