import type { RecommendationsContent } from "./types";

/** Dr. Max's text from "5. Update Ernaehrungsempfehlungen.docx" (November 2026). */
export const de: RecommendationsContent = {
  meta: {
    title: "Ernährungsempfehlungen: natürlich essen | Appetitologie",
    description:
      "Was täglich auf den Teller gehört und was Sie meiden sollten: Dr. med. Max Dienel über naturbelassene Fette, Kollath, die NOVA-Klassifikation und Studien.",
  },
  breadcrumbLabel: "Brotkrumen-Navigation",
  home: "Startseite",
  name: "Ernährungsempfehlungen",
  title: "Die Ernährungs­empfehlungen",
  lead: "So bleiben Sie fit und gesund!",
  quote: { text: "„Lasst unsere Nahrung so natürlich wie möglich!“", by: "Prof. Kollath" },
  pyramid: {
    title: "Die Ernährungspyramide",
    imageAlt:
      "Ernährungspyramide aus vier Regalen: unten Gemüse, Obst, Öl, Butter und Wasser, darüber Fisch, Fleisch, Eier, Nüsse und Milch, dann Vollkornbrot, Nudeln und Kartoffeln, ganz oben Chips, Limonade, Torte und Zucker",
    tiers: [
      { title: "Möglichst vermeiden", text: "Süßwaren, Zucker, Softdrinks, Weißmehlprodukte, Industriefette" },
      { title: "Wenig essen", text: "Brot, Nudeln, Haferflocken und Reis aus Vollkorn, Kartoffeln" },
      {
        title: "Öfters essen",
        text: "Fisch, Fleisch, Leber und innere Organe, Eier, Nüsse, Hülsenfrüchte, Milchprodukte",
      },
      { title: "Viel essen", text: "Obst, Gemüse, naturbelassene Fette, Wasser" },
    ],
  },
  daily: {
    title: "Was Sie meiden und was Sie täglich essen sollten",
    avoid: {
      title: "Vermeiden Sie",
      items: [
        "**Zucker, Süßwaren und Soft-Drinks** (Cola, Limonaden, Radler u. a.)",
        "**Auszugsmehlprodukte** (Brot oder Nudeln aus „normalem“ Mehl, weißer Reis)",
        "**Raffinierte Industrie-Fette** (Margarine, Fritteuse-Fette, alle **nicht** kaltgepressten Öle)",
        "**Hoch verarbeitete Nahrungsmittel (UPF = Ultra Processed Foods)** (z. B. Veggie-Wurst, künstliche Brotaufstriche, Fertig-Gerichte, Kartoffel-Chips)",
      ],
    },
    eat: {
      title: "Essen Sie täglich",
      items: [
        "**Viel frisches Obst und Gemüse (Salate)**",
        "**Möglichst mindestens 1/3 Rohkost**",
        "**Viel naturbelassene Fette:** Nüsse, **kaltgepresste** Öle, Butter, Sahne, Schmalz",
        "**Wenn Getreide, dann Vollkorn** (Brot, Reis, Nudeln)",
        "**Trinken Sie nur Mineral- oder Leitungswasser**",
      ],
      notesLabel: "Anmerkungen",
      notes: [
        "Wenn möglich aus Bio-Anbau",
        "Alle Gemüsesorten kann man auch roh essen",
        "Bitte täglich Wurzel- und Blatt-Gemüse essen",
      ],
    },
    rest: "Alle übrigen nicht erwähnten Speisen können täglich genossen werden.",
    recommendationLabel: "Meine Empfehlung",
    recommendation: "Viel naturbelassene Fette essen, und nur wenig Süßes und Brot",
    liver: "Besonders vitaminreich sind **Leber** und Innereien.",
    studiesLink: "Wissenschaftliche Studien (siehe auch weiter unten)",
  },
  guidelines: {
    date: "Januar 2026",
    title: "„Dietary Guidelines for Americans“",
    paragraphs: [
      "Der US-amerikanische Gesundheitsminister, Robert F. Kennedy junior, veröffentlichte im Januar 2026 neue „Dietary Guidelines for Americans“. In diesen Empfehlungen **drehte er die klassische Ernährungspyramide um**.",
    ],
    motto: "„Eat Real Food“",
    mottoTranslation: "(Essen Sie richtiges Essen)",
    after: [
      "Er empfahl, **viel naturbelassene Fette**, Fleisch, Obst, Gemüse und Milchprodukte zu essen.",
      "**Getreideprodukte und Süßwaren** rücken unten an die Spitze: Sie sollen nur wenig gegessen werden.",
    ],
    imageAlt:
      "Plakat der Dietary Guidelines for Americans: umgedrehte Pyramide mit Eiweiß, Milchprodukten, gesunden Fetten, Gemüse und Obst oben und Vollkorn unten an der Spitze",
    caption: "Plakat: realfood.gov, National Design Studio",
  },
  kollath: {
    title: "Die Ordnung unserer Nahrung nach Prof. Kollath",
    period: "In den 1960er Jahren",
    intro:
      "postulierte Prof. Kollath, der „Vater der Vollwert-Ernährungs-Lehre“: „Lasst unsere Nahrung so natürlich, wie möglich“!",
    scale: {
      from: "**lebende**, **unverarbeitete** Lebens-Mittel (wie z. B. einen Apfel)",
      to: "**tote** Nahrungs-Mittel",
      text: "Der Wert der Nahrungsmittel nimmt von links nach rechts ab.",
      advice: "Essen Sie möglichst wenig „Präparate“ und möglichst viel naturbelassene Lebensmittel!",
    },
    chartTitle: "Ernährungstabelle nach Prof. Werner Kollath",
    regionLabel: "Ernährungstabelle nach Kollath, seitlich scrollbar",
    living: "Lebensmittel",
    processed: "Nahrungsmittel",
    groupLabels: ["Pflanzlich", "Tierisch", "Getränke"],
    stages: [
      {
        name: "natürlich",
        groups: [
          [
            { name: "Getreide" },
            { name: "Nüsse, Samen, Ölsaaten" },
            { name: "Obst" },
            { name: "Salate" },
            { name: "Gemüse" },
            { name: "Frische Kräuter" },
            { name: "Honig", note: "kaltgeschleudert" },
          ],
          [{ name: "Eier" }, { name: "Muttermilch" }, { name: "Rohmilch", note: "z. B. Kuh-, Schaf-, Ziegenmilch" }],
          [{ name: "Quellwasser" }],
        ],
      },
      {
        name: "mechanisch verändert",
        groups: [
          [
            { name: "Frisch gemahlenes keimfähiges Getreide" },
            { name: "Nüsse", note: "frisch gemahlen" },
            { name: "Kaltgepresste Öle" },
            { name: "Obstsalat", note: "aus frischem Obst" },
            { name: "Frischkost", note: "Wurzel-, Blüten-, Blatt-, Stängel- u. Fruchtgemüse" },
            { name: "Rohmarmelade" },
          ],
          [{ name: "Rohes Fleisch" }, { name: "Rohmilchprodukte", note: "z. B. Butter, Sahne" }],
          [{ name: "Frische Obstsäfte, Leitungswasser", note: "ohne chemische Zusätze" }],
        ],
      },
      {
        name: "fermentativ verändert",
        detail: "Bakterien, Hefen, Eigenfermente",
        groups: [
          [
            { name: "Ungekochtes, unerhitztes Frischkorngericht" },
            { name: "Gärgemüse", note: "z. B. Sauerkraut u. milchsaures Gemüse" },
          ],
          [
            { name: "Tatar" },
            {
              name: "Gärmilchprodukte aus Rohmilch",
              note: "z. B. Käse, Quark, Sauerrahm, Joghurt, Dickmilch, Kefir, Buttermilch, Molke",
            },
          ],
          [{ name: "Alkoholische Gärgetränke", note: "z. B. Apfelmost, Wein, Bier aus biol. Produktion" }],
        ],
      },
      {
        name: "erhitzt",
        groups: [
          [
            { name: "Vollkornbrot, -kuchen, -gebäcke", note: "aus frisch gemahlenem Getreide" },
            {
              name: "Gekochte Gerichte",
              note: "z. B. Vollkornreis, Kartoffeln, Vollkornnudeln, Hirse, Hülsenfrüchte",
            },
            { name: "Gekochtes Obst", note: "z. B. Bratäpfel, Obstkompott" },
            { name: "Gekochtes Gemüse" },
          ],
          [
            { name: "Fleisch, Fisch, Eier", note: "gebraten oder gekocht" },
            { name: "Erhitzte (pasteurisierte) Milch und Milchprodukte" },
          ],
          [{ name: "Tee, frische Gemüsebrühe, Getreidekaffee" }],
        ],
      },
      {
        name: "konserviert",
        detail: "Erhitzung, Trocknung, Konservierungs­stoffe",
        groups: [
          [
            { name: "Dauerbackwaren", note: "z. B. Kuchen, Knäckebrot, Zwieback" },
            { name: "Fruchtkonserven", note: "z. B. Marmelade" },
            { name: "Trockenfrüchte" },
            { name: "Gemüsekonserven" },
            { name: "Babynahrung", note: "z. B. Gemüse im Glas" },
          ],
          [
            { name: "Tierkonserven", note: "z. B. Fleisch, Fisch, Wurst" },
            { name: "H-Milch, H-Sahne", note: "H = haltbar durch Ultrahocherhitzen" },
            { name: "Sterilisierter Schulkakao" },
          ],
          [{ name: "Obst- und Gemüsesäfte aus Konzentrat" }],
        ],
      },
      {
        name: "präpariert",
        detail: "technische Prozesse, isolierte Nährstoffe, chemische Substanzen",
        groups: [
          [
            {
              name: "Alle Fabrikzuckerarten und Produkte daraus",
              note: "z. B. Kristallzucker, Bonbons, Schokolade",
            },
            {
              name: "Auszugsmehl und ‑produkte",
              note: "z. B. Weiß- und Graubrot, Gebäck, „weiße“ Nudeln, geschälter „weißer“ Reis, Stärke",
            },
            { name: "Raffinierte Öle und Margarine" },
            { name: "Vitaminpillen, Aromastoffe, Wuchsstoffe" },
          ],
          [
            { name: "Tierpräparate", note: "z. B. Trockenei, Fleischextrakt" },
            { name: "Milchpulver" },
            { name: "Säuglingsnahrung" },
          ],
          [{ name: "Künstliche Getränke", note: "z. B. Cola, Alcopops, Limonaden usw." }],
        ],
      },
    ],
    footnote: "Die Wertigkeit unserer täglichen Nahrung nimmt von links nach rechts ab.",
    footnoteStrong: "Gekochtes, Konserviertes, Präpariertes = tägliche Nahrung der meisten Menschen!",
    credit:
      "Die Ordnung unserer Nahrung nach Prof. Kollath. Aus dem gleichnamigen Buch mit freundlicher Genehmigung des emu-Verlages, Lahnstein.",
    illustrated: {
      title: "Die Tabelle in Bildern",
      alt: "Gezeichnete Ernährungstabelle nach Kollath mit sechs Spalten von natürlich bis präpariert; der Inhalt steht als Text in der Tabelle darüber",
      credit:
        "Ernährungs-Tabelle nach Prof. Kollath: Die Ordnung unserer Nahrung. Modifiziert von Andrea Dornisch, Illustration: W. Schönberger. Mit freundlicher Genehmigung des emu-Verlages, Lahnstein.",
      open: "Tabelle groß ansehen",
    },
  },
  nova: {
    title: "Die NOVA-Klassifikation",
    before: [
      "Trotzdem hatte viele Jahrzehnte lang die offizielle Ernährungsmedizin das Thema des Verarbeitungsgrades der Nahrungsmittel praktisch nicht interessiert. Man untersuchte nur die einzelnen Nahrungsbestandteile.",
      "Erst durch die Forschungsarbeiten des brasilianischen Ernährungsforschers, Carlos Augusto **Monteiro**, wurde der Verarbeitungsgrad der Nahrungsmittel auch in der offiziellen Ernährungsmedizin ein Thema.",
    ],
    year: "2009",
    coined:
      "prägte Monteiro den Begriff „Ultra-Processed Foods“ (UPF) und entwickelte im Verlauf die **NOVA-Klassifikation**.",
    intro:
      "Die **NOVA-Klassifikation** unterscheidet sich von bestehenden Lebensmittel-Klassifizierungen. Statt Nahrungsmittel nach ihrem Gehalt an Energie, Salz, Fett oder Zucker einzuordnen, orientiert sich das vierstufige Nova-System am **Grad der Verarbeitung**.",
    labels: { processing: "Verarbeitung", examples: "Beispiele", advice: "Empfehlung" },
    groups: [
      {
        name: "Unverarbeitete bis minimal verarbeitete Lebensmittel",
        processing:
          "getrocknet, zerkleinert, gemahlen, aufgeteilt, gefiltert, geröstet, gekocht, alkoholfreie Gärung, pasteurisiert, gekühlt, gefroren, eingelegt",
        purpose: "um sie genießbar zu machen / sie zu konservieren",
        examples: [
          "pflanzliche Lebensmittel wie z. B. Gemüse, Obst, Kräuter, Nüsse, Samen, Getreide(mehl)",
          "tierische Lebensmittel wie z. B. Fleisch/Innereien, Fisch, Eier, Milch, Joghurt, Quark, Käse",
          "Getränke wie z. B. Wasser, Tee, Kaffee",
        ],
        advice: "sollte den **Hauptanteil** der täglichen Ernährung darstellen",
      },
      {
        name: "Verarbeitete Zutaten",
        processing: "gepresst, raffiniert, zerkleinert, gemahlen, getrocknet",
        purpose: "aus Gruppe 1 gewonnen, Verarbeitung dient einer längeren Haltbarkeit",
        examples: ["pflanzliche Öle", "Butter", "Zucker", "Salz"],
        advice: "in **kleinen Mengen** zum Würzen/​Zubereiten frischer Speisen",
      },
      {
        name: "Verarbeitete Lebensmittel",
        processing: "geräuchert, gepökelt, gebacken, gekocht, gegart, konserviert",
        examples: [
          "Brot/Brötchen",
          "Konfitüren/​Aufstriche",
          "eingelegtes Gemüse",
          "Konserven",
          "Bier und Wein",
          "Käse",
        ],
        advice: "in eher **geringen Mengen** verzehren, als Beigabe zu Lebensmitteln aus Gruppe 1",
      },
      {
        name: "Hoch­verarbeitete Lebensmittel und Getränke",
        processing:
          "weiterverarbeitete Lebensmittel der Gruppe 1, Zusatzstoffe, weiterverarbeitete Lebensmittel­bestandteile (z. B. Sojaproteinisolat, Maltodextrin, Maissirup, Invertzucker)",
        purpose: "zur Herstellung von haltbaren, verzehrfertigen und schmackhaften Erzeugnissen",
        examples: [
          "Erfrischungsgetränke",
          "süße und herzhafte Knabbereien",
          "Tiefkühlgerichte/​Instantprodukte",
          "zusammengesetzte Fleisch- und Fischprodukte",
        ],
        advice: "möglichst **meiden** / nur in **geringen Mengen** verzehren",
      },
    ],
    grain: {
      before: "Bei herkömmlichen Lebensmittelgruppierungen wie zum Beispiel der",
      pyramid: { label: "Ernährungspyramide", href: "https://de.wikipedia.org/wiki/Ern%C3%A4hrungspyramide" },
      middle: " finden sich unter der Rubrik „Getreideprodukte“ sowohl",
      good: { label: "Vollkornbrot", href: "https://de.wikipedia.org/wiki/Vollkornbrot" },
      and: "wie auch",
      bad: { label: "gezuckerte und hochverarbeitete Cornflakes", href: "https://de.wikipedia.org/wiki/Cornflakes" },
      after: "obwohl beide sehr unterschiedlich gesund sind.",
    },
    comment:
      "Für mich ist etwas unverständlich, warum zu Hause zugesetzter Zucker und industrielle Öle zur Gruppe 2 und nicht zur Gruppe 4 gehören.",
    commentStrong:
      "Trotzdem bin ich sehr froh, dass sich in der Forschung die NOVA-Klassifikation durchgesetzt hat.",
    commentBy: "Dr. med. Max Dienel",
  },
  review: {
    intro:
      "Mittlerweile gibt es eine Fülle von **Studien**, in der die Folgen eines hohen Konsums von Ultra Processed Foods analysiert worden sind.",
    title: "Das bisher größte „Umbrella Review“",
    figures: [
      { value: "14", label: "Meta-Analysen" },
      { value: "45", label: "gepoolte Analysen" },
      { value: "fast 10 Mio.", label: "Teilnehmer" },
      { value: "32", label: "Gesundheits-Parameter" },
    ],
    crowd: {
      canvas:
        "Punktwolke: Die Teilnehmer ordnen sich zu 14 Meta-Analysen und 45 gepoolten Analysen; 32 davon sind als verbunden mit einem höheren Risiko markiert",
      scale: "1 Punkt = 1.000 Teilnehmer. Die Aufteilung auf die Gruppen ist schematisch.",
      linked: "32 mit höherem Risiko verbunden",
      notLinked: "13 ohne klaren Zusammenhang",
    },
    lead: "Es zeigten sich negative Assoziationen von hoch verarbeiteten Nahrungsmitteln (UPF) mit 32 Gesundheits-Parametern:",
    outcomes: [
      {
        title: "Am ausgeprägtesten war unter UPF eine Zunahme von:",
        items: ["Kardiovaskulärer Mortalität", "Gesamtmortalität", "Diabetes, Typ II", "Übergewicht"],
      },
      {
        title: "Interessanterweise zeigte sich auch eine deutliche Zunahme von psychischen Krankheiten unter UPF, wie:",
        items: ["Depressionen", "Schlafstörungen", "Angststörungen"],
      },
    ],
    summaryTitle: "Hier die Zusammenfassung der Studie",
    summaryAlt:
      "Grafische Zusammenfassung des BMJ auf Englisch: Höherer UPF-Konsum war in 32 von 45 gepoolten Analysen (71 %) mit einem höheren Risiko verbunden; 9.888.373 Teilnehmer; Ergebnisse nach Qualität und Glaubwürdigkeit der Evidenz geordnet",
    summaryCredit: "Grafik: © 2024 BMJ Publishing Group Ltd (englisch)",
    open: "Grafik groß ansehen",
  },
  rats: {
    title: "Fütterungsversuche mit Ratten",
    by: "Durchgeführt von amerikanischen Schülern",
    foodLabel: "Futter",
    observationLabel: "Beobachtung nach 37 Tagen",
    pairs: [
      {
        name: "Paar 1",
        alt: "Zeichnung: zwei Ratten an einem Maiskolben",
        food: ["Körner, Möhren", "Rüben", "Früchte"],
        observed: ["glücklich, ruhig", "gesund", "ließen sich anfassen"],
      },
      {
        name: "Paar 2",
        alt: "Zeichnung: zwei Ratten an einer Torte",
        food: ["Pudding", "Kuchen", "Milchshakes", "Limo", "Dosenfrüchte"],
        observed: ["nervös, mager", "hyperaktiv, bissig", "Fellverfärbungen", "kleiner als Paar 1"],
      },
    ],
    paragraphs: [
      "Dieser Fütterungsversuch von Schülern in den 1980er Jahren stellte bereits den Verdacht auf, dass hochverarbeitete Nahrungsmittel unzufrieden machen. Das hat jetzt das große Umbrella Review bestätigt: **Ein hoher Konsum von UPF geht mit mehr Depressionen, Angststörungen und Schlafstörungen einher.**",
    ],
    credit:
      "Mit freundlicher Genehmigung von Friedrich Klammrot aus dem Buch „Unkonzentriert, aggressiv, überaktiv“.",
    after: [
      "Seit der Einführung der NOVA-Klassifikation ist die gesundheitsschädigende Wirkung von hoch verarbeiteten Nahrungsmitteln auch **wissenschaftlich anerkannt**.",
      "Trotzdem **steigt der Konsum weiterhin weltweit** von Jahr zu Jahr. Die Politik hat bisher leider wenig dazu beigetragen, den ständig steigenden Konsum zu verringern.",
    ],
  },
  fat: {
    claimIntro: "Seit den 1950er Jahren wurde postuliert:",
    claim: "„Tierisches Fett ist schädlich. Essen Sie mehr Kohlenhydrate und weniger Fett.“",
    title: "Zahlreiche Studien zeigen heute: Das war ein Irrtum",
    studies: [
      {
        title: "PREDIMED-Studie",
        figure: "7445",
        figureLabel: "Teilnehmer",
        text: "In der spanischen, randomisierten PREDIMED-Studie hatte nach 5 Jahren die Gruppe am wenigsten Todesfälle, die pro Woche bis zu 1 Liter kalt gepresstes Olivenöl konsumierte.",
        source: "predimed2018",
      },
      {
        title: "Meta-Analysen von Yamin Ke et al.",
        figure: "2.710.351",
        figureLabel: "Teilnehmer",
        text: "Eine der größten aktuellen Meta-Analysen (Food & Function 2024): Ausgewertet wurden 30 Arbeiten. Höherer Olivenölkonsum war mit geringerem Risiko für Herz-Kreislauf-Erkrankungen (RR 0,85), KHK (RR 0,85) und kardiovaskuläre Mortalität (RR 0,77) verbunden, ebenso mit geringerer Gesamtmortalität (RR 0,85).",
        source: "ke2024",
      },
      {
        title: "PURE-Studie",
        figure: "135.335",
        figureLabel: "Menschen über 7 Jahre",
        text: "PURE, Dehghan et al., Lancet 2017 (18 Länder): Hohe Kohlenhydrataufnahme war mit höherer Gesamtmortalität verbunden (oberes vs. unteres Quintil HR 1,28, d. h. 28 % erhöht), nicht aber mit kardiovaskulären Ereignissen. Die Aufnahme von Gesamtfett und jeder Fettart, einschließlich gesättigter Fette, war mit geringerer Gesamtmortalität verbunden (Gesamtfett HR 0,77 = 23 % erniedrigt).",
        source: "pure2017",
        extraLink: {
          label: "Eintrag bei scholars.aku.edu",
          href: "https://scholars.aku.edu/en/publications/associations-of-fats-and-carbohydrate-intake-with-cardiovascular-/",
        },
      },
    ],
    visuals: {
      bottle: { value: "bis zu 1 Liter", label: "kalt gepresstes Olivenöl pro Woche" },
      risk: {
        title: "Geringeres Risiko bei höherem Olivenölkonsum",
        rows: [
          { label: "Herz-Kreislauf-Erkrankungen", less: 15 },
          { label: "Koronare Herzkrankheit (KHK)", less: 15 },
          { label: "Kardiovaskuläre Mortalität", less: 23 },
          { label: "Gesamtmortalität", less: 15 },
        ],
      },
      balance: {
        title: "Gesamtmortalität, höchste gegenüber niedrigster Aufnahme",
        carbs: { label: "Kohlenhydrate", more: 28 },
        fat: { label: "Gesamtfett", less: 23 },
      },
    },
    limits:
      "Leider sind in der Ernährungs-Medizin keine placebo-kontrollierten, doppel-blinden Ernährungs-Studien möglich, wie bei Medikamenten. Die meisten Ernährungsstudien sind reine Beobachtungs-Studien. Nur wenige Studien (wie z. B. PREDIMED) haben die Wirkung einzelner Lebensmittel kontrolliert getestet.",
    holdsTitle: "Trotzdem bleibt festzuhalten",
    good: "**Naturbelassene, kalt gepresste pflanzliche Öle** sind in allen Studien mit einer **geringeren Sterblichkeit** verbunden.",
    bad: "**Stark verarbeitete Kohlenhydrate** (Weißmehl, Zucker, Softdrinks) sind mit einer **höheren Sterblichkeit** assoziiert.",
    butter:
      "Ein hoher Konsum von **Butter und Schmalz** geht in Beobachtungsstudien mit einer leicht erhöhten Todesrate einher (Allerdings ist nicht klar, inwieweit die Ergebnisse dadurch verfälscht werden, dass Butter-Esser auch mehr Brot essen).",
    margarine:
      "In direkten Vergleichsstudien, wo Butter durch Margarine ersetzt wurde, war aber die **Todesrate unter Margarine erhöht.**",
    nowIntro: "Wir wissen mittlerweile:",
    now: "Nicht Fett macht fett.",
    nowText:
      "Übergewicht wird durch zu viele hoch verarbeitete Kohlenhydrate verursacht (vor allem Zucker, Süßwaren und Auszugsmehl-Produkte).",
    nowStrong: "Essen Sie deshalb bitte mehr naturbelassene Fette und weniger hoch verarbeitete Kohlenhydrate.",
    book: {
      label: "Ein spannendes Buch zum Thema",
      title: "„Mehr Fett!“",
      text: "Warum wir mehr Fett brauchen, um gesund und schlank zu sein – Eine Liebeserklärung an einen zu Unrecht verteufelten Nährstoff",
      by: "von Ulrike Gonder und Dr. Nicolai Worm, systemed Verlag 2010",
    },
    history: {
      label: "Ein weiteres Argument aus unserer Ernährungsgeschichte",
      text: "Getreide-Produkte und vor allem Zucker sind keine artgerechten Nahrungsmittel für uns Menschen.",
      link: "Siehe: Geschichte der Ernährung des Menschen",
    },
  },
  official: {
    title: "Früher wurden in Ernährungs­empfehlungen deutlich mehr Kohlenhydrate empfohlen als heute",
    steps: [
      { when: "1990er Jahre", text: "Die **WHO** empfahl 55 bis 75 Energie-% durch Kohlenhydrate zu decken.", energy: { carbs: 55, upTo: 75 } },
      {
        when: "jahrzehntelang",
        text: "Die **Deutsche Gesellschaft für Ernährung (DGE)** hatte empfohlen „reichlich Getreideprodukte und Kartoffeln zu essen und wenig Fett.“",
      },
      {
        when: "seit 2017",
        text: "wurde diese Empfehlung gestrichen:",
        link: {
          label: "Deutsches Ärzteblatt 38/2017 „Ernährung: Regeln weitreichend überarbeitet“",
          href: "https://www.aerzteblatt.de/archiv/ernaehrung-regeln-weitreichend-ueberarbeitet-3dba8145-92aa-470d-a15f-ba5455a5a8c3",
        },
      },
      {
        when: "aktuell",
        energy: { carbs: 50, fat: 30 },
        text: "empfiehlt die DGE aber weiterhin mehr als 50 Energie-% aus Kohlenhydraten zu sich zu nehmen und nur 30 Energie-% aus Fett. Der DGE-Ernährungskreis zeigt zu 1/3 Kohlenhydrate und nur einen ganz schmalen Streifen für die Fette.",
        link: {
          label: "DGE-Ernährungskreis",
          href: "https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/",
        },
      },
    ],
    energyLabels: { carbs: "Kohlenhydrate", fat: "Fett" },
    against:
      "Das entspricht nicht den aktuellen Studien-Ergebnissen, wo ein hoher Anteil an kalt gepressten Pflanzenölen eine Schutzfunktion zeigt (siehe oben PURE-Studie und PREDIMED-Studie).",
    changed:
      "Umgestellt hat man sich aber bei den Empfehlungen, dass die Kohlenhydrate überwiegend aus Vollkornprodukten bestehen sollten und man hoch verarbeitete Nahrungsmittel, „wie Wurst, Gebäck, Süßwaren, Fast Food und Fertigprodukte besser stehen lassen sollte“.",
  },
  share: {
    title: "Empfehlungen weitergeben",
    text: "Kennen Sie jemanden, dem diese Seite hilft?",
    button: "Seite teilen",
    copied: "Link kopiert",
    failed: "Kopieren nicht möglich. Bitte kopieren Sie die Adresse aus der Adresszeile.",
  },
};
