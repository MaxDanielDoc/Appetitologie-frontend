import type { Locale } from "@/i18n/config";
import { de } from "./de";
import { en } from "./en";
import type { GneContent } from "./types";

const content: Record<Locale, GneContent> = { de, en };

/** Section content for a language; both files satisfy GneContent, so a missing key fails the build. */
export function getGneContent(lang: Locale): GneContent {
  return content[lang];
}

export type { GneContent } from "./types";
