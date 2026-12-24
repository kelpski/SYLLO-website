/**
 * English copy for the marketing website.
 * `lv.ts` must implement exactly the same shape (enforced by the `Messages` type).
 * The product name always comes from `brand` (src/brand.ts) so a rename is one line.
 * All demo content is fictional: no real student, school, teacher or timetable.
 */
import { brand } from "@/brand";

export const en = {
  meta: {
    siteName: `${brand.name}`,
    title: `${brand.name} — ${brand.tagline.en}`,
    description: `${brand.name} puts your homework, tests and personal calendar in one place, with your next test and tomorrow's homework on your phone's home screen.`,
    ogAlt: `${brand.name} — ${brand.tagline.en}`,
  },

  nav: {
    primary: "Main navigation",
    skip: "Skip to content",
    home: `${brand.name} home`,
    how: "How it works",
    widgets: "Widgets",
    pricing: "Pricing",
    faq: "FAQ",
    signIn: "Sign in",
    getStarted: "Get started",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },

  common: {
    interactiveDemo: "Interactive demo",
    fictional: "Fictional example data",
    premium: "Premium",
    draftNotice: "Draft — pending legal review",
    draftBody:
      "This document is a working draft. It describes how we intend the service to work and has not yet been reviewed by a lawyer. It will be updated before public launch.",
    lastUpdated: "Last updated",
    updatedDate: "24 December 2026",
    onThisPage: "On this page",
    backHome: "Back to home",
    readMore: "Read article",
    minutes: "min",
    reset: "Reset",
  },

  subjects: {
    math: "Mathematics",
    latvian: "Latvian",
    english: "English",
    biology: "Biology",
    physics: "Physics",
    chemistry: "Chemistry",
    literature: "Literature",
    economics: "Economics",
    history: "History",
    computing: "Computing",
  },

  /** The mobile dashboard shown inside the hero phone. */
  phone: {
    time: "14:05",
    greeting: "Good afternoon, Elza.",
    date: "Tuesday, 3 March",
    progressTitle: "Today",
    progressValue: "3 of 5 done",
    nextLabel: "Next test",
    nextTitle: "Mathematics, chapter 4",
    nextMeta: "Thursday, in 2 days",
    nextAction: "Revise",
    listTitle: "Coming up",
    seeAll: "See all",
    priorities: [
      { id: "math", title: "Mathematics test", meta: "Thursday", tone: "indigo" },
      { id: "biology", title: "Biology worksheet", meta: "Due tomorrow", tone: "amber" },
      { id: "english", title: "English vocabulary", meta: "Due tomorrow", tone: "sky" },
      { id: "boxing", title: "Boxing training", meta: "Today 18:00", tone: "coral" },
    ],
    tabs: { home: "Home", calendar: "Calendar", ai: "Ask the assistant", tasks: "Tasks", insights: "Insights" },
  },

  hero: {
    title: "School and your plans, in one place",
    tagline: "Every test, tomorrow's homework and your own calendar together, with your next test right on your home screen.",
    ctaPrimary: "Get started free",
    ctaSecondary: "See how it works",
    note: "Bring in your E-klase homework with a screenshot or copied text. Automatic E-klase sync is coming.",
    phoneLabel: "Mobile app: Elza's dashboard with her next test and tomorrow's homework",
    cards: {
      math: { title: "Mathematics test", meta: "Thursday" },
      biology: { title: "Biology homework", meta: "Due tomorrow" },
      english: { title: "English vocabulary", meta: "Due tomorrow" },
      boxing: { title: "Boxing training", meta: "From your calendar" },
    },
    widget: { label: "Next test", subject: "Mathematics", when: "Thursday", days: "in 2 days" },
  },

  how: {
    title: "Everything in one place, in three steps",
    body: "Bring in what school gives you, add your own calendar, and see it all together.",
    stepsLabel: "Steps",
    steps: [
      {
        title: "Bring in your school info",
        body: "Take a screenshot of your E-klase homework or copy the text. You check each task before it's saved. Automatic E-klase sync is coming.",
      },
      {
        title: "Add your calendar",
        body: "Training, lessons and plans from your personal calendar sit next to your schoolwork.",
      },
      {
        title: "See it all, right on your home screen",
        body: "One view of every test and deadline, and a widget that shows your next test and tomorrow's homework.",
      },
    ],
    diary: {
      label: "Fictional school diary screenshot",
      school: "Demo School No. 0",
      week: "Week 10",
      columns: { subject: "Subject", homework: "Homework", due: "Due" },
      rows: [
        { subject: "Matemātika", homework: "4.2.–4.8. uzd., 112. lpp.", due: "Tr" },
        { subject: "Bioloģija", homework: "Darba lapa „Fotosintēze”", due: "Ot" },
        { subject: "Angļu valoda", homework: "Unit 6 vocabulary", due: "Tr" },
        { subject: "Latviešu valoda", homework: "Eseja, 400 vārdi", due: "Pk" },
      ],
    },
    importAction: "Read screenshot",
    importing: "Reading screenshot…",
    importAgain: "Start over",
    importDone: "4 tasks found. Check them, then save.",
    extracted: [
      { subject: "math", title: "Exercises 4.2–4.8, page 112", due: "Wednesday" },
      { subject: "biology", title: "Worksheet: Photosynthesis", due: "Tuesday" },
      { subject: "english", title: "Unit 6 vocabulary", due: "Wednesday" },
      { subject: "latvian", title: "Essay, 400 words", due: "Friday" },
    ],
    calendar: {
      title: "Your calendars",
      sources: [
        { name: "Calendar file (.ics)", status: "available", statusLabel: "Available" },
        { name: "Google Calendar", status: "configuration", statusLabel: "Requires setup" },
        { name: "Outlook Calendar", status: "configuration", statusLabel: "Requires setup" },
        { name: "E-klase sync", status: "planned", statusLabel: "Coming" },
      ],
      weekTitle: "This week",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      items: [
        { day: 0, kind: "homework", title: "Biology worksheet" },
        { day: 1, kind: "event", title: "Boxing 18:00" },
        { day: 1, kind: "homework", title: "Maths 4.2–4.8" },
        { day: 2, kind: "event", title: "Piano 16:00" },
        { day: 3, kind: "test", title: "Maths test" },
        { day: 3, kind: "event", title: "Boxing 18:00" },
        { day: 4, kind: "homework", title: "Latvian essay" },
      ],
      legend: { homework: "Homework", test: "Test", event: "Your calendar" },
    },
    together: {
      listTitle: "Tomorrow",
      items: [
        { title: "Biology worksheet", meta: "Homework" },
        { title: "English vocabulary", meta: "Homework" },
        { title: "Boxing training", meta: "18:00" },
      ],
      widgetCaption: "On your home screen",
    },
    privacyNote: "Screenshots are deleted after they are read, unless you choose to keep them.",
  },

  widgets: {
    title: "Your next test, on your home screen",
    body: "See your next test and tomorrow's homework without opening the app. Pick the size that fits, in light or dark.",
    premiumNote: "Home-screen widgets are part of Premium.",
    widgetLabel: "Widget",
    sizeLabel: "Size",
    appearanceLabel: "Appearance",
    sizes: { small: "Small", medium: "Medium", large: "Large" },
    appearances: { light: "Light", dark: "Dark" },
    names: { tests: "Next test", homework: "Homework for tomorrow", today: "Today" },
    tests: {
      items: [
        { subject: "math", title: "Mathematics", when: "Thursday", days: "2 days" },
        { subject: "chemistry", title: "Chemistry", when: "Next Monday", days: "6 days" },
        { subject: "history", title: "History", when: "17 March", days: "14 days" },
      ],
    },
    homework: {
      date: "For Wednesday",
      items: [
        { subject: "biology", title: "Biology worksheet" },
        { subject: "english", title: "English vocabulary" },
        { subject: "math", title: "Maths 4.2–4.8" },
        { subject: "literature", title: "Read pages 45–60" },
      ],
      more: "+{count} more",
    },
    today: {
      date: "Tue 3 March",
      items: [
        { title: "Biology worksheet", meta: "Homework" },
        { title: "Boxing training", meta: "18:00" },
        { title: "English vocabulary", meta: "Homework" },
        { title: "Call grandma", meta: "20:00" },
      ],
      more: "+{count} more",
    },
    appIcons: ["Photos", "Music", "Maps", "Notes", "Camera", "Clock", "Weather", "Files"],
  },

  pricing: {
    title: "Free to start. Premium when you want more.",
    body: "Keep homework, tests and your calendar together for free. Premium adds home-screen widgets, much more AI help and planning further ahead.",
    periodLabel: "Billing period",
    monthly: "Monthly",
    annual: "Annual",
    save: "Save {percent}%",
    perMonth: "/month",
    perYear: "/year",
    annualNote: "{perMonth} a month, billed yearly",
    monthlyNote: "Billed monthly, cancel any time",
    freeNote: "No card needed",
    free: {
      name: "Free",
      description: "Your schoolwork and calendar in one place.",
      cta: "Get started free",
      features: [
        "Homework, tests and calendar in one place",
        "Manual entry and imports",
        "3 AI imports a month",
        "Reminders before tests",
        "AI assistant, 5 messages a day",
        "Planning one week ahead",
      ],
    },
    premium: {
      name: "Premium",
      description: "Widgets on your home screen and much more help.",
      cta: "Get Premium",
      badge: "Widgets included",
      features: [
        "Everything in Free",
        "All home-screen widgets",
        "AI assistant, 150 messages a day",
        "100 AI imports a month",
        "Study help: flashcards, practice tests, revision plans",
        "Planning up to 4 weeks ahead",
      ],
    },
    compareTitle: "Compare plans",
    compareFeature: "Feature",
    included: "Included",
    notIncluded: "Not included",
    rows: [
      { label: "Homework, tests and calendar in one place", free: "Included", premium: "Included" },
      { label: "Manual entry and imports (screenshot, text, PDF, .ics)", free: "Included", premium: "Included" },
      { label: "Reminders before tests", free: "Included", premium: "Included" },
      { label: "AI imports", free: "3 a month", premium: "100 a month" },
      { label: "AI assistant", free: "5 messages a day", premium: "150 messages a day" },
      { label: "Planning ahead", free: "1 week", premium: "Up to 4 weeks" },
      { label: "Home-screen widgets", free: "Not included", premium: "Included" },
      { label: "Flashcards, practice tests, revision plans", free: "Not included", premium: "Included" },
    ],
    footnote: "Prices in euros. Applicable taxes are shown at checkout. Limits are shown in the app and may change with notice.",
    termsLink: "Subscription terms",
  },

  faq: {
    title: "Questions, answered",
    items: [
      {
        q: `What is ${brand.name}?`,
        a: `${brand.name} is a school app for students. It keeps your homework, tests and personal calendar in one place, so you always see what's coming, and it puts your next test and tomorrow's homework on your phone's home screen.`,
      },
      {
        q: `Does ${brand.name} connect to E-klase?`,
        a: `Not automatically yet. There is no E-klase sync today and no agreement with E-klase. Bring in your E-klase homework with a screenshot or copied text and check it before saving. Automatic E-klase sync is coming. ${brand.name} never asks for your E-klase password.`,
      },
      {
        q: "Is it free? What does Premium add?",
        a: "Yes, the Free plan keeps homework, tests and your calendar together, with reminders, 3 AI imports a month and 5 assistant messages a day. Premium costs €4.99 a month or €39.99 a year and adds home-screen widgets, 150 assistant messages a day, 100 AI imports a month, study help and planning up to 4 weeks ahead.",
      },
      {
        q: "Does it work on iPhone and Android?",
        a: "There is an Android app, and the iPhone version is coming. You can also use the web app in any modern browser with the same account.",
      },
      {
        q: "Is my information private?",
        a: "We collect only what the app needs, never sell personal data, encrypt data in transit and keep each account separate. Screenshots are deleted after they are read by default, and you can delete your account at any time. The privacy policy has the details.",
      },
      {
        q: "What languages are supported?",
        a: "English and Latvian. You can switch at any time in settings.",
      },
      {
        q: "Can I cancel Premium?",
        a: "Yes, at any time. Premium stays active until the end of the period you paid for, then your account moves to Free with your data intact.",
      },
    ],
  },

  cta: {
    title: "Every test and plan, in one place.",
    subtitle: "Start free in a minute.",
    getStarted: "Get started free",
    openApp: "Open web app",
    appStore: "App Store",
    playStore: "Google Play",
    comingSoon: "Coming soon",
    linkSoon: "Store link soon",
    storesLabel: "Mobile apps",
  },

  footer: {
    tagline: `${brand.tagline.en}`,
    product: "Product",
    company: "Company",
    support: "Support",
    legal: "Legal",
    links: {
      product: "Product overview",
      widgets: "Widgets",
      pricing: "Pricing",
      about: "About",
      contact: "Contact",
      help: "Help centre",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookies: "Cookie Policy",
      subscription: "Subscription terms",
      deletion: "Account deletion",
    },
    language: "Language",
    social: `Follow ${brand.name}`,
    rights: `© {year} ${brand.name}. All rights reserved.`,
    demoNote: "Product previews on this site use fictional example data.",
  },

  languageNames: { en: "English", lv: "Latviešu" },

  pages: {
    notFound: {
      title: "This page doesn’t exist",
      body: "The link may be old or mistyped. Head back to the homepage or browse the help centre.",
      home: "Go to homepage",
      help: "Open help centre",
    },

    about: {
      title: `About ${brand.name}`,
      description: `Why we are building ${brand.name} and the principles behind it.`,
      lead:
        `${brand.name} is a personal school assistant for students aged roughly 13 to 19. It is designed first for students in Latvia and built to work in other countries later.`,
      sections: [
        {
          heading: `Why ${brand.name} exists`,
          body: [
            "School information arrives from everywhere: the school diary, teachers, group chats, paper notes, sports clubs and family plans. Keeping it organised takes time and energy that students would rather spend learning, or not thinking about school at all.",
            `${brand.name} answers three questions every day: what do I need to do, when should I do it, and how can I get it done.`,
          ],
        },
        {
          heading: "What we believe",
          body: [
            "Planning should be automatic, but never out of your control. Every suggestion can be moved, locked or ignored.",
            "Honesty beats hype. We say clearly which features and integrations exist today and which are still planned.",
            "Students deserve real privacy. We collect as little as we can and explain the rest in plain language.",
          ],
        },
        {
          heading: "Where we are now",
          body: [
            `${brand.name} is in active development. There is an Android app and a web app, and the iPhone version is coming. Automatic E-klase sync is coming but does not exist today.`,
          ],
        },
      ],
      contactCta: "Get in touch",
    },

    contact: {
      title: "Contact",
      description: `How to reach the ${brand.name} team.`,
      lead: "Questions, feedback or a privacy request? We read every message.",
      emailLabel: "Email us",
      emailNote: "We usually reply within a few working days.",
      unavailableTitle: "Our contact inbox isn’t public yet",
      unavailableBody:
        `${brand.name} is still in development and we haven’t published a contact address. The help centre answers the most common questions in the meantime.`,
      helpCta: "Visit the help centre",
      privacyTitle: "Privacy and data requests",
      privacyBody:
        "To access, correct, export or delete your data, use the settings in the app where possible. Anything else can be sent to the contact address above once it is published.",
    },

    help: {
      title: "Help centre",
      description: `Guides for getting started with ${brand.name}, importing schoolwork, planning and your account.`,
      lead: "Short guides to the things people ask about most.",
      articlesTitle: "Articles",
      backToHelp: "All articles",
      articles: [
        {
          slug: "getting-started",
          title: `Getting started with ${brand.name}`,
          summary: "Create an account, add your timetable and plan your first week.",
          sections: [
            {
              heading: "Create your account",
              body: [
                "Open the web app and choose Get started. Sign up with your email address. During onboarding you pick your language, school year and the subjects you study.",
              ],
            },
            {
              heading: "Add your timetable",
              body: [
                `Enter your lessons once, or import them from a screenshot or a calendar file. ${brand.name} uses the timetable to know when you are busy.`,
              ],
            },
            {
              heading: "Add homework and tests",
              body: [
                `Add tasks by hand or import them from a screenshot, pasted text or a PDF. Give each one a due date; ${brand.name} estimates how long it takes, and you can change the estimate.`,
              ],
            },
            {
              heading: "Follow your plan",
              body: [
                "The Home screen shows today’s priorities and suggested study sessions. Mark things as done and the plan updates.",
              ],
            },
          ],
        },
        {
          slug: "importing-screenshots",
          title: "Importing homework from a screenshot",
          summary: "Turn a picture of your school diary into tasks you can check before saving.",
          sections: [
            {
              heading: "How it works",
              body: [
                `Take a screenshot of the page that lists your homework and choose Import, then Screenshot. ${brand.name} reads the text, recognises subjects, tasks and due dates, and shows you a list of suggested tasks.`,
              ],
            },
            {
              heading: "Check before you save",
              body: [
                "Reading screenshots isn’t perfect. Every suggested task is shown for review so you can fix the subject, wording or date, or remove it, before anything is saved.",
              ],
            },
            {
              heading: "What happens to the image",
              body: [
                "The screenshot is stored privately while it is processed and deleted afterwards by default. You can choose to keep imports attached to their tasks in settings.",
                "Cropping out other students’ names or anything you don’t want processed is always a good idea.",
              ],
            },
          ],
        },
        {
          slug: "planning",
          title: "How automatic planning works",
          summary: `How ${brand.name} decides when you should study, and how to change it.`,
          sections: [
            {
              heading: `What ${brand.name} looks at`,
              body: [
                "Deadlines, how long each task should take, your lessons, personal events and your preferred study hours. Priority is calculated by clear rules, not guessed by AI.",
              ],
            },
            {
              heading: "How sessions are placed",
              body: [
                "Bigger tasks are split into shorter sessions and spread across days. Sessions go into free time before the deadline, with breaks around your commitments and a daily limit so evenings don’t overflow.",
              ],
            },
            {
              heading: "When things change",
              body: [
                `If you miss a session, add an event or a deadline moves, ${brand.name} re-plans the open work. If something no longer fits before its deadline, it tells you instead of hiding it.`,
                "You can move a session, lock it in place or turn automatic planning off for a task.",
              ],
            },
          ],
        },
        {
          slug: "e-klase",
          title: `Does ${brand.name} connect to E-klase?`,
          summary: "The current status of school system integrations.",
          sections: [
            {
              heading: "Current status",
              body: [
                `${brand.name} does not have an official E-klase integration today. It is not affiliated with or endorsed by E-klase.`,
                `${brand.name} will never ask for your E-klase username or password, and we don’t scrape school systems.`,
              ],
            },
            {
              heading: "What you can do today",
              body: [
                "Bring your homework in with a screenshot, by pasting text, or from a PDF. Timetables can also be imported from a calendar (.ics) file.",
              ],
            },
            {
              heading: "In the future",
              body: [
                "Automatic E-klase sync is coming. It will only be switched on once it is officially authorised, and it will always be optional and under your control.",
              ],
            },
          ],
        },
        {
          slug: "account-deletion",
          title: "Deleting your account",
          summary: `How to delete your ${brand.name} account and what happens to your data.`,
          sections: [
            {
              heading: "Delete from the app",
              body: [
                "Go to Settings, then Account, then Delete account. You will be asked to confirm. Deletion removes your profile, tasks, timetable, plans, imports and AI history.",
              ],
            },
            {
              heading: "Subscriptions",
              body: [
                "If you subscribed through the App Store or Google Play, cancel the subscription there as well; deleting your account cannot cancel store billing for you.",
              ],
            },
            {
              heading: "More details",
              body: ["The account deletion page explains timelines and what we may need to keep by law."],
            },
          ],
        },
      ],
    },

    legal: {
      privacy: {
        title: "Privacy Policy",
        description: `How ${brand.name} collects, uses and protects personal data.`,
        intro:
          `This policy explains what personal data ${brand.name} processes, why, and the choices you have. We wrote it to be readable for students as well as parents.`,
        sections: [
          {
            heading: "Who we are",
            body: [
              `${brand.name} is the data controller for personal data processed through the ${brand.name} apps and website. Full legal entity and registration details will be added here before public launch.`,
            ],
          },
          {
            heading: "Data we collect",
            body: [`We only collect what is needed to provide ${brand.name}:`],
            list: [
              "Account data: email address, display name, language, school year and age confirmation.",
              "School data you add: tasks, tests, timetable, grades, notes and study sessions.",
              "Imports: screenshots, PDFs and text you choose to import. Screenshots are deleted after processing by default.",
              "Calendar connections: access tokens for Google or Outlook, only if you connect them.",
              "Payment status: whether you have a Premium subscription. Card details are handled by our payment providers and never reach our servers.",
              "Technical data: device type, app version, error reports and security logs.",
            ],
          },
          {
            heading: "How we use it",
            body: [
              "To provide the service (planning, reminders, sync and AI features you ask for), to keep accounts secure, to fix problems, and to meet legal obligations. We do not use your data for advertising and we do not sell it.",
            ],
          },
          {
            heading: "Legal bases",
            body: [
              `We process data to perform our contract with you, on the basis of consent where we ask for it (for example notifications and optional AI processing), for our legitimate interests in keeping ${brand.name} secure and reliable, and to comply with the law.`,
            ],
          },
          {
            heading: "Students under 18",
            body: [
              `${brand.name} is designed for students aged 13 and older. If you are below the age at which you can consent to online services in your country, a parent or guardian must agree before you use features that rely on consent. Payments by users under 18 should be made with a parent’s or guardian’s permission.`,
            ],
          },
          {
            heading: "AI processing",
            body: [
              "AI features only see the content needed for the request you make, and you can limit which subjects, notes and imports the assistant may use. AI output is a suggestion; teacher instructions you import are kept as you entered them.",
            ],
          },
          {
            heading: "Processors we use",
            body: ["We use carefully selected service providers that process data on our behalf under data processing agreements:"],
            list: [
              "Supabase: database, authentication and private file storage.",
              "OpenAI: AI features such as the assistant, import reading and study tools.",
              "Stripe: web payments.",
              "RevenueCat, Apple and Google: in-app subscriptions on mobile.",
              "Vercel: hosting for the website and web app.",
              "Sentry: error monitoring.",
            ],
          },
          {
            heading: "International transfers",
            body: [
              "Some providers may process data outside the European Economic Area. Where this happens we rely on appropriate safeguards such as the European Commission’s Standard Contractual Clauses.",
            ],
          },
          {
            heading: "How long we keep data",
            body: [
              "We keep your data while your account is active. When you delete your account, we delete your data as described on the account deletion page, except where we must keep limited records by law (for example payment records).",
            ],
          },
          {
            heading: "Your rights",
            body: [
              "You can access, correct, export or delete your data, restrict or object to processing, and withdraw consent at any time. Many of these are available directly in the app’s settings. You also have the right to complain to a data protection authority; in Latvia this is the Data State Inspectorate (Datu valsts inspekcija).",
            ],
          },
          {
            heading: "Security",
            body: [
              "Data is encrypted in transit, files are kept in private storage, and row-level access control ensures each account can only reach its own data. No system is perfectly secure, but we work to protect your data and will notify you and the authorities of a breach where the law requires.",
            ],
          },
          {
            heading: "Changes and contact",
            body: [
              `We will update this policy as ${brand.name} develops and tell you about significant changes in the app. Questions can be sent using the details on our contact page.`,
            ],
          },
        ],
      },

      terms: {
        title: "Terms of Service",
        description: `The rules for using ${brand.name}.`,
        intro: `These terms apply when you use the ${brand.name} apps and website. Please read them together with the Privacy Policy.`,
        sections: [
          {
            heading: `Using ${brand.name}`,
            body: [
              `${brand.name} is a personal planning and study tool for students. You need to be at least 13 to create an account. If you are under 18, please make sure a parent or guardian is happy for you to use ${brand.name}.`,
            ],
          },
          {
            heading: "Your account",
            body: [
              "Keep your sign-in details safe and tell us if you think someone else has accessed your account. You are responsible for activity on your account.",
            ],
          },
          {
            heading: "Your content",
            body: [
              `Tasks, notes and files you add stay yours. You give us permission to store and process them only to provide ${brand.name} to you. Only import material you are allowed to use.`,
            ],
          },
          {
            heading: "Acceptable use",
            body: ["Please don’t:"],
            list: [
              `use ${brand.name} to break the law or your school’s rules;`,
              "upload other people’s personal data without a good reason;",
              "try to access other accounts or disrupt the service;",
              `use automated tools to scrape or overload ${brand.name}.`,
            ],
          },
          {
            heading: "AI features",
            body: [
              `AI suggestions can be wrong or incomplete. Check important information, such as deadlines and test topics, with your teacher or school. ${brand.name} helps you learn; it is not a tool for submitting work that isn’t yours.`,
            ],
          },
          {
            heading: "School systems and third parties",
            body: [
              `${brand.name} is independent and is not affiliated with E-klase or any other school system. Third-party services you connect, such as calendars, are governed by their own terms.`,
            ],
          },
          {
            heading: "Subscriptions",
            body: ["Premium subscriptions are covered by our Subscription terms."],
          },
          {
            heading: "Ending your use",
            body: [
              `You can stop using ${brand.name} and delete your account at any time. We may suspend accounts that seriously or repeatedly break these terms, and will explain why where we can.`,
            ],
          },
          {
            heading: "Liability",
            body: [
              `We work to keep ${brand.name} available and accurate but provide it as it is. To the extent the law allows, we are not liable for indirect losses such as a missed deadline. Nothing in these terms limits your rights as a consumer.`,
            ],
          },
          {
            heading: "Law and changes",
            body: [
              "These terms are governed by the laws of the Republic of Latvia, without affecting the mandatory consumer protections of the country you live in. We will give notice of significant changes in the app.",
            ],
          },
        ],
      },

      cookies: {
        title: "Cookie Policy",
        description: `Which cookies the ${brand.name} website uses and why.`,
        intro: `This page explains the cookies and similar technologies used on the ${brand.name} marketing website.`,
        sections: [
          {
            heading: "What we use today",
            body: ["This website uses one strictly necessary cookie:"],
            list: [`${brand.slug}-locale: remembers the language you chose (English or Latvian). Kept for up to 12 months.`],
          },
          {
            heading: "What we don’t use",
            body: [
              "This website does not use advertising cookies, cross-site tracking or third-party analytics cookies. If we ever add optional analytics, we will ask for your consent first and update this page.",
            ],
          },
          {
            heading: `The ${brand.name} app`,
            body: [
              "When you sign in to the web app, it uses essential cookies to keep you signed in securely. These are required for the app to work.",
            ],
          },
          {
            heading: "Managing cookies",
            body: [
              "You can delete or block cookies in your browser settings. If you block the language cookie, the site will choose a language from your browser settings each time you visit.",
            ],
          },
        ],
      },

      subscriptionTerms: {
        title: "Subscription terms",
        description: `How ${brand.name} Premium billing, renewal and cancellation work.`,
        intro: `These terms explain how paid ${brand.name} Premium subscriptions work. The Free plan does not require payment.`,
        sections: [
          {
            heading: "Plans and prices",
            body: [
              `${brand.name} Premium costs €4.99 per month or €39.99 per year. Prices are shown in euros; applicable taxes are shown before you pay.`,
            ],
          },
          {
            heading: "Renewal",
            body: [
              "Subscriptions renew automatically at the end of each period until you cancel. We will tell you in advance if the price changes, and you can cancel before the new price applies.",
            ],
          },
          {
            heading: "Cancelling",
            body: [
              "You can cancel at any time. Premium stays active until the end of the period you paid for; after that your account moves to the Free plan and your data stays.",
              "If you subscribed on the web, cancel in Settings, then Subscription. If you subscribed through the App Store or Google Play, cancel in your store account settings.",
            ],
          },
          {
            heading: "Right of withdrawal",
            body: [
              "If you are a consumer in the EU, you may have the right to withdraw from a purchase within 14 days. When you ask for Premium to start immediately, you acknowledge that this right may be affected once the service has been provided. Store purchases follow the refund rules of the App Store or Google Play.",
            ],
          },
          {
            heading: "Usage limits",
            body: [
              "Premium offers higher AI usage limits than Free; it does not offer unlimited usage. Current limits are shown in the app and may change with notice.",
            ],
          },
          {
            heading: "Under 18",
            body: ["If you are under 18, please ask a parent or guardian before buying a subscription."],
          },
        ],
      },

      accountDeletion: {
        title: "Account deletion",
        description: `How to delete your ${brand.name} account and what happens to your data.`,
        intro: `You can delete your ${brand.name} account at any time. This page explains how and what happens next.`,
        sections: [
          {
            heading: "How to delete your account",
            body: [`In the ${brand.name} app or web app:`],
            list: [
              "Open Settings and choose Account.",
              "Select Delete account.",
              "Confirm. You may be asked to sign in again for security.",
            ],
          },
          {
            heading: "What is deleted",
            body: [
              "Your profile, tasks, tests, timetable, events, study sessions, grades, notes, imports, flashcards and AI history. Connected calendars are disconnected and their access tokens removed.",
            ],
          },
          {
            heading: "When it happens",
            body: [
              "Your account is removed from active systems straight away. Copies in encrypted backups are erased as backups rotate, within 30 days.",
            ],
          },
          {
            heading: "What we may keep",
            body: [
              "Limited records we are required to keep by law, such as payment and invoice records, and security logs needed to prevent abuse. These are not used for anything else.",
            ],
          },
          {
            heading: "Subscriptions bought in app stores",
            body: [
              "Deleting your account does not cancel App Store or Google Play billing. Please cancel the subscription in your store settings too.",
            ],
          },
          {
            heading: "If you can’t sign in",
            body: [
              "Contact us using the details on the contact page from the email address linked to your account, and we will verify the request before deleting the account.",
            ],
          },
        ],
      },
    },
  },
};

export type Messages = typeof en;

export interface DocSection {
  heading: string;
  body: string[];
  list?: string[];
}

export interface LegalDoc {
  title: string;
  description: string;
  intro: string;
  sections: DocSection[];
}

export type HelpArticle = Messages["pages"]["help"]["articles"][number];
