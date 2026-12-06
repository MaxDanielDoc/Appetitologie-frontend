import de from "./dictionaries/de.json";
import en from "./dictionaries/en.json";
import type { Locale } from "./config";

export type Dictionary = typeof de;

// Typing `en` as Dictionary makes the build fail if a key is missing in English.
const dictionaries: Record<Locale, Dictionary> = { de, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
