import type { SourceKey } from "@/content/gne/sources";

/**
 * Content of the dietary recommendations page. Strings typed RichText may
 * mark bold passages with **double asterisks** (rendered by shared/RichText).
 */
export type RichText = string;

export interface LinkText {
  label: string;
  href: string;
}

/** One of Kollath's six stages; the groups are plant foods, animal foods and drinks. */
export interface KollathStage {
  name: string;
  detail?: string;
  groups: readonly [readonly FoodItem[], readonly FoodItem[], readonly FoodItem[]];
}

export interface FoodItem {
  name: string;
  note?: string;
}

export interface NovaGroup {
  name: string;
  processing: string;
  purpose?: string;
  examples: readonly string[];
  advice: RichText;
}

export interface StudyCard {
  title: string;
  figure: string;
  figureLabel: string;
  text: RichText;
  source: SourceKey;
  /** A second address for the same paper, as given in the client's document. */
  extraLink?: LinkText;
}

export interface RecommendationsContent {
  meta: { title: string; description: string };
  breadcrumbLabel: string;
  home: string;
  name: string;
  title: string;
  lead: string;
  quote: { text: string; by: string };
  /** The four shelves, top to bottom. */
  pyramid: { imageAlt: string; title: string; tiers: readonly { title: string; text: string }[] };
  daily: {
    title: string;
    avoid: { title: string; items: readonly RichText[] };
    eat: {
      title: string;
      items: readonly RichText[];
      /** Remarks belonging to the first item (fruit and vegetables). */
      notesLabel: string;
      notes: readonly string[];
    };
    rest: string;
    recommendationLabel: string;
    recommendation: string;
    liver: RichText;
    studiesLink: string;
  };
  guidelines: {
    date: string;
    title: string;
    paragraphs: readonly RichText[];
    motto: string;
    mottoTranslation?: string;
    after: readonly RichText[];
    imageAlt: string;
    caption: string;
  };
  kollath: {
    title: string;
    period: string;
    intro: string;
    scale: { from: RichText; to: RichText; text: string; advice: string };
    chartTitle: string;
    regionLabel: string;
    living: string;
    processed: string;
    groupLabels: readonly [string, string, string];
    stages: readonly KollathStage[];
    footnote: string;
    footnoteStrong: string;
    credit: string;
    illustrated: { title: string; alt: string; credit: string; open: string };
  };
  nova: {
    title: string;
    before: readonly RichText[];
    year: string;
    coined: RichText;
    intro: RichText;
    labels: { processing: string; examples: string; advice: string };
    groups: readonly NovaGroup[];
    grain: {
      before: string;
      pyramid: LinkText;
      middle: string;
      good: LinkText;
      and: string;
      bad: LinkText;
      after: string;
    };
    comment: string;
    commentStrong: string;
    commentBy: string;
  };
  review: {
    intro: RichText;
    title: string;
    figures: readonly { value: string; label: string }[];
    /** Labels of the dot crowd (CrowdStory). */
    crowd: { canvas: string; scale: string; linked: string; notLinked: string };
    lead: string;
    outcomes: readonly { title: string; items: readonly string[] }[];
    summaryTitle: string;
    summaryAlt: string;
    summaryCredit: string;
    open: string;
  };
  rats: {
    title: string;
    by: string;
    foodLabel: string;
    observationLabel: string;
    pairs: readonly { name: string; alt: string; food: readonly string[]; observed: readonly string[] }[];
    paragraphs: readonly RichText[];
    credit: string;
    after: readonly RichText[];
  };
  fat: {
    claimIntro: string;
    claim: string;
    title: string;
    studies: readonly StudyCard[];
    /** Numbers of the three study pictures (StudyVisuals), taken from the study texts. */
    visuals: {
      bottle: { value: string; label: string };
      risk: { title: string; rows: readonly { label: string; less: number }[] };
      balance: {
        title: string;
        carbs: { label: string; more: number };
        fat: { label: string; less: number };
      };
    };
    limits: string;
    holdsTitle: string;
    good: RichText;
    bad: RichText;
    butter: RichText;
    margarine: RichText;
    nowIntro: string;
    now: string;
    nowText: string;
    nowStrong: string;
    book: { label: string; title: string; text: string; by: string };
    history: { label: string; text: string; link: string };
  };
  official: {
    title: string;
    /** "energy" draws the step's advice as a share of daily energy; upTo is the top of a range. */
    steps: readonly {
      when: string;
      text: RichText;
      link?: LinkText;
      energy?: { carbs: number; upTo?: number; fat?: number };
    }[];
    energyLabels: { carbs: string; fat: string };
    against: string;
    changed: string;
  };
  share: { title: string; text: string; button: string; copied: string; failed: string };
}
