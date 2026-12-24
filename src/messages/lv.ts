/**
 * Latviešu teksti mārketinga vietnei.
 * Struktūrai jābūt identiskai `en.ts` (to pārbauda tips `Messages`).
 * Produkta nosaukums vienmēr nāk no `brand` (src/brand.ts).
 * Visi demo dati ir izdomāti: nav īsta skolēna, skolas, skolotāja vai stundu saraksta.
 */
import { brand } from "@/brand";
import type { Messages } from "./en";

export const lv: Messages = {
  meta: {
    siteName: brand.name,
    title: `${brand.name} — ${brand.tagline.lv}`,
    description: `${brand.name} apvieno tavus mājasdarbus, kontroldarbus un personīgo kalendāru vienuviet, un nākamais kontroldarbs un rītdienas mājasdarbi redzami tieši telefona sākuma ekrānā.`,
    ogAlt: `${brand.name} — ${brand.tagline.lv}`,
  },

  nav: {
    primary: "Galvenā navigācija",
    skip: "Pāriet uz saturu",
    home: `${brand.name} sākumlapa`,
    how: "Kā tas strādā",
    widgets: "Logrīki",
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
    premium: "Premium",
    draftNotice: "Melnraksts — gaida juridisku pārskatīšanu",
    draftBody:
      "Šis dokuments ir darba melnraksts. Tas apraksta, kā plānojam, ka pakalpojums darbosies, un to vēl nav pārskatījis jurists. Pirms publiskās palaišanas tas tiks atjaunināts.",
    lastUpdated: "Pēdējās izmaiņas",
    updatedDate: "2026. gada 24. decembris",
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
    nextLabel: "Nākamais kontroldarbs",
    nextTitle: "Matemātika, 4. nodaļa",
    nextMeta: "Ceturtdien, pēc 2 dienām",
    nextAction: "Atkārtot",
    listTitle: "Drīzumā",
    seeAll: "Visi",
    priorities: [
      { id: "math", title: "Matemātikas kontroldarbs", meta: "Ceturtdien", tone: "indigo" },
      { id: "biology", title: "Bioloģijas darba lapa", meta: "Jānodod rīt", tone: "amber" },
      { id: "english", title: "Angļu valodas vārdi", meta: "Jānodod rīt", tone: "sky" },
      { id: "boxing", title: "Boksa treniņš", meta: "Šodien 18:00", tone: "coral" },
    ],
    tabs: { home: "Sākums", calendar: "Kalendārs", ai: "Jautāt asistentam", tasks: "Uzdevumi", insights: "Pārskats" },
  },

  hero: {
    title: "Skola un tavi plāni vienuviet",
    tagline: "Visi kontroldarbi, rītdienas mājasdarbi un tavs kalendārs kopā, un nākamais kontroldarbs tieši sākuma ekrānā.",
    ctaPrimary: "Sākt bez maksas",
    ctaSecondary: "Kā tas strādā",
    note: "Pievieno E-klases mājasdarbus ar ekrānuzņēmumu vai nokopētu tekstu. Automātiskā E-klases sinhronizācija būs drīzumā.",
    phoneLabel: "Mobilā lietotne: Elzas pārskats ar nākamo kontroldarbu un rītdienas mājasdarbiem",
    cards: {
      math: { title: "Matemātikas kontroldarbs", meta: "Ceturtdien" },
      biology: { title: "Bioloģijas mājasdarbs", meta: "Jānodod rīt" },
      english: { title: "Angļu valodas vārdi", meta: "Jānodod rīt" },
      boxing: { title: "Boksa treniņš", meta: "No tava kalendāra" },
    },
    widget: { label: "Nākamais kontroldarbs", subject: "Matemātika", when: "Ceturtdien", days: "pēc 2 dienām" },
  },

  how: {
    title: "Viss vienuviet trīs soļos",
    body: "Pievieno to, ko dod skola, pievieno savu kalendāru, un redzi visu kopā.",
    stepsLabel: "Soļi",
    steps: [
      {
        title: "Pievieno skolas informāciju",
        body: "Uzņem E-klases mājasdarbu ekrānuzņēmumu vai nokopē tekstu. Katru uzdevumu pārbaudi pirms saglabāšanas. Automātiskā E-klases sinhronizācija būs drīzumā.",
      },
      {
        title: "Pievieno savu kalendāru",
        body: "Treniņi, nodarbības un plāni no tava personīgā kalendāra ir blakus mācību darbiem.",
      },
      {
        title: "Redzi visu, arī sākuma ekrānā",
        body: "Viens skats uz visiem kontroldarbiem un termiņiem, un logrīks, kas rāda nākamo kontroldarbu un rītdienas mājasdarbus.",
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
      { subject: "math", title: "4.2.–4.8. uzdevums, 112. lpp.", due: "Trešdiena" },
      { subject: "biology", title: "Darba lapa „Fotosintēze”", due: "Otrdiena" },
      { subject: "english", title: "6. nodaļas vārdu krājums", due: "Trešdiena" },
      { subject: "latvian", title: "Eseja, 400 vārdi", due: "Piektdiena" },
    ],
    calendar: {
      title: "Tavi kalendāri",
      sources: [
        { name: "Kalendāra fails (.ics)", status: "available", statusLabel: "Pieejams" },
        { name: "Google Calendar", status: "configuration", statusLabel: "Jāiestata" },
        { name: "Outlook Calendar", status: "configuration", statusLabel: "Jāiestata" },
        { name: "E-klases sinhronizācija", status: "planned", statusLabel: "Drīzumā" },
      ],
      weekTitle: "Šī nedēļa",
      days: ["Pr", "Ot", "Tr", "Ce", "Pk"],
      items: [
        { day: 0, kind: "homework", title: "Bioloģijas darba lapa" },
        { day: 1, kind: "event", title: "Bokss 18:00" },
        { day: 1, kind: "homework", title: "Matemātika 4.2.–4.8." },
        { day: 2, kind: "event", title: "Klavieres 16:00" },
        { day: 3, kind: "test", title: "Matemātikas k. d." },
        { day: 3, kind: "event", title: "Bokss 18:00" },
        { day: 4, kind: "homework", title: "Latviešu eseja" },
      ],
      legend: { homework: "Mājasdarbs", test: "Kontroldarbs", event: "Tavs kalendārs" },
    },
    together: {
      listTitle: "Rīt",
      items: [
        { title: "Bioloģijas darba lapa", meta: "Mājasdarbs" },
        { title: "Angļu valodas vārdi", meta: "Mājasdarbs" },
        { title: "Boksa treniņš", meta: "18:00" },
      ],
      widgetCaption: "Tavā sākuma ekrānā",
    },
    privacyNote: "Ekrānuzņēmumi pēc nolasīšanas tiek dzēsti, ja vien neizvēlies tos paturēt.",
  },

  widgets: {
    title: "Nākamais kontroldarbs tavā sākuma ekrānā",
    body: "Redzi nākamo kontroldarbu un rītdienas mājasdarbus, neatverot lietotni. Izvēlies piemērotu izmēru, gaišu vai tumšu.",
    premiumNote: "Sākuma ekrāna logrīki ir daļa no Premium.",
    widgetLabel: "Logrīks",
    sizeLabel: "Izmērs",
    appearanceLabel: "Izskats",
    sizes: { small: "Mazs", medium: "Vidējs", large: "Liels" },
    appearances: { light: "Gaišs", dark: "Tumšs" },
    names: { tests: "Nākamais kontroldarbs", homework: "Mājasdarbi rītdienai", today: "Šodien" },
    tests: {
      items: [
        { subject: "math", title: "Matemātika", when: "Ceturtdien", days: "2 dienas" },
        { subject: "chemistry", title: "Ķīmija", when: "Nākamajā pirmdienā", days: "6 dienas" },
        { subject: "history", title: "Vēsture", when: "17. martā", days: "14 dienas" },
      ],
    },
    homework: {
      date: "Trešdienai",
      items: [
        { subject: "biology", title: "Bioloģijas darba lapa" },
        { subject: "english", title: "Angļu valodas vārdi" },
        { subject: "math", title: "Matemātika 4.2.–4.8." },
        { subject: "literature", title: "Izlasīt 45.–60. lpp." },
      ],
      more: "+{count} vēl",
    },
    today: {
      date: "Ot, 3. marts",
      items: [
        { title: "Bioloģijas darba lapa", meta: "Mājasdarbs" },
        { title: "Boksa treniņš", meta: "18:00" },
        { title: "Angļu valodas vārdi", meta: "Mājasdarbs" },
        { title: "Piezvanīt vecmāmiņai", meta: "20:00" },
      ],
      more: "+{count} vēl",
    },
    appIcons: ["Foto", "Mūzika", "Kartes", "Piezīmes", "Kamera", "Pulkstenis", "Laikapstākļi", "Faili"],
  },

  pricing: {
    title: "Sāc bez maksas. Premium, kad gribi vairāk.",
    body: "Mājasdarbi, kontroldarbi un kalendārs kopā — bez maksas. Premium pievieno sākuma ekrāna logrīkus, daudz vairāk AI palīdzības un plānošanu uz ilgāku laiku.",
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
      description: "Mācību darbi un kalendārs vienuviet.",
      cta: "Sākt bez maksas",
      features: [
        "Mājasdarbi, kontroldarbi un kalendārs vienuviet",
        "Manuāla ievade un imports",
        "3 AI importi mēnesī",
        "Atgādinājumi pirms kontroldarbiem",
        "AI asistents, 5 ziņas dienā",
        "Plānošana nedēļu uz priekšu",
      ],
    },
    premium: {
      name: "Premium",
      description: "Logrīki sākuma ekrānā un daudz vairāk palīdzības.",
      cta: "Iegūt Premium",
      badge: "Ar logrīkiem",
      features: [
        "Viss, kas ir bezmaksas plānā",
        "Visi sākuma ekrāna logrīki",
        "AI asistents, 150 ziņas dienā",
        "100 AI importi mēnesī",
        "Palīdzība mācībās: kartītes, izmēģinājuma testi, atkārtošanas plāni",
        "Plānošana līdz 4 nedēļām uz priekšu",
      ],
    },
    compareTitle: "Salīdzini plānus",
    compareFeature: "Iespēja",
    included: "Iekļauts",
    notIncluded: "Nav iekļauts",
    rows: [
      { label: "Mājasdarbi, kontroldarbi un kalendārs vienuviet", free: "Iekļauts", premium: "Iekļauts" },
      { label: "Manuāla ievade un imports (ekrānuzņēmums, teksts, PDF, .ics)", free: "Iekļauts", premium: "Iekļauts" },
      { label: "Atgādinājumi pirms kontroldarbiem", free: "Iekļauts", premium: "Iekļauts" },
      { label: "AI importi", free: "3 mēnesī", premium: "100 mēnesī" },
      { label: "AI asistents", free: "5 ziņas dienā", premium: "150 ziņas dienā" },
      { label: "Plānošana uz priekšu", free: "1 nedēļa", premium: "Līdz 4 nedēļām" },
      { label: "Sākuma ekrāna logrīki", free: "Nav iekļauts", premium: "Iekļauts" },
      { label: "Kartītes, izmēģinājuma testi, atkārtošanas plāni", free: "Nav iekļauts", premium: "Iekļauts" },
    ],
    footnote: "Cenas eiro. Piemērojamie nodokļi tiek parādīti pirms apmaksas. Limiti ir norādīti lietotnē un var mainīties, par to iepriekš paziņojot.",
    termsLink: "Abonēšanas noteikumi",
  },

  faq: {
    title: "Biežāk uzdotie jautājumi",
    items: [
      {
        q: `Kas ir ${brand.name}?`,
        a: `${brand.name} ir skolas lietotne skolēniem. Tā glabā tavus mājasdarbus, kontroldarbus un personīgo kalendāru vienuviet, lai tu vienmēr redzētu, kas gaidāms, un nākamo kontroldarbu un rītdienas mājasdarbus parāda tieši telefona sākuma ekrānā.`,
      },
      {
        q: `Vai ${brand.name} savienojas ar E-klasi?`,
        a: `Automātiski vēl nē. Šobrīd E-klases sinhronizācijas nav, un nav arī vienošanās ar E-klasi. Pievieno E-klases mājasdarbus ar ekrānuzņēmumu vai nokopētu tekstu un pārbaudi tos pirms saglabāšanas. Automātiskā E-klases sinhronizācija būs drīzumā. ${brand.name} nekad neprasa tavu E-klases paroli.`,
      },
      {
        q: "Vai tas ir bez maksas? Ko dod Premium?",
        a: "Jā, bezmaksas plānā mājasdarbi, kontroldarbi un kalendārs ir kopā, ar atgādinājumiem, 3 AI importiem mēnesī un 5 asistenta ziņām dienā. Premium maksā 4,99 € mēnesī vai 39,99 € gadā un pievieno sākuma ekrāna logrīkus, 150 asistenta ziņas dienā, 100 AI importus mēnesī, palīdzību mācībās un plānošanu līdz 4 nedēļām uz priekšu.",
      },
      {
        q: "Vai tas darbojas iPhone un Android tālruņos?",
        a: "Ir Android lietotne, un iPhone versija būs drīzumā. Ar to pašu kontu vari izmantot arī tīmekļa lietotni jebkurā mūsdienīgā pārlūkā.",
      },
      {
        q: "Vai mana informācija ir privāta?",
        a: "Mēs vācam tikai to, kas lietotnei vajadzīgs, nekad nepārdodam personas datus, šifrējam datus pārsūtīšanas laikā un nodalām katru kontu. Ekrānuzņēmumi pēc nolasīšanas pēc noklusējuma tiek dzēsti, un kontu vari dzēst jebkurā laikā. Sīkāk — privātuma politikā.",
      },
      {
        q: "Kādas valodas tiek atbalstītas?",
        a: "Latviešu un angļu. Valodu vari mainīt iestatījumos jebkurā laikā.",
      },
      {
        q: "Vai varu atcelt Premium?",
        a: "Jā, jebkurā laikā. Premium paliek aktīvs līdz apmaksātā perioda beigām, pēc tam konts pāriet uz bezmaksas plānu, un tavi dati saglabājas.",
      },
    ],
  },

  cta: {
    title: "Visi kontroldarbi un plāni vienuviet.",
    subtitle: "Sāc bez maksas minūtes laikā.",
    getStarted: "Sākt bez maksas",
    openApp: "Atvērt tīmekļa lietotni",
    appStore: "App Store",
    playStore: "Google Play",
    comingSoon: "Drīzumā",
    linkSoon: "Saite drīzumā",
    storesLabel: "Mobilās lietotnes",
  },

  footer: {
    tagline: brand.tagline.lv,
    product: "Produkts",
    company: "Uzņēmums",
    support: "Atbalsts",
    legal: "Juridiskā informācija",
    links: {
      product: "Produkta apskats",
      widgets: "Logrīki",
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
    social: `Seko ${brand.name}`,
    rights: `© {year} ${brand.name}. Visas tiesības aizsargātas.`,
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
      title: `Par ${brand.name}`,
      description: `Kāpēc veidojam ${brand.name} un kādi principi ir tā pamatā.`,
      lead:
        `${brand.name} ir personīgais skolas asistents skolēniem aptuveni no 13 līdz 19 gadu vecumam. Tas vispirms veidots skolēniem Latvijā, un nākotnē tas darbosies arī citās valstīs.`,
      sections: [
        {
          heading: `Kāpēc ir ${brand.name}`,
          body: [
            "Informācija par skolu nāk no visām pusēm: no e-dienasgrāmatas, skolotājiem, klases čatiem, papīra lapiņām, sporta klubiem un ģimenes plāniem. Lai to visu sakārtotu, vajag laiku un enerģiju, ko skolēni labprātāk veltītu mācībām — vai vispār nedomātu par skolu.",
            `${brand.name} katru dienu atbild uz trim jautājumiem: kas man jādara, kad man to darīt un kā to paveikt.`,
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
            `${brand.name} tiek aktīvi izstrādāts. Ir Android lietotne un tīmekļa lietotne, un iPhone versija būs drīzumā. Automātiskā E-klases sinhronizācija būs drīzumā, taču šobrīd tās vēl nav.`,
          ],
        },
      ],
      contactCta: "Sazināties ar mums",
    },

    contact: {
      title: "Kontakti",
      description: `Kā sazināties ar ${brand.name} komandu.`,
      lead: "Jautājumi, atsauksmes vai pieprasījums par privātumu? Mēs izlasām katru ziņu.",
      emailLabel: "Raksti mums",
      emailNote: "Parasti atbildam dažu darba dienu laikā.",
      unavailableTitle: "Mūsu saziņas adrese vēl nav publiska",
      unavailableBody:
        `${brand.name} vēl tiek izstrādāts, un mēs vēl neesam publicējuši saziņas adresi. Pa to laiku palīdzības centrā atradīsi atbildes uz biežākajiem jautājumiem.`,
      helpCta: "Uz palīdzības centru",
      privacyTitle: "Privātuma un datu pieprasījumi",
      privacyBody:
        "Lai piekļūtu saviem datiem, tos labotu, eksportētu vai dzēstu, pēc iespējas izmanto lietotnes iestatījumus. Visu pārējo varēs nosūtīt uz iepriekš minēto adresi, kad tā būs publicēta.",
    },

    help: {
      title: "Palīdzības centrs",
      description: `Pamācības par darba sākšanu ar ${brand.name}, mācību darbu importu, plānošanu un kontu.`,
      lead: "Īsas pamācības par to, ko jautā visbiežāk.",
      articlesTitle: "Raksti",
      backToHelp: "Visi raksti",
      articles: [
        {
          slug: "getting-started",
          title: `Kā sākt lietot ${brand.name}`,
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
                `Ievadi stundas vienreiz vai importē tās no ekrānuzņēmuma vai kalendāra faila. ${brand.name} pēc stundu saraksta zina, kad tu esi aizņemts.`,
              ],
            },
            {
              heading: "Pievieno mājasdarbus un kontroldarbus",
              body: [
                `Pievieno uzdevumus manuāli vai importē tos no ekrānuzņēmuma, ielīmēta teksta vai PDF. Katram norādi termiņu; ${brand.name} novērtē, cik ilgi tas aizņems, un tu vari šo novērtējumu mainīt.`,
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
                `Uzņem ekrānuzņēmumu lapai ar mājasdarbiem un izvēlies „Imports”, tad „Ekrānuzņēmums”. ${brand.name} nolasa tekstu, atpazīst priekšmetus, uzdevumus un termiņus un parāda ieteikto uzdevumu sarakstu.`,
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
          summary: `Kā ${brand.name} izlemj, kad tev mācīties, un kā to mainīt.`,
          sections: [
            {
              heading: `Ko ${brand.name} ņem vērā`,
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
                `Ja izlaid sesiju, pievieno notikumu vai mainās termiņš, ${brand.name} pārplāno neizdarīto. Ja kaut kas vairs neiekļaujas pirms termiņa, tas tev to pasaka, nevis noklusē.`,
                "Sesiju vari pārcelt, nofiksēt vai konkrētam uzdevumam izslēgt automātisko plānošanu.",
              ],
            },
          ],
        },
        {
          slug: "e-klase",
          title: `Vai ${brand.name} savienojas ar E-klasi?`,
          summary: "Pašreizējais skolu sistēmu integrāciju statuss.",
          sections: [
            {
              heading: "Pašreizējais statuss",
              body: [
                `${brand.name} šobrīd nav oficiālas integrācijas ar E-klasi. ${brand.name} nav saistīts ar E-klasi, un E-klase to neatbalsta.`,
                `${brand.name} nekad neprasīs tavu E-klases lietotājvārdu vai paroli, un mēs neievācam datus no skolu sistēmām.`,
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
                "Automātiskā E-klases sinhronizācija būs drīzumā. Tā tiks ieslēgta tikai tad, kad tas būs oficiāli atļauts, un vienmēr būs neobligāta un tavā kontrolē.",
              ],
            },
          ],
        },
        {
          slug: "account-deletion",
          title: "Konta dzēšana",
          summary: `Kā dzēst savu ${brand.name} kontu un kas notiek ar taviem datiem.`,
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
        description: `Kā ${brand.name} vāc, izmanto un aizsargā personas datus.`,
        intro:
          `Šī politika paskaidro, kādus personas datus ${brand.name} apstrādā, kāpēc un kādas izvēles tev ir. Mēs to rakstījām tā, lai to saprastu gan skolēni, gan vecāki.`,
        sections: [
          {
            heading: "Kas mēs esam",
            body: [
              `${brand.name} ir pārzinis personas datiem, kas tiek apstrādāti ${brand.name} lietotnēs un vietnē. Pilna informācija par juridisko personu un reģistrāciju tiks pievienota pirms publiskās palaišanas.`,
            ],
          },
          {
            heading: "Kādus datus mēs vācam",
            body: [`Mēs vācam tikai to, kas vajadzīgs ${brand.name} darbībai:`],
            list: [
              "Konta dati: e-pasta adrese, attēlojamais vārds, valoda, klase un vecuma apstiprinājums.",
              "Tevis pievienotie mācību dati: uzdevumi, kontroldarbi, stundu saraksts, atzīmes, piezīmes un mācību sesijas.",
              "Importi: ekrānuzņēmumi, PDF un teksts, ko izvēlies importēt. Ekrānuzņēmumi pēc apstrādes pēc noklusējuma tiek dzēsti.",
              "Kalendāra savienojumi: Google vai Outlook piekļuves pilnvaras, tikai ja tos pievieno.",
              "Maksājuma statuss: vai tev ir Premium abonements. Kartes datus apstrādā mūsu maksājumu pakalpojumu sniedzēji, un tie nenonāk mūsu serveros.",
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
              `Mēs apstrādājam datus, lai izpildītu līgumu ar tevi, uz piekrišanas pamata, kur to lūdzam (piemēram, paziņojumiem un neobligātai AI apstrādei), mūsu leģitīmajās interesēs uzturēt ${brand.name} drošu un uzticamu, kā arī lai ievērotu likumus.`,
            ],
          },
          {
            heading: "Skolēni līdz 18 gadu vecumam",
            body: [
              `${brand.name} ir paredzēts skolēniem no 13 gadu vecuma. Ja tu esi jaunāks par vecumu, no kura savā valstī drīksti pats piekrist tiešsaistes pakalpojumiem, pirms tādu funkciju lietošanas, kas balstās uz piekrišanu, vajadzīga vecāka vai aizbildņa piekrišana. Lietotājiem līdz 18 gadiem maksājumi jāveic ar vecāka vai aizbildņa atļauju.`,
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
              `Mēs atjaunināsim šo politiku, ${brand.name} attīstoties, un par būtiskām izmaiņām paziņosim lietotnē. Jautājumus vari sūtīt, izmantojot kontaktinformāciju mūsu kontaktu lapā.`,
            ],
          },
        ],
      },

      terms: {
        title: "Lietošanas noteikumi",
        description: `${brand.name} lietošanas noteikumi.`,
        intro: `Šie noteikumi attiecas uz ${brand.name} lietotņu un vietnes lietošanu. Lūdzu, lasi tos kopā ar privātuma politiku.`,
        sections: [
          {
            heading: `${brand.name} lietošana`,
            body: [
              `${brand.name} ir personīgs plānošanas un mācību rīks skolēniem. Lai izveidotu kontu, tev jābūt vismaz 13 gadus vecam. Ja esi jaunāks par 18 gadiem, lūdzu, pārliecinies, ka vecāks vai aizbildnis piekrīt, ka lieto ${brand.name}.`,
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
              `Tevis pievienotie uzdevumi, piezīmes un faili paliek tavi. Tu atļauj mums tos glabāt un apstrādāt tikai tādēļ, lai sniegtu tev ${brand.name} pakalpojumu. Importē tikai tādus materiālus, kurus drīksti izmantot.`,
            ],
          },
          {
            heading: "Pieņemama lietošana",
            body: [`Lūdzu, neizmanto ${brand.name}, lai:`],
            list: [
              "pārkāptu likumu vai savas skolas noteikumus;",
              "bez pamatota iemesla augšupielādētu citu cilvēku personas datus;",
              "mēģinātu piekļūt citiem kontiem vai traucētu pakalpojuma darbību;",
              `ar automatizētiem rīkiem ievāktu datus no ${brand.name} vai to pārslogotu.`,
            ],
          },
          {
            heading: "AI funkcijas",
            body: [
              `AI ieteikumi var būt kļūdaini vai nepilnīgi. Svarīgu informāciju, piemēram, termiņus un kontroldarbu tēmas, pārbaudi pie skolotāja vai skolā. ${brand.name} palīdz mācīties; tas nav rīks, lai iesniegtu darbus, kas nav tavi.`,
            ],
          },
          {
            heading: "Skolu sistēmas un trešās puses",
            body: [
              `${brand.name} ir neatkarīgs un nav saistīts ar E-klasi vai citām skolu sistēmām. Uz trešo pušu pakalpojumiem, kurus pievieno, piemēram, kalendāriem, attiecas to pašu noteikumi.`,
            ],
          },
          {
            heading: "Abonementi",
            body: ["Uz Premium abonementiem attiecas mūsu abonēšanas noteikumi."],
          },
          {
            heading: "Lietošanas pārtraukšana",
            body: [
              `Tu vari pārtraukt lietot ${brand.name} un dzēst kontu jebkurā laikā. Mēs varam apturēt kontus, kas nopietni vai atkārtoti pārkāpj šos noteikumus, un, kur iespējams, paskaidrosim iemeslu.`,
            ],
          },
          {
            heading: "Atbildība",
            body: [
              `Mēs cenšamies, lai ${brand.name} būtu pieejams un precīzs, taču nodrošinām to tādu, kāds tas ir. Ciktāl to atļauj likums, mēs neatbildam par netiešiem zaudējumiem, piemēram, nokavētu termiņu. Nekas šajos noteikumos neierobežo tavas patērētāja tiesības.`,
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
        description: `Kuras sīkdatnes izmanto ${brand.name} vietne un kāpēc.`,
        intro: `Šajā lapā paskaidrots, kādas sīkdatnes un līdzīgas tehnoloģijas izmanto ${brand.name} mārketinga vietne.`,
        sections: [
          {
            heading: "Ko izmantojam šobrīd",
            body: ["Šī vietne izmanto vienu obligāti nepieciešamu sīkdatni:"],
            list: [`${brand.slug}-locale: atceras tevis izvēlēto valodu (latviešu vai angļu). Tiek glabāta līdz 12 mēnešiem.`],
          },
          {
            heading: "Ko neizmantojam",
            body: [
              "Šī vietne neizmanto reklāmas sīkdatnes, izsekošanu starp vietnēm vai trešo pušu analītikas sīkdatnes. Ja kādreiz pievienosim neobligātu analītiku, vispirms lūgsim tavu piekrišanu un atjaunināsim šo lapu.",
            ],
          },
          {
            heading: `${brand.name} lietotne`,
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
        description: `Kā darbojas ${brand.name} Premium norēķini, atjaunošana un atcelšana.`,
        intro: `Šie noteikumi paskaidro, kā darbojas maksas ${brand.name} Premium abonementi. Bezmaksas plānam maksājums nav vajadzīgs.`,
        sections: [
          {
            heading: "Plāni un cenas",
            body: [
              `${brand.name} Premium maksā 4,99 € mēnesī vai 39,99 € gadā. Cenas norādītas eiro; piemērojamie nodokļi tiek parādīti pirms apmaksas.`,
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
              "Abonementu vari atcelt jebkurā laikā. Premium paliek aktīvs līdz apmaksātā perioda beigām; pēc tam konts pāriet uz bezmaksas plānu, un tavi dati saglabājas.",
              "Ja abonēji tīmeklī, atcel sadaļā „Iestatījumi” → „Abonements”. Ja abonēji caur App Store vai Google Play, atcel to sava veikala konta iestatījumos.",
            ],
          },
          {
            heading: "Atteikuma tiesības",
            body: [
              "Ja esi patērētājs ES, tev var būt tiesības atteikties no pirkuma 14 dienu laikā. Ja lūdz Premium aktivizēt nekavējoties, tu apzinies, ka pēc pakalpojuma sniegšanas sākuma šīs tiesības var tikt ierobežotas. Uz pirkumiem lietotņu veikalos attiecas App Store vai Google Play atmaksas noteikumi.",
            ],
          },
          {
            heading: "Lietošanas limiti",
            body: [
              "Premium piedāvā augstākus AI lietošanas limitus nekā bezmaksas plāns; tas nepiedāvā neierobežotu lietošanu. Pašreizējie limiti ir norādīti lietotnē, un par to izmaiņām paziņosim iepriekš.",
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
        description: `Kā dzēst savu ${brand.name} kontu un kas notiek ar taviem datiem.`,
        intro: `Savu ${brand.name} kontu vari dzēst jebkurā laikā. Šajā lapā paskaidrots, kā to izdarīt un kas notiek pēc tam.`,
        sections: [
          {
            heading: "Kā dzēst kontu",
            body: [`${brand.name} lietotnē vai tīmekļa lietotnē:`],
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
