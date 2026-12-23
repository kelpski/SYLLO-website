/**
 * Latviešu teksti Syllo mārketinga vietnei.
 * Struktūrai jābūt identiskai `en.ts` (to pārbauda tips `Messages`).
 * Visi demo dati ir izdomāti: nav īsta skolēna, skolas, skolotāja vai stundu saraksta.
 */
import type { Messages } from "./en";

export const lv: Messages = {
  meta: {
    siteName: "Syllo",
    title: "Syllo — Skola, sakārtota.",
    description:
      "Syllo ir personīgais skolas asistents skolēniem. Mājasdarbi, termiņi, stundu saraksts un tavs personīgais grafiks — gudri saplānoti.",
    ogAlt: "Syllo — Skola, sakārtota.",
  },

  nav: {
    primary: "Galvenā navigācija",
    skip: "Pāriet uz saturu",
    home: "Syllo sākumlapa",
    features: "Iespējas",
    how: "Kā tas strādā",
    ai: "AI asistents",
    pricing: "Cenas",
    faq: "BUJ",
    signIn: "Pieslēgties",
    getStarted: "Sākt",
    openMenu: "Atvērt izvēlni",
    closeMenu: "Aizvērt izvēlni",
    language: "Valoda",
  },

  common: {
    interactiveDemo: "Interaktīvs demo",
    fictional: "Izdomāti piemēra dati",
    draftNotice: "Melnraksts — gaida juridisku pārskatīšanu",
    draftBody:
      "Šis dokuments ir darba melnraksts. Tas apraksta, kā plānojam, ka Syllo darbosies, un to vēl nav pārskatījis jurists. Pirms publiskās palaišanas tas tiks atjaunināts.",
    lastUpdated: "Pēdējās izmaiņas",
    updatedDate: "2026. gada 21. decembris",
    onThisPage: "Šajā lapā",
    backHome: "Atpakaļ uz sākumu",
    readMore: "Lasīt rakstu",
    minutes: "min",
    reset: "Atiestatīt",
  },

  subjects: {
    math: "Matemātika",
    latvian: "Latviešu valoda",
    english: "Angļu valoda",
    biology: "Bioloģija",
    physics: "Fizika",
    chemistry: "Ķīmija",
    literature: "Literatūra",
    economics: "Ekonomika",
    history: "Vēsture",
    computing: "Datorika",
  },

  phone: {
    time: "14:05",
    greeting: "Labdien, Elza.",
    date: "Otrdiena, 3. marts",
    progressTitle: "Šodien",
    progressValue: "Izdarīti 3 no 5",
    aiLabel: "Ieteikums",
    aiBody: "Sāc bioloģijas darba lapu tagad. 40 minūtes paspēsi pirms boksa 18:00.",
    aiAction: "Sākt sesiju",
    prioritiesTitle: "Prioritātes",
    seeAll: "Visi",
    priorities: [
      { id: "math", title: "Matemātikas kontroldarbs", meta: "Ceturtdien, 4. nodaļa", tone: "indigo" },
      { id: "biology", title: "Bioloģijas darba lapa", meta: "Jānodod rīt", tone: "amber" },
      { id: "study", title: "Mācību sesija", meta: "16:00–16:45", tone: "sky" },
      { id: "boxing", title: "Boksa treniņš", meta: "18:00–19:30", tone: "coral" },
    ],
    tabs: { home: "Sākums", calendar: "Kalendārs", ai: "Jautāt Syllo AI", tasks: "Uzdevumi", insights: "Pārskats" },
  },

  hero: {
    title: "Skola, sakārtota",
    tagline: "Mājasdarbi, termiņi, stundu saraksts un tavs personīgais grafiks — gudri saplānoti.",
    ctaPrimary: "Sākt bez maksas",
    ctaSecondary: "Kā tas strādā",
    note: "Sāc bez maksas. Pievieno darbus no ekrānuzņēmumiem, teksta, PDF vai kalendāra failiem.",
    phoneLabel: "Syllo mobilā lietotne: Elzas šodienas pārskats",
    cards: {
      math: { title: "Matemātikas kontroldarbs", meta: "Ceturtdien" },
      biology: { title: "Bioloģijas mājasdarbs", meta: "Jānodod rīt" },
      boxing: { title: "Boksa treniņš", meta: "18:00" },
      study: { title: "Mācību sesija", meta: "45 min" },
      progress: { title: "Dienas progress", meta: "60%" },
    },
  },

  problem: {
    title: "Pārāk daudz termiņu. Pārāk maz laika.",
    body:
      "Mājasdarbi ir e-dienasgrāmatā, kontroldarbu datumi klases čatā, treniņi galvā, bet izmaiņas stundu sarakstā — uz šorīt pierakstītas lapiņas. Visu to pārraudzīt ir atsevišķs darbs.",
    resolved: "Syllo to savāc vienā mierīgā skatā, sakārtotu pēc tā, kas jādara vispirms.",
    stateScattered: "Izkaisīts",
    stateOrganised: "Sakārtots",
    groups: { today: "Šodien", tomorrow: "Rīt", week: "Vēlāk šonedēļ" },
    items: [
      { id: "chem", kind: "Uzdevums", title: "Ķīmija: izlīdzināt 10 vienādojumus", meta: "Jānodod šodien", group: "today" },
      { id: "room", kind: "Izmaiņas sarakstā", title: "Fizika pārcelta uz 204. kabinetu", meta: "3. stunda", group: "today" },
      { id: "boxing", kind: "Personīgi", title: "Boksa treniņš", meta: "18:00", group: "today" },
      { id: "bio", kind: "Uzdevums", title: "Bioloģijas darba lapa", meta: "Jānodod rīt", group: "tomorrow" },
      { id: "note", kind: "Skolotājas piezīme", title: "Uz matemātiku paņemt kalkulatoru", meta: "Rīt", group: "tomorrow" },
      { id: "math", kind: "Kontroldarbs", title: "Matemātikas kontroldarbs, 4. nodaļa", meta: "Ceturtdien", group: "week" },
      { id: "essay", kind: "Uzdevums", title: "Latviešu valodas eseja, 400 vārdi", meta: "Piektdien", group: "week" },
      { id: "cinema", kind: "Personīgi", title: "Kino ar draugiem", meta: "Piektdien 19:00", group: "week" },
    ],
  },

  how: {
    title: "No dienasgrāmatas līdz plānam trīs soļos",
    body:
      "Syllo pagaidām nesinhronizējas ar E-klasi. Tu pats nosaki, kas tiek pievienots: uzņem ekrānuzņēmumu, ielīmē tekstu, augšupielādē PDF vai pievieno kalendāra failu.",
    stepsLabel: "Soļi",
    steps: [
      {
        title: "Pievieno savus mācību darbus",
        body: "Uzņem dienasgrāmatas ekrānuzņēmumu vai ielīmē tekstu. Syllo nolasa uzdevumus, un tu katru pārbaudi pirms saglabāšanas.",
      },
      {
        title: "Ļauj Syllo sakārtot grafiku",
        body: "Stundas, treniņi un plāni nonāk vienā kalendārā. Syllo novērtē, cik daudz laika vajag, un atrod brīvu laiku pirms katra termiņa.",
      },
      {
        title: "Seko savam personīgajam plānam",
        body: "Katra diena sākas ar īsu sarakstu ar svarīgāko. Kad kaut ko pabeidz, pārējā nedēļa pielāgojas.",
      },
    ],
    diary: {
      label: "Izdomāts skolas dienasgrāmatas ekrānuzņēmums",
      school: "Demo skola Nr. 0",
      week: "10. nedēļa",
      columns: { subject: "Priekšmets", homework: "Mājasdarbs", due: "Termiņš" },
      rows: [
        { subject: "Matemātika", homework: "4.2.–4.8. uzd., 112. lpp.", due: "Tr" },
        { subject: "Bioloģija", homework: "Darba lapa „Fotosintēze”", due: "Ot" },
        { subject: "Angļu valoda", homework: "Unit 6 vocabulary", due: "Tr" },
        { subject: "Latviešu valoda", homework: "Eseja, 400 vārdi", due: "Pk" },
      ],
    },
    importAction: "Nolasīt ekrānuzņēmumu",
    importing: "Nolasa ekrānuzņēmumu…",
    importAgain: "Sākt no jauna",
    importDone: "Atrasti 4 uzdevumi. Pārbaudi tos un saglabā.",
    extracted: [
      { subject: "math", dueDay: 2, title: "4.2.–4.8. uzdevums, 112. lpp.", due: "Trešdiena", minutes: 45 },
      { subject: "biology", dueDay: 1, title: "Darba lapa „Fotosintēze”", due: "Otrdiena", minutes: 40 },
      { subject: "english", dueDay: 2, title: "6. nodaļas vārdu krājums", due: "Trešdiena", minutes: 30 },
      { subject: "latvian", dueDay: 4, title: "Eseja, 400 vārdi", due: "Piektdiena", minutes: 90 },
    ],
    estimated: "Aptuveni",
    planTitle: "Šī nedēļa",
    planDays: ["Pr", "Ot", "Tr", "Ce", "Pk"],
    todayTitle: "Šodienas plāns",
    todayItems: [
      { title: "Bioloģijas darba lapa", meta: "15:30–16:10" },
      { title: "Matemātika 4.2.–4.8.", meta: "16:20–17:05" },
      { title: "Boksa treniņš", meta: "18:00–19:30" },
    ],
    privacyNote: "Ekrānuzņēmumi pēc nolasīšanas tiek dzēsti, ja vien neizvēlies tos paturēt.",
  },

  planner: {
    title: "Grafiks, kas pielāgojas tev",
    body:
      "Syllo ieplāno mācību sesijas tavā īstajā brīvajā laikā: pēc stundām, ap treniņiem, pirms katra termiņa. Kad nedēļa mainās, mainās arī plāns.",
    controlsLabel: "Maini Elzas nedēļu",
    controls: {
      training: "Pievienot treniņu trešdien 18:00",
      missed: "Izlaista pirmdienas vakara sesija",
      testMoved: "Matemātikas kontroldarbs pārcelts uz trešdienu",
    },
    reset: "Atiestatīt nedēļu",
    days: ["Pr", "Ot", "Tr", "Ce", "Pk"],
    daysLong: ["Pirmdiena", "Otrdiena", "Trešdiena", "Ceturtdiena", "Piektdiena"],
    legend: { lesson: "Stundas", personal: "Personīgi", study: "Mācību sesija", done: "Izdarīts", missed: "Izlaists" },
    events: { boxing: "Bokss", piano: "Klavierstunda", cinema: "Kino", training: "Treniņš" },
    tasks: {
      "math-test": "Gatavošanās matemātikas kontroldarbam",
      "bio-hw": "Bioloģijas darba lapa",
      "eng-vocab": "Angļu valodas vārdi",
      "lv-essay": "Latviešu valodas eseja",
      "phys-lab": "Fizikas laboratorijas darbs",
    },
    deadlinesTitle: "Termiņi",
    due: "Termiņš",
    summaryInitial: "Ieplānotas {sessions} sesijas, kopā {hours} mācību šonedēļ.",
    summaryChanged: "Pārplānots: pārcelts {moved}, pievienots {added}, noņemts {removed}.",
    summaryNoChange: "Nekas nebija jāpārceļ.",
    unscheduled: "Uzdevumam „{task}” pirms termiņa vēl vajag {minutes} min.",
    rules: [
      "Vispirms tuvākais termiņš, tad prioritāte",
      "Līdz 2 stundām mācību dienā",
      "15 minūšu rezerve ap citām aktivitātēm",
      "Lieli darbi sadalīti pa vairākām dienām",
    ],
    rulesTitle: "Kā šis demo pieņem lēmumus",
    sessionLabel: "{task}, {day} {start}–{end}",
  },

  assistant: {
    title: "Iepazīsties ar savu personīgo skolas asistentu",
    body:
      "Jautā par savu nedēļu vienkāršiem vārdiem — latviski vai angliski. Syllo atbild, balstoties uz taviem uzdevumiem, stundu sarakstu un plāniem, un tu nosaki, ko tas drīkst redzēt.",
    pick: "Izmēģini jautājumu",
    you: "Tu",
    syllo: "Syllo",
    thinking: "Syllo domā",
    placeholder: "Izvēlies jautājumu, lai izmēģinātu demo",
    inputNote: "Šajā demo jautājumi ir sagatavoti iepriekš",
    disclaimer: "Iepriekš sagatavotas atbildes ar izdomātiem datiem. Lietotnē atbildes balstās uz tavu grafiku.",
    markDone: "Atzīmēt kā izdarītu",
    markOpen: "Atzīmēt kā neizdarītu",
    conversations: [
      {
        id: "before-training",
        question: "Ko man mācīties pirms treniņa?",
        answer:
          "Līdz boksam 18:00 tev ir aptuveni stunda un 35 minūtes. Sāc ar bioloģijas darba lapu, jo tā jānodod rīt, un pēc tam viens matemātikas atkārtošanas bloks ceturtdienas kontroldarbam.",
        cards: [
          { subject: "biology", title: "Bioloģijas darba lapa", due: "Jānodod rīt", minutes: 40 },
          { subject: "math", title: "Matemātika: atkārtot 4. nodaļu", due: "Kontroldarbs ceturtdien", minutes: 45 },
        ],
      },
      {
        id: "due-tomorrow",
        question: "Kas jānodod rīt?",
        answer: "Rīt, trešdien, jānodod divi darbi. Vārdu krājumam vajadzētu pietikt ar pusstundu.",
        cards: [
          { subject: "english", title: "6. nodaļas vārdu krājums", due: "Jānodod rīt", minutes: 30 },
          { subject: "math", title: "4.2.–4.8. uzdevums", due: "Jānodod rīt", minutes: 45 },
        ],
      },
      {
        id: "plan-test",
        question: "Saplāno manu nedēļu ap matemātikas kontroldarbu",
        answer:
          "Sadalīju divas stundas atkārtošanas no pirmdienas līdz trešdienai un atstāju otrdienas vakaru brīvu boksam. Vai pievienot trešdien izmēģinājuma testu?",
        cards: [
          { subject: "math", title: "Atkārtošana: funkcijas", due: "Pirmdien 16:20", minutes: 40 },
          { subject: "math", title: "Atkārtošana: vienādojumi", due: "Otrdien 16:10", minutes: 40 },
          { subject: "math", title: "Izmēģinājuma tests", due: "Trešdien 17:15", minutes: 40 },
        ],
      },
      {
        id: "en-tomorrow",
        question: "What’s due tomorrow?",
        answer: "Two things are due tomorrow. Start with Biology; it should take about 40 minutes.",
        cards: [
          { subject: "biology", title: "Worksheet: Photosynthesis", due: "Due tomorrow", minutes: 40 },
          { subject: "literature", title: "Read pages 45–60", due: "Due tomorrow", minutes: 25 },
        ],
      },
    ],
  },

  widgets: {
    title: "Tava skolas diena vienā skatienā",
    body:
      "Sākuma ekrāna logrīki parāda, kas sekos, neatverot lietotni: šodienas plānu, nākamo stundu, progresu, gaidāmos kontroldarbus un fokusa taimeri.",
    widgetLabel: "Logrīks",
    sizeLabel: "Izmērs",
    appearanceLabel: "Izskats",
    sizes: { small: "Mazs", medium: "Vidējs", large: "Liels" },
    appearances: { light: "Gaišs", dark: "Tumšs" },
    names: {
      today: "Šodien",
      next: "Nākamā stunda",
      progress: "Dienas progress",
      tests: "Gaidāmie kontroldarbi",
      focus: "Fokusa taimeris",
    },
    today: {
      date: "Ot, 3. marts",
      items: [
        { title: "Bioloģijas darba lapa", meta: "15:30" },
        { title: "Matemātikas atkārtošana", meta: "16:20" },
        { title: "Boksa treniņš", meta: "18:00" },
        { title: "Angļu valodas vārdi", meta: "20:00" },
      ],
      more: "+{count} vēl",
    },
    next: { subject: "Fizika", time: "10:20", room: "204. kabinets", inMinutes: "pēc 12 min", after: "Pēc tam: matemātika, 11:10" },
    progress: { done: "Izdarīti 3 no 5", streak: "Mācību sērija: 4 dienas", left: "Šodien vēl 2 uzdevumi" },
    tests: {
      items: [
        { subject: "math", title: "Matemātika", when: "Ceturtdien", days: "2 dienas" },
        { subject: "chemistry", title: "Ķīmija", when: "Nākamajā pirmdienā", days: "6 dienas" },
        { subject: "history", title: "Vēsture", when: "17. martā", days: "14 dienas" },
      ],
    },
    focus: { label: "Fokuss", start: "Sākt", pause: "Pauze", resume: "Turpināt", reset: "Atiestatīt", task: "Matemātikas atkārtošana" },
    appIcons: ["Foto", "Mūzika", "Kartes", "Piezīmes", "Kamera", "Pulkstenis", "Laikapstākļi", "Faili"],
  },

  study: {
    title: "Pārvērt mācību materiālus zināšanās",
    body:
      "Augšupielādē stundas pierakstus vai darba lapu, un Syllo no tiem izveido kopsavilkumu, kartītes un izmēģinājuma testu, kā arī ieplāno atkārtošanu pirms kontroldarba.",
    docLabel: "Tavs materiāls",
    docTitle: "Bioloģija: fotosintēze",
    docSubtitle: "Stundas pieraksti, 2 lappuses",
    docBody: [
      "Fotosintēze ir process, kurā augi, izmantojot gaismas enerģiju, no ogļskābās gāzes un ūdens veido glikozi. Tā notiek hloroplastos, galvenokārt lapu šūnās.",
      "Hlorofils visvairāk absorbē sarkano un zilo gaismu. Skābeklis kā blakusprodukts izdalās caur atvārsnītēm.",
      "No gaismas atkarīgās reakcijas notiek tilakoīdu membrānās un rada ATP un NADPH. Kalvina ciklā stromā tos izmanto, lai ogļskābo gāzi saistītu cukurā.",
    ],
    tabsLabel: "Mācību rīki",
    tabs: { summary: "Kopsavilkums", flashcards: "Kartītes", test: "Izmēģinājuma tests", schedule: "Atkārtošanas plāns" },
    summary: [
      "Augi gaismas enerģiju, CO₂ un ūdeni pārvērš glikozē un skābeklī.",
      "Process notiek hloroplastos; hlorofils absorbē sarkano un zilo gaismu.",
      "No gaismas atkarīgās reakcijas (tilakoīdos) rada ATP un NADPH.",
      "Kalvina cikls (stromā) tos izmanto, lai no CO₂ veidotu cukuru.",
    ],
    flashcardHint: "Izvēlies kartīti, lai to apgrieztu",
    flashcards: [
      { front: "Kur notiek fotosintēze?", back: "Hloroplastos, galvenokārt lapu šūnās." },
      { front: "Kādu gaismu hlorofils absorbē visvairāk?", back: "Sarkano un zilo gaismu." },
      { front: "Ko rada no gaismas atkarīgās reakcijas?", back: "ATP un NADPH (un skābekli kā blakusproduktu)." },
      { front: "Kur notiek Kalvina cikls?", back: "Hloroplasta stromā." },
    ],
    testQuestions: [
      {
        question: "Kas izdalās kā fotosintēzes blakusprodukts?",
        options: ["Ogļskābā gāze", "Skābeklis", "Slāpeklis"],
        correct: 1,
      },
      {
        question: "Kurā hloroplasta daļā notiek Kalvina cikls?",
        options: ["Tilakoīdu membrānā", "Stromā", "Šūnapvalkā"],
        correct: 1,
      },
      {
        question: "Kādas krāsas gaismu hlorofils absorbē vislabāk?",
        options: ["Zaļo un dzelteno", "Sarkano un zilo", "Tikai ultravioleto"],
        correct: 1,
      },
    ],
    correct: "Pareizi",
    incorrect: "Ne gluži. Pareizā atbilde: {answer}",
    score: "Pareizi {score} no {total}",
    retry: "Mēģināt vēlreiz",
    schedule: [
      { when: "Rīt", what: "Kartītes", minutes: 10 },
      { when: "Pēc 3 dienām", what: "Izmēģinājuma tests", minutes: 15 },
      { when: "Pēc nedēļas", what: "Kopsavilkuma atkārtošana", minutes: 10 },
      { when: "Dienu pirms kontroldarba", what: "Pilns izmēģinājuma tests", minutes: 25 },
    ],
    scheduleNote: "Intervālu atkārtošana: katra nākamā reize ir nedaudz vēlāk nekā iepriekšējā.",
  },

  devices: {
    title: "Sāc telefonā. Turpini jebkur.",
    body:
      "Syllo darbojas iPhone, Android tālruņos un pārlūkā. Atzīmē kaut ko telefonā, un tas ir izdarīts arī datorā.",
    hint: "Atzīmē uzdevumu jebkurā ierīcē",
    labels: { phone: "Telefons", tablet: "Planšete", laptop: "Klēpjdators" },
    listTitle: "Šodien",
    synced: "Sinhronizēts",
    tasks: [
      { id: "math", title: "Matemātika 4.2.–4.8.", meta: "45 min" },
      { id: "bio", title: "Bioloģijas darba lapa", meta: "40 min" },
      { id: "gloves", title: "Ielikt somā boksa cimdus", meta: "Līdz 17:30" },
    ],
    doneCount: "Izdarīti {done} no {total}",
  },

  integrations: {
    title: "Strādā tā, kā strādā tava skola",
    body:
      "Mēs norādām tikai to, kas ir pieejams. Integrācijas, kurām vajag apstiprinājumu vai iestatīšanu, ir tā arī atzīmētas, un mēs nekad neprasām tavu skolas sistēmas paroli.",
    available: {
      title: "Pieejams",
      description: "Gatavs lietošanai Syllo.",
      items: [
        { name: "Manuāla ievade", note: "Pievieno uzdevumus, kontroldarbus un notikumus pats" },
        { name: "Ekrānuzņēmuma imports", note: "Nolasa uzdevumus no dienasgrāmatas attēla" },
        { name: "Teksta imports", note: "Ielīmē mājasdarbus no jebkuras ziņas vai vietnes" },
        { name: "PDF imports", note: "Darba lapas, stundu saraksti un pieraksti" },
        { name: "Kalendāra faila (.ics) imports", note: "Pievieno eksportētu kalendāru" },
      ],
    },
    configuration: {
      title: "Nepieciešama iestatīšana",
      description: "Darbojas, kad pievieno savu kontu.",
      items: [
        { name: "Google Calendar", note: "Divvirzienu sinhronizācija pēc pieslēgšanās ar Google" },
        { name: "Outlook Calendar", note: "Sinhronizācija pēc pieslēgšanās ar Microsoft" },
      ],
    },
    planned: {
      title: "Plānots",
      description: "Vēl nav pieejams. Tas nenozīmē sadarbību.",
      items: [
        { name: "E-klase", note: "Tikai tad, kad oficiāla integrācija būs atļauta" },
        { name: "Mykoob", note: "Plānots" },
        { name: "Google Classroom", note: "Plānots" },
        { name: "Microsoft Teams for Education", note: "Plānots" },
        { name: "Moodle", note: "Plānots" },
      ],
    },
    disclaimer:
      "Produktu nosaukumi pieder to īpašniekiem. Syllo ir neatkarīgs produkts un nav saistīts ne ar vienu no tiem, un tie to neatbalsta.",
  },

  privacy: {
    title: "Tavi mācību dati paliek tavi",
    body:
      "Syllo ir veidots skolēniem, tāpēc mēs vācam pēc iespējas mazāk datu un dodam tev skaidru kontroli pār pārējiem.",
    items: [
      {
        icon: "plug",
        title: "Integrācijas izvēlies tu",
        body: "Nekas netiek pievienots, ja to nepievieno tu, un jebkurā brīdī vari atvienot. Mēs nekad neprasām tavu E-klases paroli.",
      },
      {
        icon: "minimise",
        title: "Tikai tas, kas vajadzīgs",
        body: "Vācam datus, kas nepieciešami funkcijas darbībai, un neko reklāmai. Syllo nepārdod personas datus.",
      },
      {
        icon: "ai",
        title: "Nosaki, ko redz AI",
        body: "Izvēlies, kurus priekšmetus, piezīmes un importus asistents drīkst izmantot. Importētie ekrānuzņēmumi pēc apstrādes pēc noklusējuma tiek dzēsti.",
      },
      {
        icon: "lock",
        title: "Droša glabāšana",
        body: "Dati pārsūtīšanas laikā ir šifrēti, faili glabājas privātā krātuvē, un piekļuves kontrole rindu līmenī nodala katru kontu.",
      },
      {
        icon: "permissions",
        title: "Atļaujas, kuras vari pārskatīt",
        body: "Paziņojumu, kalendāra un AI atļaujas vari apskatīt un mainīt iestatījumos jebkurā laikā.",
      },
      {
        icon: "delete",
        title: "Dzēs savu kontu",
        body: "Dzēs kontu un tā datus tieši lietotnē. Mēs precīzi paskaidrojam, kas tiek dzēsts un kad.",
      },
    ],
    link: "Lasīt privātuma politiku",
  },

  pricing: {
    title: "Pamata plānošana paliek bez maksas",
    body: "Plāno mācības bez maksas. Pārej uz Pro, lai iegūtu augstākus AI limitus un visus mācību rīkus.",
    periodLabel: "Norēķinu periods",
    monthly: "Mēnesī",
    annual: "Gadā",
    save: "Ietaupi {percent}%",
    perMonth: "/mēn.",
    perYear: "/gadā",
    annualNote: "{perMonth} mēnesī, maksājot par gadu",
    monthlyNote: "Maksā katru mēnesi, atcel jebkurā laikā",
    freeNote: "Karte nav vajadzīga",
    free: {
      name: "Bezmaksas",
      description: "Viss, kas vajadzīgs, lai tiktu galā ar skolu.",
      cta: "Sākt bez maksas",
      features: [
        "Uzdevumi, mājasdarbi, kontroldarbi un termiņi",
        "Stundu saraksts un personīgais kalendārs",
        "Automātiska mācību plānošana nākamajai nedēļai",
        "Ekrānuzņēmumu, teksta, PDF un .ics imports",
        "Logrīki un atgādinājumi",
        "AI asistents un AI kartītes ar dienas limitu",
        "Atzīmju uzskaite",
      ],
    },
    pro: {
      name: "Pro",
      description: "Noslogotām nedēļām, eksāmenu laikam un padziļinātai atkārtošanai.",
      cta: "Sākt ar Pro",
      badge: "Visvairāk iespēju",
      features: [
        "Viss, kas ir bezmaksas plānā",
        "Augstāki AI lietošanas limiti",
        "Testi, kopsavilkumi un jautājumi par taviem materiāliem",
        "Atkārtošanas plāni pirms kontroldarbiem",
        "Plānošana un slodzes prognoze ilgākam laikam",
        "Mācīšanās ieskati un atzīmju simulācijas",
      ],
    },
    compareTitle: "Salīdzini plānus",
    compareFeature: "Iespēja",
    included: "Iekļauts",
    notIncluded: "Nav iekļauts",
    rows: [
      { label: "Uzdevumi, kontroldarbi un termiņi", free: "Iekļauts", pro: "Iekļauts" },
      { label: "Stundu saraksts un kalendārs", free: "Iekļauts", pro: "Iekļauts" },
      { label: "Automātiska mācību plānošana", free: "Nākamā nedēļa", pro: "Līdz 4 nedēļām" },
      { label: "Imports (ekrānuzņēmums, teksts, PDF, .ics)", free: "Mēneša limits", pro: "Augstāki limiti" },
      { label: "Kalendāru savienojumi (kad tie kļūst pieejami)", free: "Iekļauts", pro: "Iekļauts" },
      { label: "AI asistents", free: "Dienas limits", pro: "Augstāki limiti" },
      { label: "AI kartītes", free: "Dienas limits", pro: "Augstāki limiti" },
      { label: "Testi un dokumentu rīki", free: "Nav iekļauts", pro: "Iekļauts" },
      { label: "Atzīmju uzskaite", free: "Iekļauts", pro: "Iekļauts" },
      { label: "Mācīšanās ieskati un atzīmju simulācijas", free: "Pamata", pro: "Paplašināti" },
    ],
    footnote: "Cenas eiro. Piemērojamie nodokļi tiek parādīti pirms apmaksas. Lietošanas limiti ir norādīti lietotnē.",
    termsLink: "Abonēšanas noteikumi",
  },

  faq: {
    title: "Biežāk uzdotie jautājumi",
    items: [
      {
        q: "Kas ir Syllo?",
        a: "Syllo ir personīgais skolas asistents. Tas glabā tavus mājasdarbus, kontroldarbus, stundu sarakstu un personīgos plānus vienuviet un saplāno, kad ko darīt, lai tu vienmēr zinātu, kas jādara tālāk.",
      },
      {
        q: "Kā Syllo darbojas?",
        a: "Pievieno mācību darbus, ierakstot tos, uzņemot ekrānuzņēmumu, ielīmējot tekstu vai importējot PDF vai kalendāra failu. Syllo tos sakārto pēc termiņa un apjoma, atrod brīvu laiku ap stundām un aktivitātēm un dod tev dienas plānu, kas atjaunojas, kad kaut kas mainās.",
      },
      {
        q: "Vai Syllo savienojas ar E-klasi?",
        a: "Vēl nē. Syllo šobrīd nav oficiālas integrācijas ar E-klasi, un tas nekad neprasa tavu E-klases paroli. Mājasdarbus vari pievienot ar ekrānuzņēmumu vai ielīmējot tekstu. Tiešu savienojumu piedāvāsim tikai tad, ja tas būs oficiāli atļauts.",
      },
      {
        q: "Vai Syllo var lietot bez skolas sistēmas integrācijas?",
        a: "Jā. Syllo ir veidots tā, lai pilnībā darbotos bez tās. Ar manuālu ievadi un importiem pietiek, lai saplānotu visu nedēļu.",
      },
      {
        q: "Vai Syllo ir bez maksas?",
        a: "Jā. Uzdevumu kārtošana, stundu saraksts, automātiska plānošana, imports un logrīki ir bez maksas. Pro maksā 4,99 € mēnesī vai 39,99 € gadā un piedāvā augstākus AI lietošanas limitus un vairāk mācību rīku.",
      },
      {
        q: "Vai tas darbojas iPhone un Android tālruņos?",
        a: "Syllo tiek veidots kā lietotne gan iPhone, gan Android tālruņiem. Lietotņu veikalos tā vēl nav pieejama; līdz tam vari izmantot tīmekļa lietotni.",
      },
      {
        q: "Vai to var lietot datorā?",
        a: "Jā. Tīmekļa lietotne darbojas jebkurā mūsdienīgā pārlūkā un ir veidota lieliem ekrāniem, ar to pašu kontu un datiem kā telefonā.",
      },
      {
        q: "Kā darbojas automātiskā plānošana?",
        a: "Syllo novērtē, cik ilgi katrs uzdevums aizņems, ņem vērā tavas stundas un personīgos notikumus un ieplāno mācību sesijas brīvajā laikā pirms katra termiņa, sākot ar tuvāko. Ja izlaid sesiju vai pievieno ko jaunu, tas pārplāno pārējo nedēļu. Jebkuru sesiju vari pārcelt vai nofiksēt.",
      },
      {
        q: "Vai mana informācija ir privāta?",
        a: "Mēs vācam tikai to, kas nepieciešams Syllo darbībai, nekad nepārdodam personas datus, šifrējam datus pārsūtīšanas laikā un nodalām katru kontu ar piekļuves kontroli rindu līmenī. Tu izvēlies, ko redz AI, un vari jebkurā laikā dzēst savu kontu. Sīkāk — privātuma politikā.",
      },
      {
        q: "Vai varu atcelt abonementu?",
        a: "Jā, jebkurā laikā. Pro paliek aktīvs līdz apmaksātā perioda beigām, pēc tam konts pāriet uz bezmaksas plānu, un tavi dati saglabājas.",
      },
      {
        q: "Kādas valodas tiek atbalstītas?",
        a: "Latviešu un angļu. Valodu jebkurā laikā vari nomainīt lietotnes iestatījumos.",
      },
    ],
  },

  cta: {
    title: "Mazāk laika skolas plānošanai.",
    subtitle: "Vairāk laika visam citam.",
    getStarted: "Sākt bez maksas",
    openApp: "Atvērt tīmekļa lietotni",
    appStore: "App Store",
    playStore: "Google Play",
    comingSoon: "Drīzumā",
    storesLabel: "Mobilās lietotnes",
  },

  footer: {
    tagline: "Skola, sakārtota.",
    product: "Produkts",
    company: "Uzņēmums",
    support: "Atbalsts",
    legal: "Juridiskā informācija",
    links: {
      product: "Produkta apskats",
      features: "Iespējas",
      pricing: "Cenas",
      about: "Par mums",
      contact: "Kontakti",
      help: "Palīdzības centrs",
      privacy: "Privātuma politika",
      terms: "Lietošanas noteikumi",
      cookies: "Sīkdatņu politika",
      subscription: "Abonēšanas noteikumi",
      deletion: "Konta dzēšana",
    },
    language: "Valoda",
    social: "Seko Syllo",
    rights: "© {year} Syllo. Visas tiesības aizsargātas.",
    demoNote: "Produkta priekšskatījumos šajā vietnē izmantoti izdomāti piemēra dati.",
  },

  languageNames: { en: "English", lv: "Latviešu" },

  pages: {
    notFound: {
      title: "Šāda lapa nepastāv",
      body: "Iespējams, saite ir novecojusi vai kļūdaina. Atgriezies sākumlapā vai apskati palīdzības centru.",
      home: "Uz sākumlapu",
      help: "Atvērt palīdzības centru",
    },

    about: {
      title: "Par Syllo",
      description: "Kāpēc veidojam Syllo un kādi principi ir tā pamatā.",
      lead:
        "Syllo ir personīgais skolas asistents skolēniem aptuveni no 13 līdz 19 gadu vecumam. Tas vispirms veidots skolēniem Latvijā, un nākotnē tas darbosies arī citās valstīs.",
      sections: [
        {
          heading: "Kāpēc ir Syllo",
          body: [
            "Informācija par skolu nāk no visām pusēm: no e-dienasgrāmatas, skolotājiem, klases čatiem, papīra lapiņām, sporta klubiem un ģimenes plāniem. Lai to visu sakārtotu, vajag laiku un enerģiju, ko skolēni labprātāk veltītu mācībām — vai vispār nedomātu par skolu.",
            "Syllo katru dienu atbild uz trim jautājumiem: kas man jādara, kad man to darīt un kā to paveikt.",
          ],
        },
        {
          heading: "Kam mēs ticam",
          body: [
            "Plānošanai jābūt automātiskai, bet vienmēr tavā kontrolē. Katru ieteikumu var pārcelt, nofiksēt vai ignorēt.",
            "Godīgums ir svarīgāks par skaļiem solījumiem. Mēs skaidri pasakām, kuras iespējas un integrācijas ir pieejamas šodien un kuras vēl ir plānotas.",
            "Skolēni ir pelnījuši īstu privātumu. Mēs vācam pēc iespējas mazāk un pārējo izskaidrojam vienkāršā valodā.",
          ],
        },
        {
          heading: "Kur esam šobrīd",
          body: [
            "Syllo tiek aktīvi izstrādāts. Tīmekļa lietotne tiek gatavota pirmajiem lietotājiem, un top lietotnes iPhone un Android tālruņiem. Oficiālas integrācijas ar E-klasi šobrīd nav.",
          ],
        },
      ],
      contactCta: "Sazināties ar mums",
    },

    contact: {
      title: "Kontakti",
      description: "Kā sazināties ar Syllo komandu.",
      lead: "Jautājumi, atsauksmes vai pieprasījums par privātumu? Mēs izlasām katru ziņu.",
      emailLabel: "Raksti mums",
      emailNote: "Parasti atbildam dažu darba dienu laikā.",
      unavailableTitle: "Mūsu saziņas adrese vēl nav publiska",
      unavailableBody:
        "Syllo vēl tiek izstrādāts, un mēs vēl neesam publicējuši saziņas adresi. Pa to laiku palīdzības centrā atradīsi atbildes uz biežākajiem jautājumiem.",
      helpCta: "Uz palīdzības centru",
      privacyTitle: "Privātuma un datu pieprasījumi",
      privacyBody:
        "Lai piekļūtu saviem datiem, tos labotu, eksportētu vai dzēstu, pēc iespējas izmanto lietotnes iestatījumus. Visu pārējo varēs nosūtīt uz iepriekš minēto adresi, kad tā būs publicēta.",
    },

    help: {
      title: "Palīdzības centrs",
      description: "Pamācības par darba sākšanu ar Syllo, mācību darbu importu, plānošanu un kontu.",
      lead: "Īsas pamācības par to, ko jautā visbiežāk.",
      articlesTitle: "Raksti",
      backToHelp: "Visi raksti",
      articles: [
        {
          slug: "getting-started",
          title: "Kā sākt lietot Syllo",
          summary: "Izveido kontu, pievieno stundu sarakstu un saplāno savu pirmo nedēļu.",
          sections: [
            {
              heading: "Izveido kontu",
              body: [
                "Atver tīmekļa lietotni un izvēlies „Sākt”. Reģistrējies ar savu e-pasta adresi. Sākumā izvēlēsies valodu, klasi un priekšmetus, kurus mācies.",
              ],
            },
            {
              heading: "Pievieno stundu sarakstu",
              body: [
                "Ievadi stundas vienreiz vai importē tās no ekrānuzņēmuma vai kalendāra faila. Syllo pēc stundu saraksta zina, kad tu esi aizņemts.",
              ],
            },
            {
              heading: "Pievieno mājasdarbus un kontroldarbus",
              body: [
                "Pievieno uzdevumus manuāli vai importē tos no ekrānuzņēmuma, ielīmēta teksta vai PDF. Katram norādi termiņu; Syllo novērtē, cik ilgi tas aizņems, un tu vari šo novērtējumu mainīt.",
              ],
            },
            {
              heading: "Seko savam plānam",
              body: [
                "Sākuma ekrānā redzamas šodienas prioritātes un ieteiktās mācību sesijas. Atzīmē izdarīto, un plāns atjaunojas.",
              ],
            },
          ],
        },
        {
          slug: "importing-screenshots",
          title: "Mājasdarbu imports no ekrānuzņēmuma",
          summary: "Pārvērt dienasgrāmatas attēlu uzdevumos, kurus pārbaudi pirms saglabāšanas.",
          sections: [
            {
              heading: "Kā tas notiek",
              body: [
                "Uzņem ekrānuzņēmumu lapai ar mājasdarbiem un izvēlies „Imports”, tad „Ekrānuzņēmums”. Syllo nolasa tekstu, atpazīst priekšmetus, uzdevumus un termiņus un parāda ieteikto uzdevumu sarakstu.",
              ],
            },
            {
              heading: "Pārbaudi pirms saglabāšanas",
              body: [
                "Ekrānuzņēmumu nolasīšana nav nevainojama. Katrs ieteiktais uzdevums tiek parādīts pārbaudei, lai tu varētu izlabot priekšmetu, tekstu vai datumu vai to noņemt, pirms kaut kas tiek saglabāts.",
              ],
            },
            {
              heading: "Kas notiek ar attēlu",
              body: [
                "Apstrādes laikā ekrānuzņēmums tiek glabāts privāti un pēc noklusējuma pēc tam dzēsts. Iestatījumos vari izvēlēties importus paturēt pie uzdevumiem.",
                "Vienmēr ir labi izgriezt citu skolēnu vārdus un visu, ko nevēlies apstrādāt.",
              ],
            },
          ],
        },
        {
          slug: "planning",
          title: "Kā darbojas automātiskā plānošana",
          summary: "Kā Syllo izlemj, kad tev mācīties, un kā to mainīt.",
          sections: [
            {
              heading: "Ko Syllo ņem vērā",
              body: [
                "Termiņus, cik ilgi katrs uzdevums varētu aizņemt, tavas stundas, personīgos notikumus un tev ērtāko mācību laiku. Prioritāte tiek aprēķināta pēc skaidriem noteikumiem, nevis minēta ar AI.",
              ],
            },
            {
              heading: "Kā tiek izvietotas sesijas",
              body: [
                "Lielāki uzdevumi tiek sadalīti īsākās sesijās pa vairākām dienām. Sesijas tiek liktas brīvajā laikā pirms termiņa, ar pauzēm ap citām aktivitātēm un dienas limitu, lai vakari nebūtu pārpildīti.",
              ],
            },
            {
              heading: "Kad kaut kas mainās",
              body: [
                "Ja izlaid sesiju, pievieno notikumu vai mainās termiņš, Syllo pārplāno neizdarīto. Ja kaut kas vairs neiekļaujas pirms termiņa, tas tev to pasaka, nevis noklusē.",
                "Sesiju vari pārcelt, nofiksēt vai konkrētam uzdevumam izslēgt automātisko plānošanu.",
              ],
            },
          ],
        },
        {
          slug: "e-klase",
          title: "Vai Syllo savienojas ar E-klasi?",
          summary: "Pašreizējais skolu sistēmu integrāciju statuss.",
          sections: [
            {
              heading: "Pašreizējais statuss",
              body: [
                "Syllo šobrīd nav oficiālas integrācijas ar E-klasi. Syllo nav saistīts ar E-klasi, un E-klase to neatbalsta.",
                "Syllo nekad neprasīs tavu E-klases lietotājvārdu vai paroli, un mēs neievācam datus no skolu sistēmām.",
              ],
            },
            {
              heading: "Ko vari darīt jau tagad",
              body: [
                "Pievieno mājasdarbus ar ekrānuzņēmumu, ielīmējot tekstu vai no PDF. Stundu sarakstu var importēt arī no kalendāra (.ics) faila.",
              ],
            },
            {
              heading: "Nākotnē",
              body: [
                "Tiešu savienojumu pievienosim tikai tad, ja tas būs oficiāli atļauts, un tas vienmēr būs neobligāts un tavā kontrolē.",
              ],
            },
          ],
        },
        {
          slug: "account-deletion",
          title: "Konta dzēšana",
          summary: "Kā dzēst savu Syllo kontu un kas notiek ar taviem datiem.",
          sections: [
            {
              heading: "Dzēšana lietotnē",
              body: [
                "Atver „Iestatījumi”, tad „Konts”, tad „Dzēst kontu”. Tev būs jāapstiprina darbība. Dzēšana noņem tavu profilu, uzdevumus, stundu sarakstu, plānus, importus un AI vēsturi.",
              ],
            },
            {
              heading: "Abonementi",
              body: [
                "Ja abonēji caur App Store vai Google Play, atcel abonementu arī tur; konta dzēšana nevar atcelt veikala norēķinus tavā vietā.",
              ],
            },
            {
              heading: "Sīkāka informācija",
              body: ["Konta dzēšanas lapā paskaidrots, cik ilgā laikā dati tiek dzēsti un ko mums var nākties paturēt saskaņā ar likumu."],
            },
          ],
        },
      ],
    },

    legal: {
      privacy: {
        title: "Privātuma politika",
        description: "Kā Syllo vāc, izmanto un aizsargā personas datus.",
        intro:
          "Šī politika paskaidro, kādus personas datus Syllo apstrādā, kāpēc un kādas izvēles tev ir. Mēs to rakstījām tā, lai to saprastu gan skolēni, gan vecāki.",
        sections: [
          {
            heading: "Kas mēs esam",
            body: [
              "Syllo ir pārzinis personas datiem, kas tiek apstrādāti Syllo lietotnēs un vietnē. Pilna informācija par juridisko personu un reģistrāciju tiks pievienota pirms publiskās palaišanas.",
            ],
          },
          {
            heading: "Kādus datus mēs vācam",
            body: ["Mēs vācam tikai to, kas vajadzīgs Syllo darbībai:"],
            list: [
              "Konta dati: e-pasta adrese, attēlojamais vārds, valoda, klase un vecuma apstiprinājums.",
              "Tevis pievienotie mācību dati: uzdevumi, kontroldarbi, stundu saraksts, atzīmes, piezīmes un mācību sesijas.",
              "Importi: ekrānuzņēmumi, PDF un teksts, ko izvēlies importēt. Ekrānuzņēmumi pēc apstrādes pēc noklusējuma tiek dzēsti.",
              "Kalendāra savienojumi: Google vai Outlook piekļuves pilnvaras, tikai ja tos pievieno.",
              "Maksājuma statuss: vai tev ir Pro abonements. Kartes datus apstrādā mūsu maksājumu pakalpojumu sniedzēji, un tie nenonāk mūsu serveros.",
              "Tehniskie dati: ierīces veids, lietotnes versija, kļūdu ziņojumi un drošības žurnāli.",
            ],
          },
          {
            heading: "Kā mēs tos izmantojam",
            body: [
              "Lai nodrošinātu pakalpojumu (plānošanu, atgādinājumus, sinhronizāciju un tevis pieprasītās AI funkcijas), lai uzturētu kontus drošus, novērstu kļūdas un izpildītu juridiskos pienākumus. Mēs neizmantojam tavus datus reklāmai un tos nepārdodam.",
            ],
          },
          {
            heading: "Tiesiskais pamats",
            body: [
              "Mēs apstrādājam datus, lai izpildītu līgumu ar tevi, uz piekrišanas pamata, kur to lūdzam (piemēram, paziņojumiem un neobligātai AI apstrādei), mūsu leģitīmajās interesēs uzturēt Syllo drošu un uzticamu, kā arī lai ievērotu likumus.",
            ],
          },
          {
            heading: "Skolēni līdz 18 gadu vecumam",
            body: [
              "Syllo ir paredzēts skolēniem no 13 gadu vecuma. Ja tu esi jaunāks par vecumu, no kura savā valstī drīksti pats piekrist tiešsaistes pakalpojumiem, pirms tādu funkciju lietošanas, kas balstās uz piekrišanu, vajadzīga vecāka vai aizbildņa piekrišana. Lietotājiem līdz 18 gadiem maksājumi jāveic ar vecāka vai aizbildņa atļauju.",
            ],
          },
          {
            heading: "AI apstrāde",
            body: [
              "AI funkcijas redz tikai to saturu, kas vajadzīgs tavam pieprasījumam, un tu vari ierobežot, kurus priekšmetus, piezīmes un importus asistents drīkst izmantot. AI rezultāts ir ieteikums; importētās skolotāju instrukcijas tiek saglabātas tieši tā, kā tu tās ievadīji.",
            ],
          },
          {
            heading: "Mūsu apstrādātāji",
            body: ["Mēs izmantojam rūpīgi izvēlētus pakalpojumu sniedzējus, kas apstrādā datus mūsu vārdā saskaņā ar datu apstrādes līgumiem:"],
            list: [
              "Supabase: datubāze, autentifikācija un privāta failu krātuve.",
              "OpenAI: AI funkcijas, piemēram, asistents, importu nolasīšana un mācību rīki.",
              "Stripe: maksājumi tīmeklī.",
              "RevenueCat, Apple un Google: abonementi mobilajās lietotnēs.",
              "Vercel: vietnes un tīmekļa lietotnes mitināšana.",
              "Sentry: kļūdu uzraudzība.",
            ],
          },
          {
            heading: "Datu nosūtīšana ārpus EEZ",
            body: [
              "Daži pakalpojumu sniedzēji var apstrādāt datus ārpus Eiropas Ekonomikas zonas. Šādos gadījumos mēs izmantojam atbilstošus aizsardzības pasākumus, piemēram, Eiropas Komisijas līguma standartklauzulas.",
            ],
          },
          {
            heading: "Cik ilgi glabājam datus",
            body: [
              "Mēs glabājam tavus datus, kamēr tavs konts ir aktīvs. Kad dzēs kontu, mēs dzēšam datus, kā aprakstīts konta dzēšanas lapā, izņemot gadījumus, kad likums prasa saglabāt ierobežotus ierakstus (piemēram, maksājumu ierakstus).",
            ],
          },
          {
            heading: "Tavas tiesības",
            body: [
              "Tu vari piekļūt saviem datiem, tos labot, eksportēt vai dzēst, ierobežot apstrādi vai iebilst pret to un jebkurā laikā atsaukt piekrišanu. Daudzas no šīm iespējām ir pieejamas tieši lietotnes iestatījumos. Tev ir arī tiesības iesniegt sūdzību datu aizsardzības iestādei; Latvijā tā ir Datu valsts inspekcija.",
            ],
          },
          {
            heading: "Drošība",
            body: [
              "Dati pārsūtīšanas laikā ir šifrēti, faili tiek glabāti privātā krātuvē, un piekļuves kontrole rindu līmenī nodrošina, ka katrs konts piekļūst tikai saviem datiem. Neviena sistēma nav pilnīgi droša, taču mēs strādājam, lai tavus datus aizsargātu, un par datu aizsardzības pārkāpumu informēsim tevi un iestādes, kur to prasa likums.",
            ],
          },
          {
            heading: "Izmaiņas un saziņa",
            body: [
              "Mēs atjaunināsim šo politiku, Syllo attīstoties, un par būtiskām izmaiņām paziņosim lietotnē. Jautājumus vari sūtīt, izmantojot kontaktinformāciju mūsu kontaktu lapā.",
            ],
          },
        ],
      },

      terms: {
        title: "Lietošanas noteikumi",
        description: "Syllo lietošanas noteikumi.",
        intro: "Šie noteikumi attiecas uz Syllo lietotņu un vietnes lietošanu. Lūdzu, lasi tos kopā ar privātuma politiku.",
        sections: [
          {
            heading: "Syllo lietošana",
            body: [
              "Syllo ir personīgs plānošanas un mācību rīks skolēniem. Lai izveidotu kontu, tev jābūt vismaz 13 gadus vecam. Ja esi jaunāks par 18 gadiem, lūdzu, pārliecinies, ka vecāks vai aizbildnis piekrīt, ka lieto Syllo.",
            ],
          },
          {
            heading: "Tavs konts",
            body: [
              "Glabā savus pieslēgšanās datus drošībā un paziņo mums, ja domā, ka kāds cits ir piekļuvis tavam kontam. Tu esi atbildīgs par darbībām savā kontā.",
            ],
          },
          {
            heading: "Tavs saturs",
            body: [
              "Tevis pievienotie uzdevumi, piezīmes un faili paliek tavi. Tu atļauj mums tos glabāt un apstrādāt tikai tādēļ, lai sniegtu tev Syllo pakalpojumu. Importē tikai tādus materiālus, kurus drīksti izmantot.",
            ],
          },
          {
            heading: "Pieņemama lietošana",
            body: ["Lūdzu, neizmanto Syllo, lai:"],
            list: [
              "pārkāptu likumu vai savas skolas noteikumus;",
              "bez pamatota iemesla augšupielādētu citu cilvēku personas datus;",
              "mēģinātu piekļūt citiem kontiem vai traucētu pakalpojuma darbību;",
              "ar automatizētiem rīkiem ievāktu datus no Syllo vai to pārslogotu.",
            ],
          },
          {
            heading: "AI funkcijas",
            body: [
              "AI ieteikumi var būt kļūdaini vai nepilnīgi. Svarīgu informāciju, piemēram, termiņus un kontroldarbu tēmas, pārbaudi pie skolotāja vai skolā. Syllo palīdz mācīties; tas nav rīks, lai iesniegtu darbus, kas nav tavi.",
            ],
          },
          {
            heading: "Skolu sistēmas un trešās puses",
            body: [
              "Syllo ir neatkarīgs un nav saistīts ar E-klasi vai citām skolu sistēmām. Uz trešo pušu pakalpojumiem, kurus pievieno, piemēram, kalendāriem, attiecas to pašu noteikumi.",
            ],
          },
          {
            heading: "Abonementi",
            body: ["Uz Pro abonementiem attiecas mūsu abonēšanas noteikumi."],
          },
          {
            heading: "Lietošanas pārtraukšana",
            body: [
              "Tu vari pārtraukt lietot Syllo un dzēst kontu jebkurā laikā. Mēs varam apturēt kontus, kas nopietni vai atkārtoti pārkāpj šos noteikumus, un, kur iespējams, paskaidrosim iemeslu.",
            ],
          },
          {
            heading: "Atbildība",
            body: [
              "Mēs cenšamies, lai Syllo būtu pieejams un precīzs, taču nodrošinām to tādu, kāds tas ir. Ciktāl to atļauj likums, mēs neatbildam par netiešiem zaudējumiem, piemēram, nokavētu termiņu. Nekas šajos noteikumos neierobežo tavas patērētāja tiesības.",
            ],
          },
          {
            heading: "Piemērojamie likumi un izmaiņas",
            body: [
              "Šos noteikumus regulē Latvijas Republikas tiesību akti, neietekmējot tavas mītnes valsts obligātās patērētāju aizsardzības normas. Par būtiskām izmaiņām paziņosim lietotnē.",
            ],
          },
        ],
      },

      cookies: {
        title: "Sīkdatņu politika",
        description: "Kuras sīkdatnes izmanto Syllo vietne un kāpēc.",
        intro: "Šajā lapā paskaidrots, kādas sīkdatnes un līdzīgas tehnoloģijas izmanto Syllo mārketinga vietne.",
        sections: [
          {
            heading: "Ko izmantojam šobrīd",
            body: ["Šī vietne izmanto vienu obligāti nepieciešamu sīkdatni:"],
            list: ["syllo-locale: atceras tevis izvēlēto valodu (latviešu vai angļu). Tiek glabāta līdz 12 mēnešiem."],
          },
          {
            heading: "Ko neizmantojam",
            body: [
              "Šī vietne neizmanto reklāmas sīkdatnes, izsekošanu starp vietnēm vai trešo pušu analītikas sīkdatnes. Ja kādreiz pievienosim neobligātu analītiku, vispirms lūgsim tavu piekrišanu un atjaunināsim šo lapu.",
            ],
          },
          {
            heading: "Syllo lietotne",
            body: [
              "Kad pieslēdzies tīmekļa lietotnei, tā izmanto nepieciešamās sīkdatnes, lai tu droši paliktu pieslēdzies. Tās ir vajadzīgas lietotnes darbībai.",
            ],
          },
          {
            heading: "Sīkdatņu pārvaldība",
            body: [
              "Sīkdatnes vari dzēst vai bloķēt pārlūka iestatījumos. Ja bloķēsi valodas sīkdatni, vietne katrā apmeklējumā izvēlēsies valodu pēc tava pārlūka iestatījumiem.",
            ],
          },
        ],
      },

      subscriptionTerms: {
        title: "Abonēšanas noteikumi",
        description: "Kā darbojas Syllo Pro norēķini, atjaunošana un atcelšana.",
        intro: "Šie noteikumi paskaidro, kā darbojas maksas Syllo Pro abonementi. Bezmaksas plānam maksājums nav vajadzīgs.",
        sections: [
          {
            heading: "Plāni un cenas",
            body: [
              "Syllo Pro maksā 4,99 € mēnesī vai 39,99 € gadā. Cenas norādītas eiro; piemērojamie nodokļi tiek parādīti pirms apmaksas.",
            ],
          },
          {
            heading: "Atjaunošana",
            body: [
              "Abonements automātiski atjaunojas katra perioda beigās, līdz to atcel. Par cenas izmaiņām paziņosim iepriekš, un tu varēsi abonementu atcelt, pirms jaunā cena stājas spēkā.",
            ],
          },
          {
            heading: "Atcelšana",
            body: [
              "Abonementu vari atcelt jebkurā laikā. Pro paliek aktīvs līdz apmaksātā perioda beigām; pēc tam konts pāriet uz bezmaksas plānu, un tavi dati saglabājas.",
              "Ja abonēji tīmeklī, atcel sadaļā „Iestatījumi” → „Abonements”. Ja abonēji caur App Store vai Google Play, atcel to sava veikala konta iestatījumos.",
            ],
          },
          {
            heading: "Atteikuma tiesības",
            body: [
              "Ja esi patērētājs ES, tev var būt tiesības atteikties no pirkuma 14 dienu laikā. Ja lūdz Pro aktivizēt nekavējoties, tu apzinies, ka pēc pakalpojuma sniegšanas sākuma šīs tiesības var tikt ierobežotas. Uz pirkumiem lietotņu veikalos attiecas App Store vai Google Play atmaksas noteikumi.",
            ],
          },
          {
            heading: "Lietošanas limiti",
            body: [
              "Pro piedāvā augstākus AI lietošanas limitus nekā bezmaksas plāns; tas nepiedāvā neierobežotu lietošanu. Pašreizējie limiti ir norādīti lietotnē, un par to izmaiņām paziņosim iepriekš.",
            ],
          },
          {
            heading: "Līdz 18 gadu vecumam",
            body: ["Ja esi jaunāks par 18 gadiem, pirms abonementa iegādes, lūdzu, pajautā vecākam vai aizbildnim."],
          },
        ],
      },

      accountDeletion: {
        title: "Konta dzēšana",
        description: "Kā dzēst savu Syllo kontu un kas notiek ar taviem datiem.",
        intro: "Savu Syllo kontu vari dzēst jebkurā laikā. Šajā lapā paskaidrots, kā to izdarīt un kas notiek pēc tam.",
        sections: [
          {
            heading: "Kā dzēst kontu",
            body: ["Syllo lietotnē vai tīmekļa lietotnē:"],
            list: [
              "Atver „Iestatījumi” un izvēlies „Konts”.",
              "Izvēlies „Dzēst kontu”.",
              "Apstiprini. Drošības nolūkos tev var lūgt pieslēgties vēlreiz.",
            ],
          },
          {
            heading: "Kas tiek dzēsts",
            body: [
              "Tavs profils, uzdevumi, kontroldarbi, stundu saraksts, notikumi, mācību sesijas, atzīmes, piezīmes, importi, kartītes un AI vēsture. Pievienotie kalendāri tiek atvienoti, un to piekļuves pilnvaras tiek dzēstas.",
            ],
          },
          {
            heading: "Kad tas notiek",
            body: [
              "Konts no aktīvajām sistēmām tiek dzēsts nekavējoties. Kopijas šifrētās rezerves kopijās tiek izdzēstas rezerves kopiju rotācijas gaitā 30 dienu laikā.",
            ],
          },
          {
            heading: "Ko mēs varam paturēt",
            body: [
              "Ierobežotus ierakstus, kas jāglabā saskaņā ar likumu, piemēram, maksājumu un rēķinu ierakstus, kā arī drošības žurnālus, kas vajadzīgi ļaunprātīgas izmantošanas novēršanai. Tie netiek izmantoti nekam citam.",
            ],
          },
          {
            heading: "Lietotņu veikalos iegādāti abonementi",
            body: [
              "Konta dzēšana neatceļ App Store vai Google Play norēķinus. Lūdzu, atcel abonementu arī sava veikala iestatījumos.",
            ],
          },
          {
            heading: "Ja nevari pieslēgties",
            body: [
              "Sazinies ar mums, izmantojot kontaktinformāciju kontaktu lapā, no e-pasta adreses, kas piesaistīta tavam kontam, un mēs pārbaudīsim pieprasījumu pirms konta dzēšanas.",
            ],
          },
        ],
      },
    },
  },
};
