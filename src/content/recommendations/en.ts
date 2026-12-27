import type { RecommendationsContent } from "./types";

/** Dr. Max's text from "4. Update Dietary_Recommendations_EN.docx" (November 2026). */
export const en: RecommendationsContent = {
  meta: {
    title: "Dietary recommendations: eat real food | Appetitologie",
    description:
      "What to eat every day and what to avoid: Dr. med. Max Dienel on natural fats, Kollath's order of food, the NOVA classification and what the studies show.",
  },
  breadcrumbLabel: "Breadcrumb",
  home: "Home",
  name: "Dietary recommendations",
  title: "Dietary Recommendations",
  lead: "How to stay fit and healthy!",
  quote: { text: "“Let our food be as natural as possible!”", by: "Prof. Kollath" },
  pyramid: {
    title: "The food pyramid",
    imageAlt:
      "Food pyramid of four shelves: vegetables, fruit, oil, butter and water at the bottom, then fish, meat, eggs, nuts and milk, then wholegrain bread, pasta and potatoes, with crisps, soft drinks, cake and sugar at the top",
    tiers: [
      { title: "Avoid as far as possible", text: "Sweets, sugar, soft drinks, white flour products, industrial fats" },
      { title: "Eat little", text: "Wholegrain bread, pasta, oats and rice, potatoes" },
      {
        title: "Eat more often",
        text: "Fish, meat, liver and other organ meats, eggs, nuts, legumes, dairy products",
      },
      { title: "Eat plenty", text: "Fruit, vegetables, natural fats, water" },
    ],
  },
  daily: {
    title: "What to avoid and what to eat every day",
    avoid: {
      title: "Avoid",
      items: [
        "**Sugar, sweets and soft drinks** (cola, lemonade, shandy, etc.)",
        "**Refined-flour products** (bread or pasta made from “regular” flour, white rice)",
        "**Refined industrial fats** (margarine, deep-frying fats, all oils that are **not** cold-pressed)",
        "**Highly processed foods (UPF = ultra-processed foods)** (e.g. vegan sausages, artificial spreads, ready meals, potato chips)",
      ],
    },
    eat: {
      title: "Eat daily",
      items: [
        "**Plenty of fresh fruit and vegetables (salads)**",
        "**Ideally at least 1/3 raw food**",
        "**Plenty of natural fats:** nuts, **cold-pressed** oils, butter, cream, lard",
        "**If grains, then wholegrain** (bread, rice, pasta)",
        "**Drink only mineral or tap water**",
      ],
      notesLabel: "Notes",
      notes: [
        "Organic whenever possible",
        "All vegetables can also be eaten raw",
        "Please eat root and leafy vegetables every day",
      ],
    },
    rest: "All other foods not mentioned may be enjoyed daily.",
    recommendationLabel: "My recommendation",
    recommendation: "Eat plenty of natural fats, and only a little sugar and bread",
    liver: "**Liver** and organ meats are especially rich in vitamins.",
    studiesLink: "Scientific studies (see also below)",
  },
  guidelines: {
    date: "January 2026",
    title: "“Dietary Guidelines for Americans”",
    paragraphs: [
      "In January 2026, U.S. Secretary of Health Robert F. Kennedy Jr. published new “Dietary Guidelines for Americans”. In these guidelines, **he turned the classic food pyramid upside down**.",
    ],
    motto: "“Eat Real Food”",
    after: [
      "He recommended eating **plenty of natural fats**, meat, fruit, vegetables and dairy products.",
      "**Grain products and sweets** move down to the tip: they should be eaten only sparingly.",
    ],
    imageAlt:
      "Dietary Guidelines for Americans poster: an upside-down pyramid with protein, dairy, healthy fats, vegetables and fruits at the top and whole grains at the tip below",
    caption: "Poster: realfood.gov, National Design Studio",
  },
  kollath: {
    title: "The Order of Our Food according to Prof. Kollath",
    period: "In the 1960s",
    intro:
      "Prof. Kollath, the “father of whole-food nutrition”, postulated: “Let our food be as natural as possible”!",
    scale: {
      from: "**living**, **unprocessed** foods (such as an apple)",
      to: "**dead** foods",
      text: "The value of foods decreases from left to right.",
      advice: "Eat as few “preparations” and as many natural foods as possible!",
    },
    chartTitle: "Food chart according to Prof. Werner Kollath",
    regionLabel: "Food chart according to Kollath, scrolls sideways",
    living: "Living foods (Lebensmittel)",
    processed: "Processed foods (Nahrungsmittel)",
    groupLabels: ["Plant", "Animal", "Drinks"],
    stages: [
      {
        name: "natural",
        groups: [
          [
            { name: "Grains" },
            { name: "Nuts, seeds, oilseeds" },
            { name: "Fruit" },
            { name: "Salads" },
            { name: "Vegetables" },
            { name: "Fresh herbs" },
            { name: "Honey", note: "cold-extracted" },
          ],
          [{ name: "Eggs" }, { name: "Breast milk" }, { name: "Raw milk", note: "e.g. cow’s, sheep’s, goat’s milk" }],
          [{ name: "Spring water" }],
        ],
      },
      {
        name: "mechanically altered",
        groups: [
          [
            { name: "Freshly ground, germinable grain" },
            { name: "Nuts", note: "freshly ground" },
            { name: "Cold-pressed oils" },
            { name: "Fruit salad", note: "from fresh fruit" },
            { name: "Raw vegetables", note: "root, flower, leaf, stem and fruit vegetables" },
            { name: "Raw jam" },
          ],
          [{ name: "Raw meat" }, { name: "Raw milk products", note: "e.g. butter, cream" }],
          [{ name: "Fresh fruit juices, tap water", note: "without chemical additives" }],
        ],
      },
      {
        name: "fermented",
        detail: "bacteria, yeasts, own enzymes",
        groups: [
          [
            { name: "Uncooked, unheated fresh-grain dish" },
            { name: "Fermented vegetables", note: "e.g. sauerkraut and lacto-fermented vegetables" },
          ],
          [
            { name: "Tartare" },
            {
              name: "Fermented milk products from raw milk",
              note: "e.g. cheese, quark, sour cream, yoghurt, soured milk, kefir, buttermilk, whey",
            },
          ],
          [{ name: "Alcoholic fermented drinks", note: "e.g. cider, wine, organic beer" }],
        ],
      },
      {
        name: "heated",
        groups: [
          [
            { name: "Wholegrain bread, cakes, pastries", note: "from freshly ground grain" },
            { name: "Cooked dishes", note: "e.g. brown rice, potatoes, wholegrain pasta, millet, legumes" },
            { name: "Cooked fruit", note: "e.g. baked apples, stewed fruit" },
            { name: "Cooked vegetables" },
          ],
          [
            { name: "Meat, fish, eggs", note: "fried or boiled" },
            { name: "Heated (pasteurised) milk and milk products" },
          ],
          [{ name: "Tea, fresh vegetable broth, grain coffee" }],
        ],
      },
      {
        name: "preserved",
        detail: "heating, drying, preservatives",
        groups: [
          [
            { name: "Long-life baked goods", note: "e.g. cakes, crispbread, rusks" },
            { name: "Canned fruit", note: "e.g. jam" },
            { name: "Dried fruit" },
            { name: "Canned vegetables" },
            { name: "Baby food", note: "e.g. vegetables in jars" },
          ],
          [
            { name: "Canned meat and fish", note: "e.g. meat, fish, sausage" },
            { name: "UHT milk, UHT cream", note: "UHT = made long-life by ultra-high-temperature treatment" },
            { name: "Sterilised school cocoa" },
          ],
          [{ name: "Fruit and vegetable juices from concentrate" }],
        ],
      },
      {
        name: "prepared",
        detail: "technical processes, isolated nutrients, chemical substances",
        groups: [
          [
            {
              name: "All factory-made sugars and products made from them",
              note: "e.g. granulated sugar, sweets, chocolate",
            },
            {
              name: "Refined flour and refined flour products",
              note: "e.g. white and mixed-grain bread, pastries, “white” pasta, polished “white” rice, starch",
            },
            { name: "Refined oils and margarine" },
            { name: "Vitamin pills, flavourings, growth promoters" },
          ],
          [
            { name: "Animal preparations", note: "e.g. dried egg, meat extract" },
            { name: "Milk powder" },
            { name: "Infant formula" },
          ],
          [{ name: "Artificial drinks", note: "e.g. cola, alcopops, lemonades, etc." }],
        ],
      },
    ],
    footnote: "The value of our daily food decreases from left to right.",
    footnoteStrong: "Cooked, preserved, prepared = the daily food of most people!",
    credit:
      "The order of our food according to Prof. Kollath. From the book of the same name (“Die Ordnung unserer Nahrung”), courtesy of emu-Verlag, Lahnstein.",
    illustrated: {
      title: "The chart in pictures",
      alt: "Hand-drawn food chart according to Kollath with six columns from natural to prepared; its content is given as text in the chart above",
      credit:
        "Food table according to Prof. Kollath: The order of our food. Modified by Andrea Dornisch, illustration: W. Schönberger. Courtesy of emu-Verlag, Lahnstein.",
      open: "View the chart full size",
    },
  },
  nova: {
    title: "The NOVA classification",
    before: [
      "Nevertheless, for many decades official nutritional medicine showed practically no interest in the degree to which foods are processed. Researchers only studied individual nutrients.",
      "It was only through the work of the Brazilian nutrition researcher Carlos Augusto **Monteiro** that the degree of food processing became a topic in official nutritional medicine as well.",
    ],
    year: "2009",
    coined:
      "Monteiro coined the term “ultra-processed foods” (UPF) and subsequently developed the **NOVA classification**.",
    intro:
      "The **NOVA classification** differs from existing food classifications. Instead of grouping foods by their content of energy, salt, fat or sugar, the four-level NOVA system is based on the **degree of processing**.",
    labels: { processing: "Processing", examples: "Examples", advice: "Recommendation" },
    groups: [
      {
        name: "Unprocessed or minimally processed foods",
        processing:
          "dried, crushed, ground, portioned, filtered, roasted, cooked, alcohol-free fermentation, pasteurised, chilled, frozen, pickled",
        purpose: "to make them edible or to preserve them",
        examples: [
          "plant foods, e.g. vegetables, fruit, herbs, nuts, seeds, grains (flour)",
          "animal foods, e.g. meat/offal, fish, eggs, milk, yoghurt, quark, cheese",
          "drinks such as water, tea, coffee",
        ],
        advice: "should make up the **main part** of the daily diet",
      },
      {
        name: "Processed culinary ingredients",
        processing: "pressed, refined, crushed, ground, dried",
        purpose: "obtained from group 1; processing serves a longer shelf life",
        examples: ["vegetable oils", "butter", "sugar", "salt"],
        advice: "in **small amounts** for seasoning/preparing fresh dishes",
      },
      {
        name: "Processed foods",
        processing: "smoked, cured, baked, boiled, cooked, preserved",
        examples: ["bread/rolls", "jams/spreads", "pickled vegetables", "canned foods", "beer and wine", "cheese"],
        advice: "eat in rather **small amounts**, as an addition to foods from group 1",
      },
      {
        name: "Ultra-processed foods and drinks",
        processing:
          "further processed foods from group 1, additives, further processed food components (e.g. soy protein isolate, maltodextrin, corn syrup, invert sugar)",
        purpose: "to make durable, ready-to-eat and tasty products",
        examples: [
          "soft drinks",
          "sweet and savoury snacks",
          "frozen meals/instant products",
          "reconstituted meat and fish products",
        ],
        advice: "**avoid** as far as possible / eat only in **small amounts**",
      },
    ],
    grain: {
      before: "In conventional food groupings such as the",
      pyramid: { label: "food pyramid", href: "https://en.wikipedia.org/wiki/Food_pyramid_(nutrition)" },
      middle: ", the category “grain products” includes both",
      good: { label: "wholegrain bread", href: "https://en.wikipedia.org/wiki/Whole-wheat_bread" },
      and: "and",
      bad: { label: "sugared, highly processed cornflakes", href: "https://en.wikipedia.org/wiki/Corn_flakes" },
      after: "even though they differ greatly in how healthy they are.",
    },
    comment:
      "I find it somewhat hard to understand why sugar added at home and industrial oils belong to group 2 rather than group 4.",
    commentStrong: "Nevertheless, I am very glad that the NOVA classification has become established in research.",
    commentBy: "Dr. med. Max Dienel",
  },
  review: {
    intro:
      "There is now a wealth of **studies** analysing the consequences of a high intake of ultra-processed foods.",
    title: "The largest “umbrella review” to date",
    figures: [
      { value: "14", label: "meta-analyses" },
      { value: "45", label: "pooled analyses" },
      { value: "almost 10 million", label: "participants" },
      { value: "32", label: "health outcomes" },
    ],
    crowd: {
      canvas:
        "Dot crowd: the participants gather into 14 meta-analyses and 45 pooled analyses; 32 of them are marked as linked to a higher risk",
      scale: "1 dot = 1,000 participants. How they are split between the groups is schematic.",
      linked: "32 linked to a higher risk",
      notLinked: "13 without a clear link",
    },
    lead: "Highly processed foods (UPF) showed adverse associations with 32 health outcomes:",
    outcomes: [
      {
        title: "The most pronounced increases with UPF were in:",
        items: ["Cardiovascular mortality", "All-cause mortality", "Type 2 diabetes", "Overweight"],
      },
      {
        title: "Interestingly, UPF were also associated with a marked increase in mental disorders, such as:",
        items: ["Depression", "Sleep disorders", "Anxiety disorders"],
      },
    ],
    summaryTitle: "Here is the study’s visual summary",
    summaryAlt:
      "BMJ visual abstract: higher exposure to ultra-processed foods was associated with a higher risk in 32 of 45 pooled analyses (71%); 9,888,373 participants; outcomes arranged by quality and credibility of the evidence",
    summaryCredit: "Graphic: © 2024 BMJ Publishing Group Ltd",
    open: "View the graphic full size",
  },
  rats: {
    title: "Rat feeding experiment",
    by: "Carried out by American school students",
    foodLabel: "Food",
    observationLabel: "Observation after 37 days",
    pairs: [
      {
        name: "Pair 1",
        alt: "Drawing: two rats with a corn cob",
        food: ["Grains, carrots", "Beets", "Fruit"],
        observed: ["happy, calm", "healthy", "could be handled"],
      },
      {
        name: "Pair 2",
        alt: "Drawing: two rats at a cake",
        food: ["Pudding", "Cake", "Milkshakes", "Soda", "Canned fruit"],
        observed: ["nervous, thin", "hyperactive, biting", "discoloured fur", "smaller than pair 1"],
      },
    ],
    paragraphs: [
      "This feeding experiment by school students in the 1980s already raised the suspicion that highly processed foods make us unhappy. The large umbrella review has now confirmed this: **A high intake of UPF is associated with more depression, anxiety disorders and sleep disorders.**",
    ],
    credit:
      "Courtesy of Friedrich Klammrot, from the book “Unkonzentriert, aggressiv, überaktiv” (Unfocused, aggressive, overactive).",
    after: [
      "Since the introduction of the NOVA classification, the harmful health effects of highly processed foods have also been **scientifically recognised**.",
      "Nevertheless, **consumption keeps rising worldwide** year after year. Unfortunately, policymakers have so far done little to curb this steadily growing consumption.",
    ],
  },
  fat: {
    claimIntro: "Since the 1950s it has been claimed:",
    claim: "“Animal fat is harmful. Eat more carbohydrates and less fat.”",
    title: "Numerous studies now show: this was a mistake",
    studies: [
      {
        title: "PREDIMED study",
        figure: "7445",
        figureLabel: "participants",
        text: "In the Spanish randomised PREDIMED study, after 5 years the group that consumed up to 1 litre of cold-pressed olive oil per week had the fewest deaths.",
        source: "predimed2018",
      },
      {
        title: "Meta-analyses by Yamin Ke et al.",
        figure: "2,710,351",
        figureLabel: "participants",
        text: "One of the largest recent meta-analyses (Food & Function 2024), evaluating 30 studies: higher olive oil intake was associated with a lower risk of cardiovascular disease (RR 0.85), coronary heart disease (RR 0.85) and cardiovascular mortality (RR 0.77), as well as lower all-cause mortality (RR 0.85).",
        source: "ke2024",
      },
      {
        title: "PURE study",
        figure: "135,335",
        figureLabel: "people over 7 years",
        text: "PURE, Dehghan et al., Lancet 2017 (18 countries): high carbohydrate intake was associated with higher all-cause mortality (highest vs. lowest quintile HR 1.28, i.e. 28% higher), but not with cardiovascular events. Intake of total fat and of each type of fat, including saturated fat, was associated with lower all-cause mortality (total fat HR 0.77 = 23% lower).",
        source: "pure2017",
        extraLink: {
          label: "Record at scholars.aku.edu",
          href: "https://scholars.aku.edu/en/publications/associations-of-fats-and-carbohydrate-intake-with-cardiovascular-/",
        },
      },
    ],
    visuals: {
      bottle: { value: "up to 1 litre", label: "of cold-pressed olive oil per week" },
      risk: {
        title: "Lower risk with higher olive oil intake",
        rows: [
          { label: "Cardiovascular disease", less: 15 },
          { label: "Coronary heart disease", less: 15 },
          { label: "Cardiovascular mortality", less: 23 },
          { label: "All-cause mortality", less: 15 },
        ],
      },
      balance: {
        title: "All-cause mortality, highest vs. lowest intake",
        carbs: { label: "Carbohydrates", more: 28 },
        fat: { label: "Total fat", less: 23 },
      },
    },
    limits:
      "Unfortunately, placebo-controlled, double-blind studies like those for drugs are not possible in nutritional medicine. Most nutrition studies are purely observational. Only a few studies (such as PREDIMED) have tested the effect of individual foods in a controlled way.",
    holdsTitle: "Nevertheless, the following holds",
    good: "**Natural, cold-pressed vegetable oils** are associated with **lower mortality** in all studies.",
    bad: "**Highly processed carbohydrates** (white flour, sugar, soft drinks) are associated with **higher mortality**.",
    butter:
      "In observational studies, a high intake of **butter and lard** is associated with a slightly higher death rate (however, it is unclear to what extent the results are distorted by the fact that butter eaters also eat more bread).",
    margarine:
      "In direct comparison trials in which butter was replaced by margarine, however, the **death rate was higher with margarine.**",
    nowIntro: "We now know:",
    now: "Fat doesn’t make you fat.",
    nowText:
      "Excess weight is caused by too many highly processed carbohydrates (especially sugar, sweets and refined-flour products).",
    nowStrong: "So please eat more natural fats and fewer highly processed carbohydrates.",
    book: {
      label: "A fascinating book on the subject",
      title: "“Mehr Fett!” (More Fat!)",
      text: "Why we need more fat to be healthy and slim – a declaration of love for an unjustly demonised nutrient",
      by: "by Ulrike Gonder and Dr. Nicolai Worm, systemed Verlag 2010 (in German)",
    },
    history: {
      label: "Another argument from our nutritional history",
      text: "Grain products, and sugar above all, are not species-appropriate foods for us humans.",
      link: "See: History of Human Nutrition",
    },
  },
  official: {
    title: "Dietary recommendations used to advise considerably more carbohydrates than they do today",
    steps: [
      { when: "1990s", text: "The **WHO** recommended getting 55 to 75% of energy from carbohydrates.", energy: { carbs: 55, upTo: 75 } },
      {
        when: "for decades",
        text: "The **German Nutrition Society (DGE)** had recommended “eating plenty of grain products and potatoes and little fat.”",
      },
      {
        when: "since 2017",
        text: "this recommendation has been dropped:",
        link: {
          label:
            "Deutsches Ärzteblatt 38/2017 “Ernährung: Regeln weitreichend überarbeitet” (Nutrition: rules extensively revised)",
          href: "https://www.aerzteblatt.de/archiv/ernaehrung-regeln-weitreichend-ueberarbeitet-3dba8145-92aa-470d-a15f-ba5455a5a8c3",
        },
      },
      {
        when: "today",
        energy: { carbs: 50, fat: 30 },
        text: "however, the DGE still recommends getting more than 50% of energy from carbohydrates and only 30% from fat. One third of the DGE nutrition circle consists of carbohydrates, with only a very narrow strip for fats.",
        link: {
          label: "DGE nutrition circle",
          href: "https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/",
        },
      },
    ],
    energyLabels: { carbs: "Carbohydrates", fat: "Fat" },
    against:
      "This does not match current study results, in which a high proportion of cold-pressed vegetable oils shows a protective effect (see the PURE and PREDIMED studies above).",
    changed:
      "The recommendations have changed, however, in that carbohydrates should come mainly from wholegrain products, and highly processed foods “such as sausages, pastries, sweets, fast food and ready meals are best left alone”.",
  },
  share: {
    title: "Pass the recommendations on",
    text: "Do you know someone this page would help?",
    button: "Share this page",
    copied: "Link copied",
    failed: "Copying didn’t work. Please copy the address from the address bar.",
  },
};
