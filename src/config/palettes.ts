import type { Locale } from "@/i18n/config";

/**
 * Palette proposals for the client review. The tokens live in app/palettes.css;
 * "current" is tokens.css itself (no data-palette attribute). Temporary: once
 * the client chooses, bake that palette into tokens.css and remove the preview.
 */
export type PaletteId =
  | "current"
  | "frisch"
  | "erde"
  | "medizin"
  | "impact"
  | "hell"
  | "nacht"
  | "warnlabel"
  | "gruenkohl"
  | "apotheke"
  | "kakao";

export interface PaletteOption {
  id: PaletteId;
  name: Record<Locale, string>;
  note: Record<Locale, string>;
  /** page, header, primary, UPF signal, home band, highlight (literal, so every swatch shows its own palette) */
  swatches: readonly string[];
}

export const PALETTES: readonly PaletteOption[] = [
  {
    id: "current",
    name: { de: "Aktuell", en: "Current" },
    note: { de: "Creme, Salbei und Terrakotta", en: "Cream, sage and terracotta" },
    swatches: ["#f6f2e9", "#e4efe8", "#236b4b", "#e0633e", "#121614", "#e0b46b"],
  },
  {
    id: "frisch",
    name: { de: "1 · Frisch & klinisch", en: "1 · Fresh & clinical" },
    note: {
      de: "Nebelweiß, Waldgrün, Mintflächen; Koralle markiert UPF",
      en: "Mist white, forest green, mint panels; coral marks UPF",
    },
    swatches: ["#F7FAF8", "#D8F3DC", "#2D6A4F", "#E76F51", "#40916C", "#1F2933"],
  },
  {
    id: "erde",
    name: { de: "2 · Erdig & redaktionell", en: "2 · Earthy editorial" },
    note: {
      de: "Warmes Creme, tiefes Waldgrün, Ocker; Ziegelrot markiert UPF",
      en: "Warm cream, deep forest, ochre; brick red marks UPF",
    },
    swatches: ["#FBF6EE", "#386641", "#606C38", "#BC4B27", "#DDA15E", "#2B2B26"],
  },
  {
    id: "medizin",
    name: { de: "3 · Medizinische Autorität", en: "3 · Medical authority" },
    note: {
      de: "Kühles Grauweiß, Marineblau, Petrol; Karmesin markiert UPF",
      en: "Cool grey-white, navy, teal; crimson marks UPF",
    },
    swatches: ["#F6F9FB", "#A8DADC", "#1D3557", "#E63946", "#2A9D8F", "#16243D"],
  },
  {
    id: "impact",
    name: { de: "4 · Dunkel & eindringlich", en: "4 · Dark impact" },
    note: {
      de: "Tiefes Anthrazit für große Zahlen, Mint; heiße Koralle markiert UPF",
      en: "Deep charcoal for big numbers, mint; hot coral marks UPF",
    },
    swatches: ["#12161B", "#1B2129", "#74C69D", "#FF6B5E", "#E8EAED", "#8B949E"],
  },
  {
    id: "hell",
    name: { de: "A · Hell", en: "A · Light" },
    note: {
      de: "Hell und ruhig, auch die Startseite; Meeresblau, Koralle markiert UPF",
      en: "Light and calm, home page included; sea blue, coral marks UPF",
    },
    swatches: ["#f9fbfc", "#eaf3fb", "#106299", "#c9302d", "#eff5fb", "#915c08"],
  },
  {
    id: "nacht",
    name: { de: "B · Nacht", en: "B · Night" },
    note: {
      de: "Die ganze Seite dunkel und kräftig; Limette für echtes Essen, Pink markiert UPF",
      en: "The whole site dark and vivid; lime for real food, pink marks UPF",
    },
    swatches: ["#0e0a1b", "#171229", "#87c010", "#fc399d", "#060313", "#d7f144"],
  },
  {
    id: "warnlabel",
    name: { de: "C · Warnlabel", en: "C · Warning label" },
    note: {
      de: "Schwarz-Weiß wie ein Warnhinweis, ein Signalgelb; Rot markiert UPF",
      en: "Black and white like a warning label, one signal yellow; red marks UPF",
    },
    swatches: ["#fcfcfa", "#fce343", "#1b1b1b", "#d40c1a", "#030303", "#fce343"],
  },
  {
    id: "gruenkohl",
    name: { de: "D · Grünkohl", en: "D · Kale" },
    note: {
      de: "Frisch und satt: grüne Bänder auf der Startseite; Tomatenrot markiert UPF",
      en: "Fresh and saturated: green bands on the home page; tomato red marks UPF",
    },
    swatches: ["#f9fbf5", "#e5f0d4", "#1a6f3c", "#b71d00", "#02411e", "#ffdc4f"],
  },
  {
    id: "apotheke",
    name: { de: "E · Apotheke", en: "E · Pharmacy" },
    note: {
      de: "Sanfte Pastelltöne (Flieder, Pfirsich), Pflaume als Schrift; Rot markiert UPF",
      en: "Soft pastels (lilac, peach), plum text; red marks UPF",
    },
    swatches: ["#fcf7fd", "#fee2cf", "#794685", "#b3203a", "#eadff8", "#834b14"],
  },
  {
    id: "kakao",
    name: { de: "F · Kakao", en: "F · Cocoa" },
    note: {
      de: "Die ganze Seite dunkel, warm und gedämpft; Safran, Tomate markiert UPF",
      en: "The whole site dark, warm and muted; saffron, tomato marks UPF",
    },
    swatches: ["#1a120c", "#251a13", "#d89f48", "#ee694f", "#100905", "#fcbe62"],
  },
];

export const PALETTE_IDS: readonly PaletteId[] = PALETTES.map((p) => p.id);
export const PALETTE_STORAGE_KEY = "palette-preview";
/** ?palette=markt opens the site in that palette, e.g. in a link sent to the client. */
export const PALETTE_QUERY_PARAM = "palette";

export const isPaletteId = (value: unknown): value is PaletteId =>
  typeof value === "string" && (PALETTE_IDS as readonly string[]).includes(value);

/**
 * The preview is a review tool, not part of the public site: on in `next dev`,
 * and in a build only with PALETTE_PREVIEW=1 (e.g. a preview deployment).
 */
export const isPalettePreviewEnabled = () =>
  process.env.NODE_ENV === "development" || process.env.PALETTE_PREVIEW === "1";

/**
 * Runs in <head> before first paint (Next.js guide "Preventing flash before
 * hydration"): applies ?palette= (persisting it) or the stored choice. Only
 * allowlisted ids are applied; anything else is ignored.
 */
export const paletteInitScript = `(function(){try{var ids=${JSON.stringify(
  PALETTE_IDS,
)},k=${JSON.stringify(PALETTE_STORAGE_KEY)},q=new URLSearchParams(location.search).get(${JSON.stringify(
  PALETTE_QUERY_PARAM,
)});if(ids.indexOf(q)>-1)localStorage.setItem(k,q);var p=localStorage.getItem(k);if(p&&p!=="current"&&ids.indexOf(p)>-1)document.documentElement.setAttribute("data-palette",p);var s=localStorage.getItem("title-style-preview");if(["fuse","tablets","blister","monitor"].indexOf(s)>-1)document.documentElement.setAttribute("data-title-style",s)}catch(e){}})()`;

/* Hero title styles, shown to the client through the same preview panel. */
export type TitleStyleId = "fuse" | "letters" | "tablets" | "blister" | "monitor";
export const TITLE_STYLES: readonly { id: TitleStyleId; name: Record<Locale, string> }[] = [
  { id: "letters", name: { de: "Buchstaben-Kapseln", en: "Letter capsules" } },
  { id: "fuse", name: { de: "Kapseln verschmelzen", en: "Capsules fuse" } },
  { id: "tablets", name: { de: "Tabletten", en: "Tablets" } },
  { id: "blister", name: { de: "Blisterstreifen", en: "Blister strip" } },
  { id: "monitor", name: { de: "Monitor", en: "Monitor" } },
];
/** The public site's title style; the init script above only sets the others. */
export const DEFAULT_TITLE_STYLE: TitleStyleId = "letters";
export const TITLE_STYLE_STORAGE_KEY = "title-style-preview";
export const isTitleStyleId = (value: unknown): value is TitleStyleId =>
  typeof value === "string" && TITLE_STYLES.some((s) => s.id === value);
