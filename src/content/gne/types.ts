import type { GnePageKey } from "@/config/gne";
import type { SourceRef } from "./sources";

/** Page metadata: title 30-60 characters, description 120-160 (requirement C). */
export interface PageMeta {
  title: string;
  description: string;
}

export interface Fact {
  figure: string;
  label: string;
  text: string;
  source: SourceRef;
}

export type TimelineTheme = "diet" | "research" | "health";

export interface TimelineEntry {
  id: string;
  date: string;
  theme: TimelineTheme;
  title: string;
  text: string;
  sources: readonly SourceRef[];
  /** Historical observation (requirement 3.6: Price and Pottenger labelled as historical). */
  historical?: boolean;
}

export interface FamilyEntry {
  id: string;
  title: string;
  text: string;
  status: string;
}

export type RegionKey =
  | "alaska"
  | "northAmerica"
  | "southAmerica"
  | "southSea"
  | "switzerland"
  | "newZealand"
  | "usa";

export interface Region {
  key: RegionKey;
  name: string;
  period: string;
  text: string;
  sources: readonly SourceRef[];
  historical?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: readonly string[];
  correct: number;
  explanation: string;
  source: SourceRef;
}

export interface EvidenceItem {
  id: string;
  title: string;
  paragraphs: readonly string[];
  points?: readonly string[];
  sources: readonly SourceRef[];
  historical?: boolean;
  note?: string;
}

export interface GneContent {
  section: {
    name: string;
    nav: Record<GnePageKey, string>;
    subnavLabel: string;
    breadcrumbLabel: string;
    home: string;
    sourceLabel: string;
    sourcesLabel: string;
    authorSource: string;
    historicalLabel: string;
    nextLabel: string;
  };
  landing: {
    meta: PageMeta;
    title: string;
    lead: string;
    sublead: string;
    imageAlt: string;
    intro: readonly string[];
    evidence: { title: string; lead: string; facts: readonly Fact[]; link: string };
    experiment: {
      title: string;
      paragraphs: readonly string[];
      question: string;
    };
    consequences: {
      title: string;
      lead: string;
      diseases: readonly string[];
      paragraphs: readonly string[];
    };
    explore: { title: string; lead: string; cards: Record<Exclude<GnePageKey, "landing">, string> };
    family: { title: string; lead: string; entriesLink: string; shareLink: string };
    why: { title: string; strong: string; text: string };
    meaning: {
      title: string;
      lead: string;
      strong: readonly string[];
      text: string;
      points: readonly string[];
      link: string;
    };
    open: { title: string; strong: string; paragraphs: readonly string[]; question: string };
    act: {
      title: string;
      lead: string;
      individual: { title: string; text: string; link: string };
      political: { title: string; paragraphs: readonly string[]; demands: readonly string[] };
    };
  };
  timeline: {
    meta: PageMeta;
    title: string;
    lead: string;
    filterLabel: string;
    themes: Record<"all" | TimelineTheme, string>;
    entries: readonly TimelineEntry[];
    note: string;
  };
  family: {
    meta: PageMeta;
    title: string;
    lead: readonly string[];
    notProof: string;
    entriesTitle: string;
    entries: readonly FamilyEntry[];
    privacy: string;
    request: { title: string; points: readonly string[] };
    consultation: { title: string; text: string; price: string; link: string };
    share: ShareFormContent;
  };
  world: {
    meta: PageMeta;
    title: string;
    lead: string;
    mapLabel: string;
    legendHistorical: string;
    legendToday: string;
    regions: readonly Region[];
  };
  quiz: {
    meta: PageMeta;
    title: string;
    lead: string;
    quizTitle: string;
    questions: readonly QuizQuestion[];
    check: string;
    correct: string;
    incorrect: string;
    /** "{correct}" and "{total}" are replaced. */
    score: string;
    restart: string;
    investigation: { title: string; lead: string; steps: readonly string[]; note: string };
  };
  evidence: {
    meta: PageMeta;
    title: string;
    lead: string;
    currentTitle: string;
    current: readonly EvidenceItem[];
    historicalTitle: string;
    historical: readonly EvidenceItem[];
    openTitle: string;
    open: readonly EvidenceItem[];
    referencesTitle: string;
  };
}

export interface ShareFormContent {
  title: string;
  lead: string;
  inactive: string;
  fields: {
    name: string;
    email: string;
    emailHint: string;
    generations: string;
    generationsHint: string;
    story: string;
    storyHint: string;
    photos: string;
    photosHint: string;
    purpose: string;
    purposeAssessment: string;
    purposePublish: string;
    purposeBoth: string;
  };
  consent: {
    privacy: string;
    privacyLink: string;
    publication: string;
    publicationHint: string;
    pdf: string;
    pdfPending: string;
  };
  errors: {
    name: string;
    email: string;
    story: string;
    photosType: string;
    photosSize: string;
    photosCount: string;
    privacy: string;
    publication: string;
    summary: string;
  };
  submit: string;
  done: { title: string; text: string; reset: string };
  required: string;
  selectedOne: string;
  /** "{count}" is replaced. */
  selectedMany: string;
}
