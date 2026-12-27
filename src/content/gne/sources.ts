/**
 * Sources for the Global Nutrition Experiment pages (requirement 1.5: every
 * timeline entry and claim carries its source). Each entry was checked
 * against the publisher's page or the PubMed record via Europe PMC on
 * 2026-11-21. Citations are language-neutral; labels come from the content.
 */
export interface Source {
  authors: string;
  title: string;
  published: string;
  /** Omitted when the work has no stable online address. */
  href?: string;
}

export const SOURCES = {
  lancet2025: {
    authors: "Monteiro CA, Louzada ML, Steele-Martinez E, et al.",
    title: "Ultra-processed foods and human health: the main thesis and the evidence",
    published: "The Lancet 2025;406(10520):2667-2684",
    href: "https://doi.org/10.1016/S0140-6736(25)01565-X",
  },
  /** Checked against the BMJ record on 2026-11-29: 45 pooled analyses, 9,888,373 participants, direct associations with 32 health parameters. */
  lane2024: {
    authors: "Lane MM, Gamage E, Du S, et al.",
    title:
      "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses",
    published: "BMJ 2024;384:e077310",
    href: "https://doi.org/10.1136/bmj-2023-077310",
  },
  hall2019: {
    authors: "Hall KD, Ayuketah A, Brychta R, et al.",
    title:
      "Ultra-processed diets cause excess calorie intake and weight gain: an inpatient randomized controlled trial of ad libitum food intake",
    published: "Cell Metabolism 2019;30(1):67-77.e3",
    href: "https://doi.org/10.1016/j.cmet.2019.05.008",
  },
  cdc2025: {
    authors: "National Center for Health Statistics (CDC)",
    title:
      "Ultra-processed food consumption in youth and adults: United States, August 2021 to August 2023",
    published: "NCHS Data Brief No. 536, August 2025",
    href: "https://www.cdc.gov/nchs/products/databriefs/db536.htm",
  },
  levine2023: {
    authors: "Levine H, Jørgensen N, Martino-Andrade A, et al.",
    title:
      "Temporal trends in sperm count: a systematic review and meta-regression analysis of samples collected globally in the 20th and 21st centuries",
    published: "Human Reproduction Update 2023;29(2):157-176",
    href: "https://doi.org/10.1093/humupd/dmac035",
  },
  eatonKonner1997: {
    authors: "Eaton SB, Eaton SB III, Konner MJ",
    title: "Paleolithic nutrition revisited: a twelve-year retrospective on its nature and implications",
    published: "European Journal of Clinical Nutrition 1997;51(4):207-216",
    href: "https://doi.org/10.1038/sj.ejcn.1600389",
  },
  price1939: {
    authors: "Price WA",
    title: "Nutrition and Physical Degeneration",
    published: "1939; free online edition",
    href: "http://journeytoforever.org/farm_library/price/pricetoc.html",
  },
  priceDe2020: {
    authors: "Price WA",
    title: "Ernährung und körperliche Degeneration",
    published: "Mobiwell Verlag 2020 (German edition)",
  },
  pottenger: {
    authors: "Wikipedia",
    title: "Francis M. Pottenger Jr.",
    published: "Accessed 21 November 2026",
    href: "https://en.wikipedia.org/wiki/Francis_M._Pottenger_Jr.",
  },
  davidson2014: {
    authors: "Davidson R",
    title: "Pottenger's cats revisited: a classic example of a nutritional deficiency of taurine",
    published: "The FASEB Journal 2014;28(S1):820.4",
    href: "https://doi.org/10.1096/fasebj.28.1_supplement.820.4",
  },
  dge2012: {
    authors: "Siebenand S",
    title: "Das Hormon der Streithähne (Vitamin D)",
    published: "Pharmazeutische Zeitung 06/2012, 6 February 2012",
    href: "https://www.pharmazeutische-zeitung.de/?id=40818",
  },
  smithsonianErectus: {
    authors: "Smithsonian Human Origins Program",
    title: "Homo erectus",
    published: "Updated 3 January 2024",
    href: "https://humanorigins.si.edu/evidence/human-fossils/species/homo-erectus",
  },
  smithsonianFood: {
    authors: "Smithsonian Human Origins Program",
    title: "Humans change the world",
    published: "Accessed 21 November 2026",
    href: "https://humanorigins.si.edu/human-characteristics/humans-change-world",
  },
  /* Dietary recommendations page; citations checked against Crossref on 2026-12-07. */
  monteiro2010: {
    authors: "Monteiro CA, Levy RB, Claro RM, Castro IRR, Cannon G",
    title:
      "A new classification of foods based on the extent and purpose of their processing",
    published: "Cadernos de Saúde Pública 2010;26(11):2039-2049",
    href: "https://doi.org/10.1590/s0102-311x2010001100005",
  },
  predimed2018: {
    authors: "Estruch R, Ros E, Salas-Salvadó J, et al.",
    title:
      "Primary prevention of cardiovascular disease with a Mediterranean diet supplemented with extra-virgin olive oil or nuts",
    published: "New England Journal of Medicine 2018;378(25):e34",
    href: "https://doi.org/10.1056/NEJMoa1800389",
  },
  ke2024: {
    authors: "Ke Y, Fan H, Zhao Y, et al.",
    title:
      "Olive oil intake and cardiovascular disease, cancer, and all-cause mortality: a systematic review and dose-response meta-analysis of prospective cohort studies",
    published: "Food & Function 2024;15(9):4668-4681",
    href: "https://doi.org/10.1039/d3fo05246j",
  },
  pure2017: {
    authors: "Dehghan M, Mente A, Zhang X, et al.",
    title:
      "Associations of fats and carbohydrate intake with cardiovascular disease and mortality in 18 countries from five continents (PURE): a prospective cohort study",
    published: "The Lancet 2017;390(10107):2050-2062",
    href: "https://doi.org/10.1016/S0140-6736(17)32252-3",
  },
  sydney2013: {
    authors: "Ramsden CE, Zamora D, Leelarthaepin B, et al.",
    title:
      "Use of dietary linoleic acid for secondary prevention of coronary heart disease and death: evaluation of recovered data from the Sydney Diet Heart Study and updated meta-analysis",
    published: "BMJ 2013;346:e8707",
    href: "https://doi.org/10.1136/bmj.e8707",
  },
  minnesota2016: {
    authors: "Ramsden CE, Zamora D, Majchrzak-Hong S, et al.",
    title:
      "Re-evaluation of the traditional diet-heart hypothesis: analysis of recovered data from Minnesota Coronary Experiment (1968-73)",
    published: "BMJ 2016;353:i1246",
    href: "https://doi.org/10.1136/bmj.i1246",
  },
} as const satisfies Record<string, Source>;

export type SourceKey = keyof typeof SOURCES;

/** "author" marks a statement that rests on Dr. Max Dienel's own summary. */
export type SourceRef = SourceKey | "author";
