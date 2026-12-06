import type { GneContent } from "./types";

/**
 * English content of the Global Nutrition Experiment section. Dr. Max
 * Dienel's text (English translation), edited lightly at the owner's
 * request: no "???", no capitals in body text, no "cure". New text (the
 * evidence summaries, quiz, map and form wording) is a draft for his
 * approval (requirement K3).
 */
export const en: GneContent = {
  section: {
    name: "Global Nutrition Experiment",
    nav: {
      landing: "The big question",
      timeline: "Timeline",
      family: "Generations & family stories",
      world: "Explore the world",
      quiz: "Investigations & quizzes",
      evidence: "Evidence & sources",
    },
    subnavLabel: "Pages in this section",
    breadcrumbLabel: "Breadcrumb",
    home: "Home",
    sourceLabel: "Source",
    sourcesLabel: "Sources",
    authorSource: "Dr. med. Max Dienel, author's summary",
    historicalLabel: "Historical",
    nextLabel: "Continue",
  },

  landing: {
    meta: {
      title: "The Global Nutrition Experiment | Appetitologie",
      description:
        "How much ultra-processed food can people endure? Dr. med. Max Dienel on current evidence, history and open questions of a worldwide nutrition experiment.",
    },
    title: "The Global Nutrition Experiment",
    lead: "The constant increase of highly processed foods (ultra-processed foods, UPF).",
    sublead: "Facts, consequences and new paths.",
    imageAlt:
      "A white plate piled high with doughnuts, macarons, ice cream, gummy sweets and chocolate bars on pale teal linen",
    intro: [
      "Since the beginning of industrialization around 1850, there has been more and more industrially highly processed food year after year. The effects on our health are catastrophic!",
      "By now, almost the entire world population is involuntarily taking part in this global nutrition experiment. The question is: how much industrially highly processed food can the individual, and humanity, endure?",
    ],
    evidence: {
      title: "What current research shows",
      lead: "Three recent findings frame the question.",
      facts: [
        {
          figure: "100+",
          label: "studies across nearly all organ systems",
          text: "A three-part Lancet series (November 2025) concludes that diets built on ultra-processed foods are displacing traditional diets and are a key driver of rising diet-related chronic disease.",
          source: "lancet2025",
        },
        {
          figure: "+508 kcal",
          label: "per day on ultra-processed meals",
          text: "In a randomised inpatient trial at the US National Institutes of Health, 20 adults ate about 500 kcal more per day on ultra-processed meals than on unprocessed meals matched for calories, sugar, fat, salt and fibre, and gained 0.9 kg in two weeks.",
          source: "hall2019",
        },
        {
          figure: "55%",
          label: "of daily calories in the USA",
          text: "People in the USA aged 1 and older get on average 55% of their calories from ultra-processed foods (2021 to 2023); children and teenagers 61.9%.",
          source: "cdc2025",
        },
      ],
      link: "All evidence and sources",
    },
    experiment: {
      title: "A global experiment without a control group",
      paragraphs: [
        "Never in human history has our diet changed as quickly as in the last 170 years.",
        "For almost two million years, humans lived as hunters and gatherers. Their diet consisted of natural, minimally processed and mostly raw foods: meat, fish, vegetables, fruits, nuts and seeds.",
        "Only very late, with industrialization in the 19th century, did a radical change begin. Sugar, refined flour, industrial vegetable fats and later a growing number of highly processed products became permanent components of the diet.",
        "Today, in many Western countries more than half of daily calories come from highly processed foods. From an evolutionary-biology perspective, this is a remarkable experiment. Compared to the whole of human history, this change amounts to just a blink of an eye.",
      ],
      question:
        "What happens to a species when its diet changes so radically within just a few generations?",
    },
    consequences: {
      title: "First consequences are already clearly visible",
      lead: "Part of the answer is well documented today. Parallel to the increasing industrialization of nutrition, many chronic diseases have increased sharply worldwide:",
      diseases: [
        "Overweight",
        "Type 2 diabetes",
        "Cardiovascular diseases",
        "Certain types of cancer",
        "Osteoarthritis and back pain",
      ],
      paragraphs: [
        "Numerous epidemiological studies show an association between a high consumption of highly processed foods and an increased risk of these diseases.",
        "But some researchers suspect that the effects of modern nutrition could go far beyond these known diseases.",
      ],
    },
    explore: {
      title: "Explore the experiment",
      lead: "Five ways into the question, each with its sources.",
      cards: {
        timeline: "From two million years of hunting and gathering to today's studies, every step with its source.",
        family: "Old and new family photos, Dr. Max Dienel's own included. Share your family's story.",
        world: "Where Weston A. Price examined traditional diets in the 1930s, and what is measured today.",
        quiz: "Test what you know about the experiment and look at your own family photos.",
        evidence: "Current studies first, historical observations clearly marked, every reference listed.",
      },
    },
    family: {
      title: "Generations & family stories",
      lead: "Look at the family photos of your ancestors. Dr. Max Dienel shows his own family and invites you to share yours. A personal story, not proof.",
      entriesLink: "All family stories",
      shareLink: "Share your family story",
    },
    why: {
      title: "Why I created this website",
      strong:
        "It very often breaks my heart when I see children and teenagers today. They so often look pale, sickly and degenerate.",
      text: "I want to make my contribution to finally making it known that we are all participants in a worldwide nutrition experiment with the question: how much industrial food can the individual human and humanity as a whole actually endure?",
    },
    meaning: {
      title: "What does this mean for us?",
      lead: "Even without final answers, the following can be stated:",
      strong: [
        "We should again orient our diet more closely to what the human body was originally designed for.",
        "That means we should again eat in a species-appropriate way!",
      ],
      text: "A diet with as few processed foods as possible is, from today's scientific perspective, clearly beneficial. This includes:",
      points: [
        "fresh, unprocessed foods",
        "with sufficient micronutrients",
        "largely avoiding highly processed foods such as sugar, refined flour and industrially produced vegetable fats",
      ],
      link: "Read the nutrition recommendations",
    },
    open: {
      title: "An open question of our time",
      strong:
        "We are in the middle of a global nutrition experiment, with long-term consequences that are not yet fully understood.",
      paragraphs: [
        "Perhaps one day people will look back on our time and conclude: the industrialization of nutrition was one of the greatest biological experiments in human history. An experiment whose long-term consequences we are only beginning to understand.",
      ],
      question: "What effects does our current highly processed diet have on future generations?",
    },
    act: {
      title: "What can we do?",
      lead: "Even though many questions are still open: the worldwide, largest nutrition experiment in human history threatens the existence of humanity. That is why we must act now.",
      individual: {
        title: "The individual solution",
        text: "Get out of industrial food. Increasingly eat natural, unprocessed foods. The Stone Age diet is the gold standard that has proven itself for millions of years!",
        link: "The nutrition recommendations",
      },
      political: {
        title: "The worldwide, political solution",
        paragraphs: [
          "Some problems, such as climate change, cannot be solved quickly, certainly not by individuals alone. In Pottenger's animal experiment, the cats had to be fed a pure raw food diet for over 4 generations before the skeletal changes had completely regressed.",
          "We will not achieve a nutrition turnaround through education and “conversion attempts” by individuals alone. Politics must act. Disease-causing industrial food must become more expensive or even be banned. The starting point is a tax on sweetened beverages, which is currently planned in Germany. A tax on sugar and all sweets would make sense; it already exists in over 100 countries. In return, natural, unprocessed foods should be allowed to be sold free of VAT. Fresh fruit must be cheaper than gummy bears or soft drinks!",
        ],
        demands: [
          "Make the long-term effects of highly processed foods known.",
          "We need a worldwide nutrition turnaround.",
          "We need a strong advocacy group for healthy nutrition.",
        ],
      },
    },
  },

  timeline: {
    meta: {
      title: "Timeline: how our diet changed | Appetitologie",
      description:
        "From two million years of hunting and gathering to the Lancet series of 2025: the timeline of the global nutrition experiment, every entry with its source.",
    },
    title: "Timeline: how our diet changed",
    lead: "Two million years of natural food, then a change within a few generations. Every entry names its source.",
    filterLabel: "Show entries",
    themes: { all: "All", diet: "Diet history", research: "Research", health: "Health data" },
    entries: [
      {
        id: "erectus",
        date: "about 1.9 million years ago",
        theme: "diet",
        title: "Hunters and gatherers",
        text: "Homo erectus appears. For almost two million years, humans live as hunters and gatherers on natural, minimally processed, mostly raw foods.",
        sources: ["smithsonianErectus", "author"],
      },
      {
        id: "farming",
        date: "within the last 12,000 years",
        theme: "diet",
        title: "The first farmers",
        text: "Homo sapiens makes the transition to producing food. Compressed into one year of human history, the agricultural whole-food diet lasts 1.8 days.",
        sources: ["smithsonianFood", "author"],
      },
      {
        id: "industrialization",
        date: "from about 1850",
        theme: "diet",
        title: "Industrialization of food",
        text: "Sugar, refined flour and industrial vegetable fats become permanent components of the diet, later followed by a growing number of highly processed products. In the compressed year, this is the last 39 minutes.",
        sources: ["author"],
      },
      {
        id: "price",
        date: "1930s",
        theme: "research",
        title: "Weston A. Price travels the world",
        text: "The American dentist examines people who still eat traditionally, from Alaska to the South Seas and Swiss mountain valleys, and compares them with neighbours who eat sugar and white flour.",
        sources: ["price1939"],
        historical: true,
      },
      {
        id: "pottenger",
        date: "1932 to 1942",
        theme: "research",
        title: "Pottenger's cat studies",
        text: "Francis M. Pottenger Jr. feeds cats raw or cooked meat over several generations. The cooked-meat groups develop increasing changes. A 2014 paper explains these changes by a taurine deficiency.",
        sources: ["pottenger", "davidson2014"],
        historical: true,
      },
      {
        id: "price-book",
        date: "1939",
        theme: "research",
        title: "“Nutrition and Physical Degeneration”",
        text: "Price publishes his observations with numerous photos. The German edition appeared in 2020.",
        sources: ["price1939", "priceDe2020"],
        historical: true,
      },
      {
        id: "sperm-1973",
        date: "1973",
        theme: "health",
        title: "Sperm concentration: about 101 million per ml",
        text: "The starting point of the largest analysis of sperm counts: 223 studies with more than 57,000 men in 53 countries.",
        sources: ["levine2023"],
      },
      {
        id: "eaton-konner",
        date: "1997",
        theme: "research",
        title: "Paleolithic nutrition revisited",
        text: "Eaton and Konner show that traditional diets contain significantly more vitamins and minerals than modern industrial nutrition.",
        sources: ["eatonKonner1997"],
      },
      {
        id: "sperm-2000",
        date: "from 2000",
        theme: "health",
        title: "The decline accelerates",
        text: "Sperm concentration falls by 2.64% per year after 2000, twice the rate measured from 1973 (1.16% per year).",
        sources: ["levine2023"],
      },
      {
        id: "vitamin-d",
        date: "2012",
        theme: "research",
        title: "Vitamin D: the recommendation is raised",
        text: "The German Nutrition Society (DGE) raises its reference value for vitamin D to 20 µg (800 IU) per day, a reminder that official recommendations keep changing.",
        sources: ["dge2012"],
      },
      {
        id: "sperm-2018",
        date: "2018",
        theme: "health",
        title: "Sperm concentration: about 49 million per ml",
        text: "A decline of 51.6% in 45 years. The total sperm count per ejaculate fell by 62.3% in the same period.",
        sources: ["levine2023"],
      },
      {
        id: "hall",
        date: "2019",
        theme: "research",
        title: "NIH trial: ultra-processed food leads to overeating",
        text: "On ultra-processed meals, 20 adults eat about 500 kcal more per day and gain 0.9 kg in two weeks; on unprocessed meals they lose 0.9 kg.",
        sources: ["hall2019"],
      },
      {
        id: "cdc",
        date: "2021 to 2023",
        theme: "health",
        title: "55% of calories from ultra-processed foods",
        text: "In the USA, people aged 1 and older get on average 55% of their calories from ultra-processed foods; children and teenagers 61.9%.",
        sources: ["cdc2025"],
      },
      {
        id: "lancet",
        date: "November 2025",
        theme: "research",
        title: "The Lancet series on ultra-processed foods",
        text: "More than 100 studies support the thesis that the displacement of traditional diets by ultra-processed foods is a key driver of the rising burden of diet-related chronic disease.",
        sources: ["lancet2025"],
      },
    ],
    note: "Entries marked historical are observations from the 1930s. They are part of the story of this research, not current proof.",
  },

  family: {
    meta: {
      title: "Generations & family stories | Appetitologie",
      description:
        "Old and new family photos as a personal story: Dr. med. Max Dienel shows his own family across generations and invites you to share your family's story.",
    },
    title: "Generations & family stories",
    lead: [
      "Many people report that earlier generations seem more “robust” and that their facial structures appear more distinct.",
      "Look at the family photos of your ancestors. You will see for yourself: only the grandparents and great-grandparents have “sturdy” faces. The lower jaws of the grandchildren become narrower and narrower, the teeth more crooked, and the faces more expressionless.",
    ],
    notProof:
      "These photos are a personal story, not proof. A single family cannot show what causes a change; they illustrate the question this section asks.",
    entriesTitle: "Family entries",
    entries: [
      {
        id: "dienel",
        title: "The Dienel extended family",
        text: "Photos of Dr. Max Dienel's extended family, across several generations.",
        status: "Photos are being prepared.",
      },
      {
        id: "ancestors",
        title: "Our “sturdy” ancestors",
        text: "Portraits of grandparents and great-grandparents from Dr. Max Dienel's family.",
        status: "Photos are being prepared.",
      },
      {
        id: "price",
        title: "Price's photo comparisons, 1930s",
        text: "Weston A. Price photographed people of the same population group, once with a traditional diet and once in the neighbouring village after modern foods arrived.",
        status: "Historical photos are being prepared.",
      },
    ],
    privacy:
      "For data protection reasons, no photos of today's children who show strong signs of physical degeneration are published here.",
    request: {
      title: "My request to you",
      points: [
        "Take the time to look closely at the photos on this website.",
        "Look at old and new family photos of your own relatives.",
        "Point friends and acquaintances to this website.",
        "Help make it known what the largest nutrition experiment in human history changes.",
      ],
    },
    consultation: {
      title: "Have your family photos assessed",
      text: "Send me your family photos. I will reply by email with an assessment of how far the degeneration in your family has already progressed. On request we can also talk about it by video call.",
      price: "The consultation costs €80 per hour.",
      link: "Arrange a consultation",
    },
    share: {
      title: "Share your family story",
      lead: "Would you agree to your family photos being published on this website, to support its educational work? The people depicted must have been deceased for at least 10 years, or each person shown sends a declaration of consent.",
      inactive:
        "Sending is not active yet. You can fill in the form, but nothing is transmitted until the service is switched on.",
      fields: {
        name: "Your name",
        email: "Email address",
        emailHint: "Only for questions about your story. Never published.",
        generations: "Which generations do the photos show?",
        generationsHint: "For example: great-grandparents (around 1910) to grandchildren (2020).",
        story: "Your family story",
        storyHint: "What do you notice when you compare the generations? At least 40 characters.",
        photos: "Family photos",
        photosHint: "JPG, PNG or WebP, up to 10 MB each, at most 12 photos.",
        purpose: "What should happen with your photos?",
        purposeAssessment: "An assessment for me (paid consultation)",
        purposePublish: "Publication on this website",
        purposeBoth: "Both",
      },
      consent: {
        privacy: "I agree that my details and photos are processed to handle my submission.",
        privacyLink: "Privacy policy",
        publication:
          "The people shown have been deceased for at least 10 years, or I will send a declaration of consent from each person shown.",
        publicationHint: "Required for publication.",
        pdf: "Declaration of consent (PDF)",
        pdfPending: "The declaration of consent will be available here as a PDF soon.",
      },
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address, for example name@example.com.",
        story: "Please write at least 40 characters about your family.",
        photosType: "Only JPG, PNG or WebP photos can be added.",
        photosSize: "Each photo can be at most 10 MB.",
        photosCount: "Please choose at most 12 photos.",
        privacy: "Please agree to the processing of your details.",
        publication: "For publication, please confirm the consent of the people shown.",
        summary: "Please check the marked fields.",
      },
      submit: "Check and send story",
      done: {
        title: "Your story is complete",
        text: "Thank you. Sending is not active yet, so nothing has been transmitted. Your entries stay in this browser window only.",
        reset: "Start again",
      },
      required: "required",
      selectedOne: "1 photo selected",
      selectedMany: "{count} photos selected",
    },
  },

  world: {
    meta: {
      title: "Explore the world: traditional diets | Appetitologie",
      description:
        "Where Weston A. Price examined traditional diets in the 1930s, from Alaska to the South Seas, and where today's studies measure ultra-processed food.",
    },
    title: "Explore the world",
    lead: "In the 1930s, Weston A. Price examined people who still ate traditionally on several continents. His observations were astonishingly consistent. Today, studies measure how far industrial food has spread.",
    mapLabel: "World map with the regions Price visited and today's measurements",
    legendHistorical: "Price's observations, 1930s (historical)",
    legendToday: "Today's measurements",
    regions: [
      {
        key: "alaska",
        name: "Alaska",
        period: "1930s",
        text: "Price examined the Inuit, who still ate their traditional diet. People with a traditional diet almost always had broad dental arches, straight teeth and very low rates of tooth decay.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "northAmerica",
        name: "North America",
        period: "1930s",
        text: "Indigenous peoples with a traditional diet, compared with neighbouring groups who had already switched to sugar and white flour.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "southAmerica",
        name: "South America",
        period: "1930s",
        text: "Indigenous peoples of South America. In neighbouring villages with industrial foods, Price found more tooth decay and narrower jaws in the next generation.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "southSea",
        name: "South Sea islands",
        period: "1930s",
        text: "Inhabitants of South Sea islands. The environment hardly changed; only the foods did. The changes were the same among the most diverse peoples, regardless of climate and surroundings.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "switzerland",
        name: "Swiss mountain valleys",
        period: "1930s",
        text: "Isolated mountain valleys in Switzerland, where people still lived on their traditional foods. Their neighbours who ate modern foods breathed the same air and did the same work.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "newZealand",
        name: "New Zealand (Maori)",
        period: "1930s",
        text: "The difference was most pronounced among the Maori: their foods contained 6.2 times as much calcium, 6.9 times as much phosphorus, 23.4 times as much magnesium, 58.3 times as much iron and 10 times as many fat-soluble vitamins as the recommended minimum requirement.",
        sources: ["price1939"],
        historical: true,
      },
      {
        key: "usa",
        name: "USA today",
        period: "2021 to 2023",
        text: "People aged 1 and older get on average 55% of their calories from ultra-processed foods; children and teenagers 61.9%.",
        sources: ["cdc2025"],
      },
    ],
  },

  quiz: {
    meta: {
      title: "Investigations & quiz: test your knowledge | Appetitologie",
      description:
        "Six questions on the global nutrition experiment, each answer with its source, and a guide to looking at your own family photos across the generations.",
    },
    title: "Investigations & quizzes",
    lead: "Test what you know about the experiment. Every answer names its source.",
    quizTitle: "Quiz: the global nutrition experiment",
    questions: [
      {
        id: "year",
        question:
          "If two million years of human history were compressed into one year, how long would we have eaten industrially processed food?",
        options: ["39 minutes", "1.8 days", "2 weeks"],
        correct: 0,
        explanation:
          "363 days of stone-age raw food, 1.8 days of agricultural whole food, and only 39 minutes of industrially processed food.",
        source: "author",
      },
      {
        id: "hall",
        question: "How much more energy did adults eat per day on ultra-processed meals in the NIH trial?",
        options: ["About 100 kcal", "About 500 kcal", "About 1,000 kcal"],
        correct: 1,
        explanation: "508 kcal more per day, and 0.9 kg weight gain within two weeks.",
        source: "hall2019",
      },
      {
        id: "cdc",
        question: "What share of their calories do people in the USA get from ultra-processed foods?",
        options: ["About 25%", "About 40%", "About 55%"],
        correct: 2,
        explanation: "55% for everyone aged 1 and older (2021 to 2023), 61.9% for children and teenagers.",
        source: "cdc2025",
      },
      {
        id: "sperm",
        question: "By how much did average sperm concentration fall between 1973 and 2018?",
        options: ["About 15%", "About 33%", "About 51%"],
        correct: 2,
        explanation: "From about 101 to 49 million per ml, a decline of 51.6%. The decline has accelerated since 2000.",
        source: "levine2023",
      },
      {
        id: "pottenger",
        question: "In Pottenger's cat studies, which group developed increasing changes over the generations?",
        options: ["The raw-meat group", "The cooked-meat group", "Neither group"],
        correct: 1,
        explanation:
          "The cooked-meat groups developed changes in skeleton, teeth and fertility. A 2014 paper explains this by a taurine deficiency, which is why the study is marked historical.",
        source: "davidson2014",
      },
      {
        id: "price",
        question:
          "How did the vitamin and mineral content of traditional diets compare with the recommended minimum, according to Price?",
        options: ["About half", "About the same", "About 4 times more"],
        correct: 2,
        explanation:
          "On average about 4 times more vitamins and minerals; the typical industrial food of his time did not reach the minimum.",
        source: "price1939",
      },
    ],
    check: "Check answer",
    correct: "Correct.",
    incorrect: "Not quite.",
    score: "You answered {correct} of {total} questions correctly.",
    restart: "Start the quiz again",
    investigation: {
      title: "Investigation: your own family photos",
      lead: "Lay out photos of three or four generations of your family side by side and look at them calmly.",
      steps: [
        "Sort the photos by generation, from the oldest to the youngest.",
        "Look at the width of the face and the lower jaw in each generation.",
        "Look at the teeth: are they straight, or is there little room for them?",
        "Note what you see for each generation, without judging individual people.",
        "If you like, share your family story or have the photos assessed.",
      ],
      note: "This is a way of looking, not a diagnosis. Many things shape a face; your photos tell a personal story.",
    },
  },

  evidence: {
    meta: {
      title: "Evidence & sources: what is known | Appetitologie",
      description:
        "Current studies on ultra-processed food first, historical observations by Price and Pottenger clearly marked, and every reference of this section listed.",
    },
    title: "Evidence & sources",
    lead: "Current studies first. Historical observations are marked as such. Every reference used in this section is listed at the end.",
    currentTitle: "Current evidence",
    current: [
      {
        id: "lancet",
        title: "The Lancet series on ultra-processed foods (2025)",
        paragraphs: [
          "The first paper of a three-part series combines reviews, original analyses and meta-analyses. More than 100 prospective studies, meta-analyses, randomised trials and mechanistic studies cover adverse outcomes across nearly all organ systems.",
          "Its conclusion: the displacement of long-established diets by ultra-processed foods is a key driver of the escalating global burden of diet-related chronic diseases.",
        ],
        sources: ["lancet2025"],
      },
      {
        id: "hall",
        title: "The NIH feeding trial (2019)",
        paragraphs: [
          "20 adults lived at the NIH Clinical Center and ate an ultra-processed and an unprocessed diet for two weeks each, matched for calories, energy density, macronutrients, sugar, salt and fibre, as much or as little as they wanted.",
          "On the ultra-processed diet they ate 508 kcal more per day and gained 0.9 kg; on the unprocessed diet they lost 0.9 kg.",
        ],
        sources: ["hall2019"],
      },
      {
        id: "cdc",
        title: "How much ultra-processed food is eaten (2025)",
        paragraphs: [
          "In the USA, people aged 1 and older get on average 55% of their calories from ultra-processed foods; children and teenagers 61.9%, adults 53.0% (survey August 2021 to August 2023).",
        ],
        sources: ["cdc2025"],
      },
      {
        id: "sperm",
        title: "The decline in sperm counts (2023)",
        paragraphs: [
          "An international meta-analysis led by the epidemiologist Hagai Levine examined data from 223 studies with more than 57,000 men in 53 countries.",
          "Average sperm concentration fell from about 101 million per ml (1973) to about 49 million per ml (2018), a decline of 51.6% within 45 years. The total sperm count per ejaculate fell by 62.3%. The decline per year doubled after 2000, from 1.16% to 2.64%.",
          "The causes have not yet been conclusively clarified. Among other things, hormonally active environmental chemicals, environmental pollution, lifestyle factors and the switch to increasingly highly processed foods are discussed.",
        ],
        note: "For comparison (author's figures): breeding bulls have 1 to 1.5 billion sperm per ml, free-living chimpanzees 360 to 760 million, bonobos 1 billion. Chimpanzees and breeding bulls are also exposed to environmental pollution, but they eat natural, unprocessed food. Dr. Max Dienel sees this as speaking for the hypothesis that highly processed foods are a main cause.",
        sources: ["levine2023", "author"],
      },
    ],
    historicalTitle: "Historical observations",
    historical: [
      {
        id: "price",
        title: "Weston A. Price: an observation from dentistry (1930s)",
        paragraphs: [
          "Price travelled to remote regions on several continents and examined people who still ate largely traditional diets. People with a traditional diet almost always had broad dental arches, straight teeth, very low rates of tooth decay and hardly any diseases.",
          "In neighbouring villages, where sugar, white flour and other industrial foods had already been introduced, the picture was mostly different. The environment had hardly changed; only the foods had. Price found: when the parents had switched their diet to civilization food, their children had lower and upper jaws that were too narrow, and crooked teeth newly appeared.",
          "Price also analysed traditional diets: on average they contained about 4 times more vitamins and minerals than the officially recommended minimum requirement, while the typical industrial food of his time did not reach it.",
        ],
        points: [
          "Significantly more tooth decay",
          "Narrower upper and lower jaws in children of the next generation",
          "Frequent dental misalignment",
          "A higher susceptibility to tuberculosis",
          "Difficult births and more congenital malformations",
        ],
        historical: true,
        note: "Price's work is rarely cited directly in modern biomedical literature. The research fields of epigenetics and Developmental Origins of Health and Disease (DOHaD) study how the diet of parents can affect the health of the next generation.",
        sources: ["price1939", "priceDe2020"],
      },
      {
        id: "pottenger",
        title: "Francis M. Pottenger Jr.: the cat studies (1932 to 1942)",
        paragraphs: [
          "Group 1 received two-thirds raw meat, one-third raw milk and cod liver oil; group 2 two-thirds cooked meat, one-third raw milk and cod liver oil. Group 1 remained healthy over several generations.",
          "Group 2 developed increasing changes: longer, thinner limb bones, dental misalignment with jaws that were too small, reduced fertility, and more irritable behaviour. When later generations were given raw food again, many of these changes regressed, in part only after 4 generations.",
        ],
        historical: true,
        note: "Taurine was not yet known to be essential for cats. In 2014, a paper concluded that the changes Pottenger saw correspond to a taurine deficiency. The study was never replicated, and it cannot be transferred directly to humans. It shows a principle: nutrition can influence development across generations.",
        sources: ["pottenger", "davidson2014"],
      },
    ],
    openTitle: "Open questions",
    open: [
      {
        id: "micronutrients",
        title: "How many vitamins do we need?",
        paragraphs: [
          "Eaton and Konner (1997) showed that traditional diets contain significantly more vitamins and minerals than modern industrial nutrition. How high the optimal requirement of micronutrients really is remains a subject of discussion in science.",
          "Official recommendations keep changing. In 2012, for example, the German Nutrition Society raised its reference value for vitamin D to 20 µg (800 IU) per day. What is certain is that modern highly processed foods have a significantly lower micronutrient density.",
        ],
        sources: ["eatonKonner1997", "dge2012"],
      },
    ],
    referencesTitle: "All references",
  },
};
