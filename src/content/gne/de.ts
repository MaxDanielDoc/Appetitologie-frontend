import type { GneContent } from "./types";

/**
 * Deutscher Inhalt des Bereichs Globales Ernährungs-Experiment. Entwurfs-
 * übersetzung aus Dr. Max Dienels Text (englische Fassung), auf Wunsch des
 * Auftraggebers nur leicht bearbeitet: kein "???", keine Großbuchstaben im
 * Fließtext, kein "heilen". Neue Texte (Studienzusammenfassungen, Quiz,
 * Karte, Formular) sind Entwürfe zur Freigabe durch Dr. Max (K3).
 */
export const de: GneContent = {
  section: {
    name: "Globales Ernährungs-Experiment",
    nav: {
      landing: "Die große Frage",
      timeline: "Zeitleiste",
      family: "Generationen & Familien\u00ADgeschichten",
      world: "Die Welt entdecken",
      quiz: "Untersuchungen & Quiz",
      evidence: "Belege & Quellen",
    },
    subnavLabel: "Seiten in diesem Bereich",
    breadcrumbLabel: "Brotkrumen-Navigation",
    home: "Startseite",
    sourceLabel: "Quelle",
    sourcesLabel: "Quellen",
    authorSource: "Dr. med. Max Dienel, Zusammenfassung des Autors",
    historicalLabel: "Historisch",
    nextLabel: "Weiter",
  },

  landing: {
    meta: {
      title: "Das globale Ernährungs-Experiment | Appetitologie",
      description:
        "Wie viel hochverarbeitete Nahrung verträgt der Mensch? Dr. med. Max Dienel zu aktuellen Studien, Geschichte und offenen Fragen eines weltweiten Experiments.",
    },
    title: "Das globale Ernährungs-Experiment",
    lead: "Die ständige Zunahme hochverarbeiteter Lebensmittel (Ultra-Processed Foods, UPF).",
    sublead: "Fakten, Folgen und neue Wege.",
    imageAlt:
      "Ein weißer Teller, überladen mit Donuts, Macarons, Eis, Gummibärchen und Schokoriegeln, auf hellem blaugrünem Leinen",
    intro: [
      "Seit Beginn der Industrialisierung um 1850 gibt es Jahr für Jahr mehr industriell hochverarbeitete Nahrung. Die Folgen für unsere Gesundheit sind katastrophal!",
      "Inzwischen nimmt fast die gesamte Weltbevölkerung unfreiwillig an diesem globalen Ernährungs-Experiment teil. Die Frage ist: Wie viel industriell hochverarbeitete Nahrung verträgt der einzelne Mensch, und die Menschheit?",
    ],
    evidence: {
      title: "Was die aktuelle Forschung zeigt",
      lead: "Drei aktuelle Ergebnisse umreißen die Frage.",
      facts: [
        {
          figure: "100+",
          label: "Studien zu fast allen Organsystemen",
          text: "Eine dreiteilige Serie in The Lancet (November 2025) kommt zu dem Schluss, dass Ernährungsweisen auf Basis hochverarbeiteter Lebensmittel traditionelle Kost verdrängen und ein Haupttreiber ernährungsbedingter chronischer Krankheiten sind.",
          source: "lancet2025",
        },
        {
          figure: "+508 kcal",
          label: "pro Tag bei hochverarbeiteter Kost",
          text: "In einer randomisierten Studie der US-Gesundheitsbehörde NIH aßen 20 Erwachsene mit hochverarbeiteten Mahlzeiten rund 500 kcal mehr pro Tag als mit unverarbeiteten, die in Kalorien, Zucker, Fett, Salz und Ballaststoffen gleich waren, und nahmen in zwei Wochen 0,9 kg zu.",
          source: "hall2019",
        },
        {
          figure: "55 %",
          label: "der täglichen Kalorien in den USA",
          text: "Menschen in den USA ab 1 Jahr nehmen im Schnitt 55 % ihrer Kalorien über hochverarbeitete Lebensmittel auf (2021 bis 2023), Kinder und Jugendliche 61,9 %.",
          source: "cdc2025",
        },
      ],
      link: "Alle Belege und Quellen",
    },
    experiment: {
      title: "Ein globales Experiment ohne Kontrollgruppe",
      paragraphs: [
        "Nie in der Geschichte der Menschheit hat sich unsere Ernährung so schnell verändert wie in den letzten 170 Jahren.",
        "Fast zwei Millionen Jahre lang lebten Menschen als Jäger und Sammler. Ihre Nahrung bestand aus natürlichen, kaum verarbeiteten und überwiegend rohen Lebensmitteln: Fleisch, Fisch, Gemüse, Obst, Nüsse und Samen.",
        "Erst sehr spät, mit der Industrialisierung im 19. Jahrhundert, begann ein radikaler Wandel. Zucker, Weißmehl, industrielle Pflanzenfette und später immer mehr hochverarbeitete Produkte wurden feste Bestandteile der Ernährung.",
        "Heute stammt in vielen westlichen Ländern mehr als die Hälfte der täglichen Kalorien aus hochverarbeiteten Lebensmitteln. Evolutionsbiologisch ist das ein bemerkenswertes Experiment. Im Vergleich zur gesamten Menschheitsgeschichte ist dieser Wandel nur ein Wimpernschlag.",
      ],
      question:
        "Was geschieht mit einer Art, wenn sich ihre Ernährung innerhalb weniger Generationen so radikal verändert?",
    },
    consequences: {
      title: "Erste Folgen sind schon deutlich sichtbar",
      lead: "Ein Teil der Antwort ist heute gut belegt. Parallel zur zunehmenden Industrialisierung der Ernährung haben viele chronische Krankheiten weltweit stark zugenommen:",
      diseases: [
        "Übergewicht",
        "Typ-2-Diabetes",
        "Herz-Kreislauf-Erkrankungen",
        "Bestimmte Krebsarten",
        "Arthrose und Rückenschmerzen",
      ],
      paragraphs: [
        "Zahlreiche epidemiologische Studien zeigen einen Zusammenhang zwischen einem hohen Verzehr hochverarbeiteter Lebensmittel und einem erhöhten Risiko für diese Krankheiten.",
        "Einige Forschende vermuten jedoch, dass die Folgen der modernen Ernährung weit über diese bekannten Krankheiten hinausgehen könnten.",
      ],
    },
    explore: {
      title: "Das Experiment erkunden",
      lead: "Fünf Wege in die Frage, jeder mit seinen Quellen.",
      cards: {
        timeline: "Von zwei Millionen Jahren Jagen und Sammeln bis zu den Studien von heute, jeder Schritt mit Quelle.",
        family: "Alte und neue Familienfotos, auch die von Dr. Max Dienel. Teilen Sie die Geschichte Ihrer Familie.",
        world: "Wo Weston A. Price in den 1930er-Jahren traditionelle Ernährung untersuchte, und was heute gemessen wird.",
        quiz: "Prüfen Sie Ihr Wissen über das Experiment und betrachten Sie Ihre eigenen Familienfotos.",
        evidence: "Aktuelle Studien zuerst, historische Beobachtungen klar gekennzeichnet, alle Quellen aufgelistet.",
      },
    },
    family: {
      title: "Generationen & Familien\u00ADgeschichten",
      lead: "Betrachten Sie die Familienfotos Ihrer Vorfahren. Dr. Max Dienel zeigt seine eigene Familie und lädt Sie ein, Ihre zu teilen. Eine persönliche Geschichte, kein Beweis.",
      entriesLink: "Alle Familiengeschichten",
      shareLink: "Ihre Familiengeschichte teilen",
    },
    why: {
      title: "Warum ich diese Website erstellt habe",
      strong:
        "Es bricht mir sehr oft das Herz, wenn ich heutige Kinder und Jugendliche sehe. Sie sehen so oft blass, kränklich und degeneriert aus.",
      text: "Ich möchte meinen Beitrag dazu leisten, dass endlich bekannt wird, dass wir alle Teilnehmer eines weltweiten Ernährungs-Experiments sind, mit der Frage: Wie viel Industrienahrung verträgt der einzelne Mensch und die Menschheit als Ganzes eigentlich?",
    },
    meaning: {
      title: "Was bedeutet das für uns?",
      lead: "Auch ohne endgültige Antworten lässt sich Folgendes festhalten:",
      strong: [
        "Wir sollten unsere Ernährung wieder stärker daran ausrichten, wofür der menschliche Körper ursprünglich geschaffen ist.",
        "Das heißt: Wir sollten uns wieder artgerecht ernähren!",
      ],
      text: "Eine Ernährung mit möglichst wenig verarbeiteten Lebensmitteln ist aus heutiger wissenschaftlicher Sicht eindeutig von Vorteil. Dazu gehören:",
      points: [
        "frische, unverarbeitete Lebensmittel",
        "mit ausreichend Mikronährstoffen",
        "weitgehender Verzicht auf hochverarbeitete Lebensmittel wie Zucker, Weißmehl und industriell hergestellte Pflanzenfette",
      ],
      link: "Zu den Ernährungsempfehlungen",
    },
    open: {
      title: "Eine offene Frage unserer Zeit",
      strong:
        "Wir befinden uns mitten in einem globalen Ernährungs-Experiment, dessen Langzeitfolgen noch nicht vollständig verstanden sind.",
      paragraphs: [
        "Vielleicht werden Menschen eines Tages auf unsere Zeit zurückblicken und feststellen: Die Industrialisierung der Ernährung war eines der größten biologischen Experimente der Menschheitsgeschichte. Ein Experiment, dessen Langzeitfolgen wir gerade erst zu verstehen beginnen.",
      ],
      question: "Welche Folgen hat unsere heutige hochverarbeitete Ernährung für künftige Generationen?",
    },
    act: {
      title: "Was können wir tun?",
      lead: "Auch wenn noch viele Fragen offen sind: Das weltweit größte Ernährungs-Experiment der Menschheitsgeschichte bedroht die Existenz der Menschheit. Deshalb müssen wir jetzt handeln.",
      individual: {
        title: "Die individuelle Lösung",
        text: "Raus aus der Industrienahrung. Essen Sie zunehmend natürliche, unverarbeitete Lebensmittel. Die Steinzeiternährung ist der Goldstandard, der sich über Millionen Jahre bewährt hat!",
        link: "Die Ernährungsempfehlungen",
      },
      political: {
        title: "Die weltweite, politische Lösung",
        paragraphs: [
          "Manche Probleme, etwa der Klimawandel, lassen sich nicht schnell lösen, schon gar nicht von Einzelnen. In Pottengers Tierversuch mussten die Katzen über 4 Generationen rein mit Rohkost gefüttert werden, bis sich die Skelettveränderungen vollständig zurückgebildet hatten.",
          "Eine Ernährungswende erreichen wir nicht allein durch Aufklärung und „Bekehrungsversuche“ Einzelner. Die Politik muss handeln. Krank machende Industrienahrung muss teurer oder sogar verboten werden. Der Einstieg ist eine Abgabe auf gesüßte Getränke, die in Deutschland derzeit geplant ist. Sinnvoll wäre eine Steuer auf Zucker und alle Süßigkeiten; sie gibt es bereits in über 100 Ländern. Im Gegenzug sollten natürliche, unverarbeitete Lebensmittel mehrwertsteuerfrei verkauft werden dürfen. Frisches Obst muss billiger sein als Gummibärchen oder Limonade!",
        ],
        demands: [
          "Die Langzeitfolgen hochverarbeiteter Lebensmittel bekannt machen.",
          "Wir brauchen eine weltweite Ernährungswende.",
          "Wir brauchen eine starke Interessenvertretung für gesunde Ernährung.",
        ],
      },
    },
  },

  timeline: {
    meta: {
      title: "Zeitleiste: Wandel unserer Ernährung | Appetitologie",
      description:
        "Von zwei Millionen Jahren Jagen und Sammeln bis zur Lancet-Serie 2025: die Zeitleiste des globalen Ernährungs-Experiments, jeder Eintrag mit Quelle.",
    },
    title: "Zeitleiste: Wie sich unsere Ernährung wandelte",
    lead: "Zwei Millionen Jahre natürliche Nahrung, dann ein Wandel innerhalb weniger Generationen. Jeder Eintrag nennt seine Quelle.",
    filterLabel: "Einträge anzeigen",
    themes: { all: "Alle", diet: "Ernährungsgeschichte", research: "Forschung", health: "Gesundheitsdaten" },
    entries: [
      {
        id: "erectus",
        date: "vor etwa 1,9 Millionen Jahren",
        theme: "diet",
        title: "Jäger und Sammler",
        text: "Homo erectus tritt auf. Fast zwei Millionen Jahre lang leben Menschen als Jäger und Sammler von natürlichen, kaum verarbeiteten, überwiegend rohen Lebensmitteln.",
        sources: ["smithsonianErectus", "author"],
      },
      {
        id: "farming",
        date: "in den letzten 12.000 Jahren",
        theme: "diet",
        title: "Die ersten Bauern",
        text: "Homo sapiens geht dazu über, Nahrung selbst zu erzeugen. Verdichtet auf ein Jahr Menschheitsgeschichte dauert die bäuerliche Vollwertkost 1,8 Tage.",
        sources: ["smithsonianFood", "author"],
      },
      {
        id: "industrialization",
        date: "ab etwa 1850",
        theme: "diet",
        title: "Die Industrialisierung der Nahrung",
        text: "Zucker, Weißmehl und industrielle Pflanzenfette werden feste Bestandteile der Ernährung, später folgen immer mehr hochverarbeitete Produkte. Im verdichteten Jahr sind das die letzten 39 Minuten.",
        sources: ["author"],
      },
      {
        id: "price",
        date: "1930er-Jahre",
        theme: "research",
        title: "Weston A. Price bereist die Welt",
        text: "Der amerikanische Zahnarzt untersucht Menschen, die sich noch traditionell ernähren, von Alaska bis in die Südsee und abgelegene Schweizer Bergtäler, und vergleicht sie mit Nachbarn, die Zucker und Weißmehl essen.",
        sources: ["price1939"],
        historical: true,
      },
      {
        id: "pottenger",
        date: "1932 bis 1942",
        theme: "research",
        title: "Pottengers Katzenversuche",
        text: "Francis M. Pottenger Jr. füttert Katzen über mehrere Generationen mit rohem oder gekochtem Fleisch. Die Gruppen mit gekochtem Fleisch entwickeln zunehmende Veränderungen. Eine Arbeit von 2014 erklärt diese durch einen Taurinmangel.",
        sources: ["pottenger", "davidson2014"],
        historical: true,
      },
      {
        id: "price-book",
        date: "1939",
        theme: "research",
        title: "„Nutrition and Physical Degeneration“",
        text: "Price veröffentlicht seine Beobachtungen mit zahlreichen Fotos. Die deutsche Ausgabe erschien 2020.",
        sources: ["price1939", "priceDe2020"],
        historical: true,
      },
      {
        id: "sperm-1973",
        date: "1973",
        theme: "health",
        title: "Spermienkonzentration: etwa 101 Millionen pro ml",
        text: "Der Ausgangspunkt der größten Auswertung von Spermienzahlen: 223 Studien mit mehr als 57.000 Männern in 53 Ländern.",
        sources: ["levine2023"],
      },
      {
        id: "eaton-konner",
        date: "1997",
        theme: "research",
        title: "Steinzeiternährung neu betrachtet",
        text: "Eaton und Konner zeigen, dass traditionelle Kost deutlich mehr Vitamine und Mineralstoffe enthält als die moderne Industrienahrung.",
        sources: ["eatonKonner1997"],
      },
      {
        id: "sperm-2000",
        date: "ab 2000",
        theme: "health",
        title: "Der Rückgang beschleunigt sich",
        text: "Die Spermienkonzentration sinkt nach 2000 um 2,64 % pro Jahr, doppelt so schnell wie ab 1973 (1,16 % pro Jahr).",
        sources: ["levine2023"],
      },
      {
        id: "vitamin-d",
        date: "2012",
        theme: "research",
        title: "Vitamin D: Die Empfehlung wird angehoben",
        text: "Die Deutsche Gesellschaft für Ernährung (DGE) hebt ihren Referenzwert für Vitamin D auf 20 µg (800 IE) pro Tag an. Ein Beispiel dafür, dass sich offizielle Empfehlungen ständig ändern.",
        sources: ["dge2012"],
      },
      {
        id: "sperm-2018",
        date: "2018",
        theme: "health",
        title: "Spermienkonzentration: etwa 49 Millionen pro ml",
        text: "Ein Rückgang um 51,6 % in 45 Jahren. Die Gesamtzahl der Spermien pro Ejakulat sank im selben Zeitraum um 62,3 %.",
        sources: ["levine2023"],
      },
      {
        id: "hall",
        date: "2019",
        theme: "research",
        title: "NIH-Studie: Hochverarbeitete Kost führt zu Überessen",
        text: "Mit hochverarbeiteten Mahlzeiten essen 20 Erwachsene rund 500 kcal mehr pro Tag und nehmen in zwei Wochen 0,9 kg zu; mit unverarbeiteten Mahlzeiten nehmen sie 0,9 kg ab.",
        sources: ["hall2019"],
      },
      {
        id: "cdc",
        date: "2021 bis 2023",
        theme: "health",
        title: "55 % der Kalorien aus hochverarbeiteten Lebensmitteln",
        text: "In den USA nehmen Menschen ab 1 Jahr im Schnitt 55 % ihrer Kalorien über hochverarbeitete Lebensmittel auf, Kinder und Jugendliche 61,9 %.",
        sources: ["cdc2025"],
      },
      {
        id: "lancet",
        date: "November 2025",
        theme: "research",
        title: "Die Lancet-Serie zu hochverarbeiteten Lebensmitteln",
        text: "Mehr als 100 Studien stützen die These, dass die Verdrängung traditioneller Kost durch hochverarbeitete Lebensmittel ein Haupttreiber der wachsenden Last ernährungsbedingter chronischer Krankheiten ist.",
        sources: ["lancet2025"],
      },
    ],
    note: "Als historisch markierte Einträge sind Beobachtungen aus den 1930er-Jahren. Sie gehören zur Geschichte dieser Forschung, sind aber kein aktueller Beweis.",
  },

  family: {
    meta: {
      title: "Generationen & Familiengeschichten | Appetitologie",
      description:
        "Alte und neue Familienfotos als persönliche Geschichte: Dr. med. Max Dienel zeigt seine Familie über Generationen und lädt Sie ein, Ihre Geschichte zu teilen.",
    },
    title: "Generationen & Familien\u00ADgeschichten",
    lead: [
      "Viele Menschen berichten, dass frühere Generationen „robuster“ wirken und ihre Gesichtszüge ausgeprägter erscheinen.",
      "Betrachten Sie die Familienfotos Ihrer Vorfahren. Sie werden selbst sehen: Nur die Großeltern und Urgroßeltern haben „markante“ Gesichter. Die Unterkiefer der Enkel werden immer schmaler, die Zähne schiefer und die Gesichter ausdrucksloser.",
    ],
    notProof:
      "Diese Fotos sind eine persönliche Geschichte, kein Beweis. Eine einzelne Familie kann keine Ursache belegen; sie veranschaulicht die Frage, die dieser Bereich stellt.",
    entriesTitle: "Familieneinträge",
    entries: [
      {
        id: "dienel",
        title: "Die Großfamilie Dienel",
        text: "Fotos von Dr. Max Dienels Großfamilie über mehrere Generationen.",
        status: "Die Fotos werden vorbereitet.",
      },
      {
        id: "ancestors",
        title: "Unsere „markanten“ Vorfahren",
        text: "Porträts von Großeltern und Urgroßeltern aus Dr. Max Dienels Familie.",
        status: "Die Fotos werden vorbereitet.",
      },
      {
        id: "price",
        title: "Prices Fotovergleiche, 1930er-Jahre",
        text: "Weston A. Price fotografierte Menschen derselben Bevölkerungsgruppe, einmal mit traditioneller Ernährung und einmal im Nachbardorf, nachdem moderne Lebensmittel eingeführt waren.",
        status: "Die historischen Fotos werden vorbereitet.",
      },
    ],
    privacy:
      "Aus Datenschutzgründen werden hier keine Fotos heutiger Kinder veröffentlicht, die starke Zeichen körperlicher Degeneration zeigen.",
    request: {
      title: "Meine Bitte an Sie",
      points: [
        "Nehmen Sie sich Zeit, die Fotos auf dieser Website genau anzusehen.",
        "Betrachten Sie alte und neue Familienfotos Ihrer eigenen Verwandten.",
        "Machen Sie Freunde und Bekannte auf diese Website aufmerksam.",
        "Helfen Sie mit, bekannt zu machen, was das größte Ernährungs-Experiment der Menschheitsgeschichte verändert.",
      ],
    },
    consultation: {
      title: "Ihre Familienfotos beurteilen lassen",
      text: "Senden Sie mir Ihre Familienfotos. Ich antworte Ihnen per E-Mail mit einer Einschätzung, wie weit die Degeneration in Ihrer Familie schon fortgeschritten ist. Auf Wunsch können wir auch per Videotelefonat darüber sprechen.",
      price: "Die Beratung kostet 80 € pro Stunde.",
      link: "Beratung vereinbaren",
    },
    share: {
      title: "Teilen Sie Ihre Familiengeschichte",
      lead: "Wären Sie einverstanden, dass Ihre Familienfotos auf dieser Website veröffentlicht werden, um ihre Aufklärungsarbeit zu unterstützen? Die abgebildeten Personen müssen seit mindestens 10 Jahren verstorben sein, oder jede abgebildete Person schickt eine Einverständniserklärung.",
      inactive:
        "Das Senden ist noch nicht aktiv. Sie können das Formular ausfüllen, übertragen wird aber erst etwas, wenn der Dienst eingeschaltet ist.",
      fields: {
        name: "Ihr Name",
        email: "E-Mail-Adresse",
        emailHint: "Nur für Rückfragen zu Ihrer Geschichte. Wird nie veröffentlicht.",
        generations: "Welche Generationen zeigen die Fotos?",
        generationsHint: "Zum Beispiel: Urgroßeltern (um 1910) bis Enkel (2020).",
        story: "Ihre Familiengeschichte",
        storyHint: "Was fällt Ihnen beim Vergleich der Generationen auf? Mindestens 40 Zeichen.",
        photos: "Familienfotos",
        photosHint: "JPG, PNG oder WebP, je bis 10 MB, höchstens 12 Fotos.",
        purpose: "Was soll mit Ihren Fotos geschehen?",
        purposeAssessment: "Eine Beurteilung für mich (kostenpflichtige Beratung)",
        purposePublish: "Veröffentlichung auf dieser Website",
        purposeBoth: "Beides",
      },
      consent: {
        privacy: "Ich bin einverstanden, dass meine Angaben und Fotos zur Bearbeitung meiner Einsendung verarbeitet werden.",
        privacyLink: "Datenschutzerklärung",
        publication:
          "Die abgebildeten Personen sind seit mindestens 10 Jahren verstorben, oder ich schicke von jeder abgebildeten Person eine Einverständniserklärung.",
        publicationHint: "Für eine Veröffentlichung erforderlich.",
        pdf: "Einverständniserklärung (PDF)",
        pdfPending: "Die Einverständniserklärung steht hier bald als PDF bereit.",
      },
      errors: {
        name: "Bitte geben Sie Ihren Namen ein.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.de.",
        story: "Bitte schreiben Sie mindestens 40 Zeichen über Ihre Familie.",
        photosType: "Es können nur Fotos im Format JPG, PNG oder WebP hinzugefügt werden.",
        photosSize: "Jedes Foto darf höchstens 10 MB groß sein.",
        photosCount: "Bitte wählen Sie höchstens 12 Fotos aus.",
        privacy: "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.",
        publication: "Für eine Veröffentlichung bestätigen Sie bitte das Einverständnis der abgebildeten Personen.",
        summary: "Bitte prüfen Sie die markierten Felder.",
      },
      submit: "Geschichte prüfen und senden",
      done: {
        title: "Ihre Geschichte ist vollständig",
        text: "Vielen Dank. Das Senden ist noch nicht aktiv, daher wurde nichts übertragen. Ihre Angaben bleiben nur in diesem Browserfenster.",
        reset: "Neu beginnen",
      },
      required: "Pflichtfeld",
      selectedOne: "1 Foto ausgewählt",
      selectedMany: "{count} Fotos ausgewählt",
    },
  },

  world: {
    meta: {
      title: "Die Welt entdecken: traditionelle Ernährung | Appetitologie",
      description:
        "Wo Weston A. Price in den 1930er-Jahren traditionelle Ernährung untersuchte, von Alaska bis in die Südsee, und wo Studien heute Industrienahrung messen.",
    },
    title: "Die Welt entdecken",
    lead: "In den 1930er-Jahren untersuchte Weston A. Price auf mehreren Kontinenten Menschen, die sich noch traditionell ernährten. Seine Beobachtungen waren erstaunlich einheitlich. Heute messen Studien, wie weit sich Industrienahrung verbreitet hat.",
    mapLabel: "Weltkarte mit den Regionen, die Price besuchte, und heutigen Messungen",
    legendHistorical: "Prices Beobachtungen, 1930er-Jahre (historisch)",
    legendToday: "Heutige Messungen",
    regions: [
      {
        key: "alaska",
        name: "Alaska",
        period: "1930er-Jahre",
        text: "Price untersuchte die Inuit, die sich noch traditionell ernährten. Menschen mit traditioneller Kost hatten fast immer breite Zahnbögen, gerade Zähne und sehr wenig Karies.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "northAmerica",
        name: "Nordamerika",
        period: "1930er-Jahre",
        text: "Indigene Völker mit traditioneller Ernährung, verglichen mit benachbarten Gruppen, die bereits auf Zucker und Weißmehl umgestellt hatten.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "southAmerica",
        name: "Südamerika",
        period: "1930er-Jahre",
        text: "Indigene Völker Südamerikas. In Nachbardörfern mit Industrienahrung fand Price mehr Karies und schmalere Kiefer in der nächsten Generation.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "southSea",
        name: "Südseeinseln",
        period: "1930er-Jahre",
        text: "Bewohner von Südseeinseln. Die Umgebung blieb kaum verändert, nur die Nahrung änderte sich. Die Veränderungen waren bei den verschiedensten Völkern gleich, unabhängig von Klima und Umgebung.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "switzerland",
        name: "Schweizer Bergtäler",
        period: "1930er-Jahre",
        text: "Abgelegene Bergtäler in der Schweiz, in denen Menschen noch von ihren traditionellen Lebensmitteln lebten. Ihre Nachbarn mit moderner Kost atmeten dieselbe Luft und verrichteten dieselbe Arbeit.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "newZealand",
        name: "Neuseeland (Maori)",
        period: "1930er-Jahre",
        text: "Am größten war der Unterschied bei den Maori: Ihre Nahrung enthielt 6,2-mal so viel Calcium, 6,9-mal so viel Phosphor, 23,4-mal so viel Magnesium, 58,3-mal so viel Eisen und 10-mal so viele fettlösliche Vitamine wie der empfohlene Mindestbedarf.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "usa",
        name: "USA heute",
        period: "2021 bis 2023",
        text: "Menschen ab 1 Jahr nehmen im Schnitt 55 % ihrer Kalorien über hochverarbeitete Lebensmittel auf, Kinder und Jugendliche 61,9 %.",
        sources: ["cdc2025"],
      },
    ],
  },

  quiz: {
    meta: {
      title: "Untersuchungen & Quiz: Wissen testen | Appetitologie",
      description:
        "Sechs Fragen zum globalen Ernährungs-Experiment, jede Antwort mit Quelle, und eine Anleitung, die eigenen Familienfotos über die Generationen zu betrachten.",
    },
    title: "Untersuchungen & Quiz",
    lead: "Prüfen Sie, was Sie über das Experiment wissen. Jede Antwort nennt ihre Quelle.",
    quizTitle: "Quiz: Das globale Ernährungs-Experiment",
    questions: [
      {
        id: "year",
        question:
          "Wenn man zwei Millionen Jahre Menschheitsgeschichte auf ein Jahr verdichtet: Wie lange hätten wir industriell verarbeitete Nahrung gegessen?",
        options: ["39 Minuten", "1,8 Tage", "2 Wochen"],
        correct: 0,
        explanation:
          "363 Tage steinzeitliche Rohkost, 1,8 Tage bäuerliche Vollwertkost und nur 39 Minuten industriell verarbeitete Nahrung.",
        source: "author",
      },
      {
        id: "hall",
        question: "Wie viel mehr Energie aßen Erwachsene in der NIH-Studie pro Tag mit hochverarbeiteten Mahlzeiten?",
        options: ["Etwa 100 kcal", "Etwa 500 kcal", "Etwa 1.000 kcal"],
        correct: 1,
        explanation: "508 kcal mehr pro Tag und 0,9 kg Gewichtszunahme in zwei Wochen.",
        source: "hall2019",
      },
      {
        id: "cdc",
        question: "Welchen Anteil ihrer Kalorien nehmen Menschen in den USA über hochverarbeitete Lebensmittel auf?",
        options: ["Etwa 25 %", "Etwa 40 %", "Etwa 55 %"],
        correct: 2,
        explanation: "55 % bei allen ab 1 Jahr (2021 bis 2023), 61,9 % bei Kindern und Jugendlichen.",
        source: "cdc2025",
      },
      {
        id: "sperm",
        question: "Um wie viel sank die durchschnittliche Spermienkonzentration zwischen 1973 und 2018?",
        options: ["Um etwa 15 %", "Um etwa 33 %", "Um etwa 51 %"],
        correct: 2,
        explanation: "Von etwa 101 auf 49 Millionen pro ml, ein Rückgang um 51,6 %. Seit 2000 beschleunigt sich der Rückgang.",
        source: "levine2023",
      },
      {
        id: "pottenger",
        question: "Welche Gruppe entwickelte in Pottengers Katzenversuchen über die Generationen zunehmende Veränderungen?",
        options: ["Die Gruppe mit rohem Fleisch", "Die Gruppe mit gekochtem Fleisch", "Keine der Gruppen"],
        correct: 1,
        explanation:
          "Die Gruppen mit gekochtem Fleisch entwickelten Veränderungen an Skelett, Zähnen und Fruchtbarkeit. Eine Arbeit von 2014 erklärt das durch einen Taurinmangel; deshalb ist die Studie als historisch markiert.",
        source: "davidson2014",
      },
      {
        id: "price",
        question:
          "Wie verhielt sich der Vitamin- und Mineralstoffgehalt traditioneller Kost laut Price zum empfohlenen Mindestbedarf?",
        options: ["Etwa die Hälfte", "Etwa gleich", "Etwa 4-mal mehr"],
        correct: 2,
        explanation:
          "Im Schnitt etwa 4-mal mehr Vitamine und Mineralstoffe; die typische Industrienahrung seiner Zeit erreichte den Mindestbedarf nicht.",
        source: "price1939",
      },
    ],
    check: "Antwort prüfen",
    correct: "Richtig.",
    incorrect: "Nicht ganz.",
    score: "Sie haben {correct} von {total} Fragen richtig beantwortet.",
    restart: "Quiz neu starten",
    investigation: {
      title: "Untersuchung: Ihre eigenen Familienfotos",
      lead: "Legen Sie Fotos von drei oder vier Generationen Ihrer Familie nebeneinander und betrachten Sie sie in Ruhe.",
      steps: [
        "Ordnen Sie die Fotos nach Generationen, von der ältesten bis zur jüngsten.",
        "Achten Sie in jeder Generation auf die Breite des Gesichts und des Unterkiefers.",
        "Betrachten Sie die Zähne: Stehen sie gerade, oder haben sie wenig Platz?",
        "Notieren Sie für jede Generation, was Sie sehen, ohne einzelne Personen zu bewerten.",
        "Wenn Sie möchten, teilen Sie Ihre Familiengeschichte oder lassen Sie die Fotos beurteilen.",
      ],
      note: "Das ist eine Art des Betrachtens, keine Diagnose. Viele Dinge prägen ein Gesicht; Ihre Fotos erzählen eine persönliche Geschichte.",
    },
  },

  evidence: {
    meta: {
      title: "Belege & Quellen: Was bekannt ist | Appetitologie",
      description:
        "Aktuelle Studien zu hochverarbeiteten Lebensmitteln zuerst, historische Beobachtungen von Price und Pottenger klar gekennzeichnet, alle Quellen aufgelistet.",
    },
    title: "Belege & Quellen",
    lead: "Aktuelle Studien zuerst. Historische Beobachtungen sind als solche gekennzeichnet. Alle Quellen dieses Bereichs stehen am Ende.",
    currentTitle: "Aktuelle Belege",
    current: [
      {
        id: "lancet",
        title: "Die Lancet-Serie zu hochverarbeiteten Lebensmitteln (2025)",
        paragraphs: [
          "Der erste Artikel einer dreiteiligen Serie verbindet Übersichtsarbeiten, eigene Auswertungen und Metaanalysen. Mehr als 100 prospektive Studien, Metaanalysen, randomisierte Studien und Mechanismusstudien zeigen ungünstige Folgen für fast alle Organsysteme.",
          "Das Fazit: Die Verdrängung bewährter Ernährungsweisen durch hochverarbeitete Lebensmittel ist ein Haupttreiber der weltweit wachsenden Last ernährungsbedingter chronischer Krankheiten.",
        ],
        sources: ["lancet2025"],
      },
      {
        id: "hall",
        title: "Die Ernährungsstudie der NIH (2019)",
        paragraphs: [
          "20 Erwachsene lebten im NIH Clinical Center und aßen je zwei Wochen lang eine hochverarbeitete und eine unverarbeitete Kost, abgestimmt auf Kalorien, Energiedichte, Makronährstoffe, Zucker, Salz und Ballaststoffe, so viel oder so wenig sie wollten.",
          "Mit der hochverarbeiteten Kost aßen sie 508 kcal mehr pro Tag und nahmen 0,9 kg zu; mit der unverarbeiteten Kost nahmen sie 0,9 kg ab.",
        ],
        sources: ["hall2019"],
      },
      {
        id: "cdc",
        title: "Wie viel hochverarbeitete Nahrung gegessen wird (2025)",
        paragraphs: [
          "In den USA nehmen Menschen ab 1 Jahr im Schnitt 55 % ihrer Kalorien über hochverarbeitete Lebensmittel auf, Kinder und Jugendliche 61,9 %, Erwachsene 53,0 % (Erhebung August 2021 bis August 2023).",
        ],
        sources: ["cdc2025"],
      },
      {
        id: "sperm",
        title: "Der Rückgang der Spermienzahl (2023)",
        paragraphs: [
          "Eine internationale Metaanalyse unter Leitung des Epidemiologen Hagai Levine wertete Daten aus 223 Studien mit mehr als 57.000 Männern in 53 Ländern aus.",
          "Die durchschnittliche Spermienkonzentration sank von etwa 101 Millionen pro ml (1973) auf etwa 49 Millionen pro ml (2018), ein Rückgang um 51,6 % in 45 Jahren. Die Gesamtzahl der Spermien pro Ejakulat sank um 62,3 %. Der jährliche Rückgang verdoppelte sich nach 2000 von 1,16 % auf 2,64 %.",
          "Die Ursachen sind noch nicht abschließend geklärt. Diskutiert werden unter anderem hormonell wirksame Umweltchemikalien, Umweltverschmutzung, Lebensstilfaktoren und die Umstellung auf immer stärker verarbeitete Lebensmittel.",
        ],
        note: "Zum Vergleich (Angaben des Autors): Zuchtbullen haben 1 bis 1,5 Milliarden Spermien pro ml, frei lebende Schimpansen 360 bis 760 Millionen, Bonobos 1 Milliarde. Auch Schimpansen und Zuchtbullen sind Umweltverschmutzung ausgesetzt, essen aber natürliche, unverarbeitete Nahrung. Dr. Max Dienel sieht darin einen Hinweis, dass hochverarbeitete Lebensmittel eine Hauptursache sind.",
        sources: ["levine2023", "author"],
      },
    ],
    historicalTitle: "Historische Beobachtungen",
    historical: [
      {
        id: "price",
        title: "Weston A. Price: eine Beobachtung aus der Zahnmedizin (1930er-Jahre)",
        paragraphs: [
          "Price reiste in abgelegene Regionen mehrerer Kontinente und untersuchte Menschen, die sich noch weitgehend traditionell ernährten. Menschen mit traditioneller Kost hatten fast immer breite Zahnbögen, gerade Zähne, sehr wenig Karies und kaum Krankheiten.",
          "In Nachbardörfern, in denen Zucker, Weißmehl und andere Industrienahrung schon eingeführt waren, sah das Bild meist anders aus. Die Umgebung hatte sich kaum verändert, nur die Nahrung. Price stellte fest: Hatten die Eltern ihre Ernährung auf Zivilisationskost umgestellt, hatten ihre Kinder zu schmale Unter- und Oberkiefer, und schiefe Zähne traten neu auf.",
          "Price analysierte auch traditionelle Kost: Im Schnitt enthielt sie etwa 4-mal mehr Vitamine und Mineralstoffe als der offiziell empfohlene Mindestbedarf, während die typische Industrienahrung seiner Zeit diesen nicht erreichte.",
        ],
        points: [
          "Deutlich mehr Karies",
          "Schmalere Ober- und Unterkiefer bei Kindern der nächsten Generation",
          "Häufige Zahnfehlstellungen",
          "Eine höhere Anfälligkeit für Tuberkulose",
          "Schwierige Geburten und mehr angeborene Fehlbildungen",
        ],
        historical: true,
        note: "Prices Arbeit wird in der modernen biomedizinischen Literatur selten direkt zitiert. Die Forschungsfelder Epigenetik und Developmental Origins of Health and Disease (DOHaD) untersuchen, wie die Ernährung der Eltern die Gesundheit der nächsten Generation beeinflussen kann.",
        sources: ["price1939", "priceDe2020"],
      },
      {
        id: "pottenger",
        title: "Francis M. Pottenger Jr.: die Katzenversuche (1932 bis 1942)",
        paragraphs: [
          "Gruppe 1 erhielt zwei Drittel rohes Fleisch, ein Drittel Rohmilch und Lebertran; Gruppe 2 zwei Drittel gekochtes Fleisch, ein Drittel Rohmilch und Lebertran. Gruppe 1 blieb über mehrere Generationen gesund.",
          "Gruppe 2 entwickelte zunehmende Veränderungen: längere, dünnere Gliedmaßenknochen, Zahnfehlstellungen mit zu kleinen Kiefern, verminderte Fruchtbarkeit und gereizteres Verhalten. Als spätere Generationen wieder Rohkost erhielten, bildeten sich viele dieser Veränderungen zurück, teils erst nach 4 Generationen.",
        ],
        historical: true,
        note: "Dass Taurin für Katzen lebensnotwendig ist, war damals noch nicht bekannt. 2014 kam eine Arbeit zu dem Schluss, dass die von Pottenger beobachteten Veränderungen einem Taurinmangel entsprechen. Die Studie wurde nie wiederholt und lässt sich nicht direkt auf Menschen übertragen. Sie zeigt ein Prinzip: Ernährung kann die Entwicklung über Generationen beeinflussen.",
        sources: ["pottenger", "davidson2014"],
      },
    ],
    openTitle: "Offene Fragen",
    open: [
      {
        id: "micronutrients",
        title: "Wie viele Vitamine brauchen wir?",
        paragraphs: [
          "Eaton und Konner (1997) zeigten, dass traditionelle Kost deutlich mehr Vitamine und Mineralstoffe enthält als die moderne Industrienahrung. Wie hoch der optimale Bedarf an Mikronährstoffen tatsächlich ist, wird in der Wissenschaft weiter diskutiert.",
          "Offizielle Empfehlungen ändern sich ständig. 2012 hob etwa die Deutsche Gesellschaft für Ernährung ihren Referenzwert für Vitamin D auf 20 µg (800 IE) pro Tag an. Sicher ist: Moderne hochverarbeitete Lebensmittel haben eine deutlich geringere Mikronährstoffdichte.",
        ],
        sources: ["eatonKonner1997", "dge2012"],
      },
    ],
    referencesTitle: "Alle Quellen",
  },
};
