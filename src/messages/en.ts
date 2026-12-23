/**
 * English copy for the Syllo marketing website.
 * `lv.ts` must implement exactly the same shape (enforced by the `Messages` type).
 * All demo content is fictional: no real student, school, teacher or timetable.
 */

export const en = {
  meta: {
    siteName: "Syllo",
    title: "Syllo — School, organised.",
    description:
      "Syllo is a personal school assistant for students. Your homework, deadlines, timetable and personal schedule, intelligently planned.",
    ogAlt: "Syllo — School, organised.",
  },

  nav: {
    primary: "Main navigation",
    skip: "Skip to content",
    home: "Syllo home",
    features: "Features",
    how: "How it works",
    ai: "AI Assistant",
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
    draftNotice: "Draft — pending legal review",
    draftBody:
      "This document is a working draft. It describes how we intend Syllo to work and has not yet been reviewed by a lawyer. It will be updated before public launch.",
    lastUpdated: "Last updated",
    updatedDate: "21 December 2026",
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

  /** The Syllo mobile dashboard shown inside the hero phone. */
  phone: {
    time: "14:05",
    greeting: "Good afternoon, Elza.",
    date: "Tuesday, 3 March",
    progressTitle: "Today",
    progressValue: "3 of 5 done",
    aiLabel: "Suggested next",
    aiBody: "Start the Biology worksheet now. 40 minutes fits before boxing at 18:00.",
    aiAction: "Start session",
    prioritiesTitle: "Priorities",
    seeAll: "See all",
    priorities: [
      { id: "math", title: "Mathematics test", meta: "Thursday, chapter 4", tone: "indigo" },
      { id: "biology", title: "Biology worksheet", meta: "Due tomorrow", tone: "amber" },
      { id: "study", title: "Study session", meta: "16:00–16:45", tone: "sky" },
      { id: "boxing", title: "Boxing training", meta: "18:00–19:30", tone: "coral" },
    ],
    tabs: { home: "Home", calendar: "Calendar", ai: "Ask Syllo AI", tasks: "Tasks", insights: "Insights" },
  },

  hero: {
    title: "School, organised",
    tagline: "Your homework, deadlines, timetable and personal schedule, intelligently planned.",
    ctaPrimary: "Get started free",
    ctaSecondary: "See how it works",
    note: "Free to start. Bring in work from screenshots, text, PDFs or calendar files.",
    phoneLabel: "Syllo mobile app: Elza’s dashboard for today",
    cards: {
      math: { title: "Mathematics test", meta: "Thursday" },
      biology: { title: "Biology homework", meta: "Due tomorrow" },
      boxing: { title: "Boxing training", meta: "18:00" },
      study: { title: "Study session", meta: "45 min" },
      progress: { title: "Daily progress", meta: "60%" },
    },
  },

  problem: {
    title: "Too many deadlines. Too little time.",
    body:
      "Homework lives in the school diary, test dates in a group chat, training in your head and the timetable change on a note from this morning. Keeping it all straight is a job of its own.",
    resolved: "Syllo pulls it into one calm view, sorted by what needs you first.",
    stateScattered: "Scattered",
    stateOrganised: "Organised",
    groups: { today: "Today", tomorrow: "Tomorrow", week: "Later this week" },
    items: [
      { id: "chem", kind: "Assignment", title: "Chemistry: balance 10 equations", meta: "Due today", group: "today" },
      { id: "room", kind: "Timetable change", title: "Physics moved to room 204", meta: "Lesson 3", group: "today" },
      { id: "boxing", kind: "Personal", title: "Boxing training", meta: "18:00", group: "today" },
      { id: "bio", kind: "Assignment", title: "Biology worksheet", meta: "Due tomorrow", group: "tomorrow" },
      { id: "note", kind: "Teacher note", title: "Bring a calculator to Maths", meta: "Tomorrow", group: "tomorrow" },
      { id: "math", kind: "Test", title: "Mathematics test, chapter 4", meta: "Thursday", group: "week" },
      { id: "essay", kind: "Assignment", title: "Latvian essay, 400 words", meta: "Friday", group: "week" },
      { id: "cinema", kind: "Personal", title: "Cinema with friends", meta: "Friday 19:00", group: "week" },
    ],
  },

  how: {
    title: "From school diary to a plan in three steps",
    body:
      "Syllo does not sync with E-klase yet. You stay in control of what comes in: snap a screenshot, paste text, upload a PDF or add a calendar file.",
    stepsLabel: "Steps",
    steps: [
      {
        title: "Import your schoolwork",
        body: "Take a screenshot of your diary or paste the text. Syllo reads the assignments and lets you check each one before saving.",
      },
      {
        title: "Let Syllo organise your schedule",
        body: "Lessons, training and plans go on one calendar. Syllo estimates effort and finds free time before each deadline.",
      },
      {
        title: "Follow your personalised plan",
        body: "Each day starts with a short list of what matters. Finish something and the rest of the week adjusts.",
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
    importDone: "4 assignments found. Check them, then save.",
    extracted: [
      { subject: "math", dueDay: 2, title: "Exercises 4.2–4.8, page 112", due: "Wednesday", minutes: 45 },
      { subject: "biology", dueDay: 1, title: "Worksheet: Photosynthesis", due: "Tuesday", minutes: 40 },
      { subject: "english", dueDay: 2, title: "Unit 6 vocabulary", due: "Wednesday", minutes: 30 },
      { subject: "latvian", dueDay: 4, title: "Essay, 400 words", due: "Friday", minutes: 90 },
    ],
    estimated: "Estimated",
    planTitle: "This week",
    planDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    todayTitle: "Today’s plan",
    todayItems: [
      { title: "Biology worksheet", meta: "15:30–16:10" },
      { title: "Maths exercises 4.2–4.8", meta: "16:20–17:05" },
      { title: "Boxing training", meta: "18:00–19:30" },
    ],
    privacyNote: "Screenshots are deleted after they are read, unless you choose to keep them.",
  },

  planner: {
    title: "A schedule that adapts to you",
    body:
      "Syllo places study sessions in your real free time: after lessons, around training, before each deadline. When your week changes, the plan changes with it.",
    controlsLabel: "Change Elza’s week",
    controls: {
      training: "Add training on Wednesday 18:00",
      missed: "Missed Monday’s evening session",
      testMoved: "Maths test moved to Wednesday",
    },
    reset: "Reset week",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    daysLong: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    legend: { lesson: "Lessons", personal: "Personal", study: "Study session", done: "Done", missed: "Missed" },
    events: { boxing: "Boxing", piano: "Piano lesson", cinema: "Cinema", training: "Training" },
    tasks: {
      "math-test": "Maths test revision",
      "bio-hw": "Biology worksheet",
      "eng-vocab": "English vocabulary",
      "lv-essay": "Latvian essay",
      "phys-lab": "Physics lab report",
    },
    deadlinesTitle: "Deadlines",
    due: "Due",
    summaryInitial: "{sessions} sessions planned, {hours} of study across the week.",
    summaryChanged: "Re-planned: {moved} moved, {added} added, {removed} removed.",
    summaryNoChange: "Nothing needed to move.",
    unscheduled: "{task} needs {minutes} more min before its deadline.",
    rules: [
      "Earliest deadline first, then priority",
      "Up to 2 hours of study a day",
      "15-minute buffer around commitments",
      "Big tasks are split across days",
    ],
    rulesTitle: "How this demo decides",
    sessionLabel: "{task}, {day} {start}–{end}",
  },

  assistant: {
    title: "Meet your personal school assistant",
    body:
      "Ask about your week in plain language, in English or Latvian. Syllo answers from your own tasks, timetable and plans, and you decide what it can see.",
    pick: "Try a question",
    you: "You",
    syllo: "Syllo",
    thinking: "Syllo is thinking",
    placeholder: "Choose a question to try the demo",
    inputNote: "Questions are pre-set in this demo",
    disclaimer: "Scripted responses using fictional data. In the app, answers come from your own schedule.",
    markDone: "Mark as done",
    markOpen: "Mark as not done",
    conversations: [
      {
        id: "before-training",
        question: "What should I study before training?",
        answer:
          "You have about 1 hour 35 minutes before boxing at 18:00. Start with the Biology worksheet, because it’s due tomorrow, then do one Maths revision block for Thursday’s test.",
        cards: [
          { subject: "biology", title: "Biology worksheet", due: "Due tomorrow", minutes: 40 },
          { subject: "math", title: "Maths: revise chapter 4", due: "Test on Thursday", minutes: 45 },
        ],
      },
      {
        id: "due-tomorrow",
        question: "What’s due tomorrow?",
        answer: "Two things are due tomorrow, Wednesday. The vocabulary should take about half an hour.",
        cards: [
          { subject: "english", title: "Unit 6 vocabulary", due: "Due tomorrow", minutes: 30 },
          { subject: "math", title: "Exercises 4.2–4.8", due: "Due tomorrow", minutes: 45 },
        ],
      },
      {
        id: "plan-test",
        question: "Plan my week around the Maths test",
        answer:
          "I’ve spread two hours of revision over Monday to Wednesday and kept Tuesday evening free for boxing. Want me to add a practice test on Wednesday?",
        cards: [
          { subject: "math", title: "Revision: functions", due: "Monday 16:20", minutes: 40 },
          { subject: "math", title: "Revision: equations", due: "Tuesday 16:10", minutes: 40 },
          { subject: "math", title: "Practice test", due: "Wednesday 17:15", minutes: 40 },
        ],
      },
      {
        id: "lv-tomorrow",
        question: "Kādi mājasdarbi man ir uz rītdienu?",
        answer: "Rītdienai tev ir divi mājasdarbi. Sāc ar bioloģiju, tā aizņems apmēram 40 minūtes.",
        cards: [
          { subject: "biology", title: "Darba lapa „Fotosintēze”", due: "Jānodod rīt", minutes: 40 },
          { subject: "literature", title: "Izlasīt 45.–60. lpp.", due: "Jānodod rīt", minutes: 25 },
        ],
      },
    ],
  },

  widgets: {
    title: "Your school day, at a glance",
    body:
      "Home screen widgets show what’s next without opening the app: today’s plan, your next lesson, progress, upcoming tests and a focus timer.",
    widgetLabel: "Widget",
    sizeLabel: "Size",
    appearanceLabel: "Appearance",
    sizes: { small: "Small", medium: "Medium", large: "Large" },
    appearances: { light: "Light", dark: "Dark" },
    names: {
      today: "Today",
      next: "Next lesson",
      progress: "Daily progress",
      tests: "Upcoming tests",
      focus: "Focus timer",
    },
    today: {
      date: "Tue 3 March",
      items: [
        { title: "Biology worksheet", meta: "15:30" },
        { title: "Maths revision", meta: "16:20" },
        { title: "Boxing training", meta: "18:00" },
        { title: "English vocabulary", meta: "20:00" },
      ],
      more: "+{count} more",
    },
    next: { subject: "Physics", time: "10:20", room: "Room 204", inMinutes: "in 12 min", after: "Then: Mathematics, 11:10" },
    progress: { done: "3 of 5 done", streak: "Study streak: 4 days", left: "2 tasks left today" },
    tests: {
      items: [
        { subject: "math", title: "Mathematics", when: "Thursday", days: "2 days" },
        { subject: "chemistry", title: "Chemistry", when: "Next Monday", days: "6 days" },
        { subject: "history", title: "History", when: "17 March", days: "14 days" },
      ],
    },
    focus: { label: "Focus", start: "Start", pause: "Pause", resume: "Resume", reset: "Reset", task: "Maths revision" },
    appIcons: ["Photos", "Music", "Maps", "Notes", "Camera", "Clock", "Weather", "Files"],
  },

  study: {
    title: "Turn your materials into knowledge",
    body:
      "Upload class notes or a worksheet and Syllo turns it into a summary, flashcards and a practice test, then schedules revision before the test.",
    docLabel: "Your material",
    docTitle: "Biology: Photosynthesis",
    docSubtitle: "Class notes, 2 pages",
    docBody: [
      "Photosynthesis is the process in which plants use light energy to make glucose from carbon dioxide and water. It takes place in the chloroplasts, mainly in leaf cells.",
      "Chlorophyll absorbs mostly red and blue light. Oxygen is released as a by-product through the stomata.",
      "The light-dependent reactions happen in the thylakoid membranes and produce ATP and NADPH. The Calvin cycle in the stroma uses them to fix carbon dioxide into sugar.",
    ],
    tabsLabel: "Study tools",
    tabs: { summary: "Summary", flashcards: "Flashcards", test: "Practice test", schedule: "Revision schedule" },
    summary: [
      "Plants turn light energy, CO₂ and water into glucose and oxygen.",
      "It happens in chloroplasts; chlorophyll absorbs red and blue light.",
      "Light-dependent reactions (thylakoids) make ATP and NADPH.",
      "The Calvin cycle (stroma) uses them to build sugar from CO₂.",
    ],
    flashcardHint: "Select a card to flip it",
    flashcards: [
      { front: "Where does photosynthesis take place?", back: "In the chloroplasts, mostly in leaf cells." },
      { front: "Which light does chlorophyll absorb most?", back: "Red and blue light." },
      { front: "What do the light-dependent reactions produce?", back: "ATP and NADPH (and oxygen as a by-product)." },
      { front: "Where does the Calvin cycle happen?", back: "In the stroma of the chloroplast." },
    ],
    testQuestions: [
      {
        question: "What is released as a by-product of photosynthesis?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen"],
        correct: 1,
      },
      {
        question: "Which part of the chloroplast hosts the Calvin cycle?",
        options: ["Thylakoid membrane", "Stroma", "Cell wall"],
        correct: 1,
      },
      {
        question: "Which colours of light does chlorophyll absorb best?",
        options: ["Green and yellow", "Red and blue", "Only ultraviolet"],
        correct: 1,
      },
    ],
    correct: "Correct",
    incorrect: "Not quite. The answer is: {answer}",
    score: "{score} of {total} correct",
    retry: "Try again",
    schedule: [
      { when: "Tomorrow", what: "Flashcards", minutes: 10 },
      { when: "In 3 days", what: "Practice test", minutes: 15 },
      { when: "In 1 week", what: "Summary review", minutes: 10 },
      { when: "Day before the test", what: "Full practice test", minutes: 25 },
    ],
    scheduleNote: "Spaced repetition: each review comes a little later than the last.",
  },

  devices: {
    title: "Start on your phone. Continue anywhere.",
    body:
      "Syllo works on iPhone, Android and in your browser. Tick something off on your phone and it’s done on your laptop too.",
    hint: "Tick a task on any device",
    labels: { phone: "Phone", tablet: "Tablet", laptop: "Laptop" },
    listTitle: "Today",
    synced: "Synced",
    tasks: [
      { id: "math", title: "Maths exercises 4.2–4.8", meta: "45 min" },
      { id: "bio", title: "Biology worksheet", meta: "40 min" },
      { id: "gloves", title: "Pack boxing gloves", meta: "Before 17:30" },
    ],
    doneCount: "{done} of {total} done",
  },

  integrations: {
    title: "Works with how your school works",
    body:
      "We only list what exists. Integrations that need approval or setup are labelled that way, and we never ask for your school system password.",
    available: {
      title: "Available",
      description: "Ready to use in Syllo.",
      items: [
        { name: "Manual input", note: "Add tasks, tests and events yourself" },
        { name: "Screenshot import", note: "Read assignments from a picture of your diary" },
        { name: "Text import", note: "Paste homework from any message or website" },
        { name: "PDF import", note: "Worksheets, timetables and notes" },
        { name: "Calendar file (.ics) import", note: "Bring in an exported calendar" },
      ],
    },
    configuration: {
      title: "Requires configuration",
      description: "Works once you connect your own account.",
      items: [
        { name: "Google Calendar", note: "Two-way sync after you sign in with Google" },
        { name: "Outlook Calendar", note: "Sync after you sign in with Microsoft" },
      ],
    },
    planned: {
      title: "Planned",
      description: "Not available yet. No partnership is implied.",
      items: [
        { name: "E-klase", note: "Only once an official integration is authorised" },
        { name: "Mykoob", note: "Planned" },
        { name: "Google Classroom", note: "Planned" },
        { name: "Microsoft Teams for Education", note: "Planned" },
        { name: "Moodle", note: "Planned" },
      ],
    },
    disclaimer:
      "Product names belong to their owners. Syllo is independent and is not affiliated with or endorsed by any of them.",
  },

  privacy: {
    title: "Your schoolwork stays yours",
    body:
      "Syllo is built for students, so we collect as little as we can and give you clear controls over the rest.",
    items: [
      {
        icon: "plug",
        title: "You choose the integrations",
        body: "Nothing connects unless you connect it, and you can disconnect at any time. We never ask for your E-klase password.",
      },
      {
        icon: "minimise",
        title: "Only what’s needed",
        body: "We collect the data a feature needs to work and nothing for advertising. Syllo does not sell personal data.",
      },
      {
        icon: "ai",
        title: "Control what AI can see",
        body: "Choose which subjects, notes and imports the assistant may use. Imported screenshots are deleted after processing by default.",
      },
      {
        icon: "lock",
        title: "Secure storage",
        body: "Data is encrypted in transit, files sit in private storage, and row-level access control keeps every account separate.",
      },
      {
        icon: "permissions",
        title: "Permissions you can review",
        body: "See and change notification, calendar and AI permissions in settings whenever you like.",
      },
      {
        icon: "delete",
        title: "Delete your account",
        body: "Delete your account and its data from the app. We explain exactly what is removed and when.",
      },
    ],
    link: "Read the privacy policy",
  },

  pricing: {
    title: "Core organisation stays free",
    body: "Plan your schoolwork for free. Upgrade to Pro for higher AI limits and the full set of study tools.",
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
      description: "Everything you need to stay on top of school.",
      cta: "Get started free",
      features: [
        "Tasks, homework, tests and deadlines",
        "Timetable and personal calendar",
        "Automatic study planning for the week ahead",
        "Screenshot, text, PDF and .ics import",
        "Widgets and reminders",
        "AI assistant and AI flashcards with daily limits",
        "Grade tracking",
      ],
    },
    pro: {
      name: "Pro",
      description: "For heavier weeks, exam season and deeper revision.",
      cta: "Start with Pro",
      badge: "Most flexible",
      features: [
        "Everything in Free",
        "Higher AI usage limits",
        "Practice tests, summaries and questions about your materials",
        "Revision plans before tests",
        "Longer-range planning and workload forecasts",
        "Learning insights and grade simulations",
      ],
    },
    compareTitle: "Compare plans",
    compareFeature: "Feature",
    included: "Included",
    notIncluded: "Not included",
    rows: [
      { label: "Tasks, tests and deadlines", free: "Included", pro: "Included" },
      { label: "Timetable and calendar", free: "Included", pro: "Included" },
      { label: "Automatic study planning", free: "Week ahead", pro: "Up to 4 weeks" },
      { label: "Imports (screenshot, text, PDF, .ics)", free: "Monthly limit", pro: "Higher limits" },
      { label: "Calendar connections (as they become available)", free: "Included", pro: "Included" },
      { label: "AI assistant", free: "Daily limit", pro: "Higher limits" },
      { label: "AI flashcards", free: "Daily limit", pro: "Higher limits" },
      { label: "Practice tests and document tools", free: "Not included", pro: "Included" },
      { label: "Grade tracking", free: "Included", pro: "Included" },
      { label: "Learning insights and grade simulations", free: "Basic", pro: "Advanced" },
    ],
    footnote: "Prices in euros. Applicable taxes are shown at checkout. Usage limits are listed in the app.",
    termsLink: "Subscription terms",
  },

  faq: {
    title: "Questions, answered",
    items: [
      {
        q: "What is Syllo?",
        a: "Syllo is a personal school assistant. It keeps your homework, tests, timetable and personal plans in one place and plans when to do each thing, so you always know what to do next.",
      },
      {
        q: "How does Syllo work?",
        a: "Add your schoolwork by typing it in, taking a screenshot, pasting text or importing a PDF or calendar file. Syllo organises it by deadline and effort, finds free time around your lessons and activities, and gives you a daily plan that updates when things change.",
      },
      {
        q: "Does Syllo connect to E-klase?",
        a: "Not yet. Syllo has no official E-klase integration today and never asks for your E-klase password. You can bring your homework in with a screenshot or by pasting text. We will only offer a direct connection if it is officially authorised.",
      },
      {
        q: "Can I use Syllo without a school integration?",
        a: "Yes. Syllo is designed to work fully without one. Manual input and imports cover everything you need to plan your week.",
      },
      {
        q: "Is Syllo free?",
        a: "Yes. Organising tasks, your timetable, automatic planning, imports and widgets are free. Pro costs €4.99 a month or €39.99 a year and adds higher AI usage limits and more study tools.",
      },
      {
        q: "Does it work on iPhone and Android?",
        a: "Syllo is being built as a native app for both iPhone and Android. The store listings are not live yet; until then you can use the web app.",
      },
      {
        q: "Can I use it on my computer?",
        a: "Yes. The web app works in any modern browser and is designed for larger screens, with the same account and data as the phone app.",
      },
      {
        q: "How does automatic planning work?",
        a: "Syllo estimates how long each task takes, looks at your lessons and personal events, and places study sessions in free time before each deadline, earliest deadline first. If you miss a session or add something new, it re-plans the rest of your week. You can move or lock any session.",
      },
      {
        q: "Is my information private?",
        a: "We collect only what Syllo needs to work, never sell personal data, encrypt data in transit and keep each account separate with row-level access control. You choose what the AI can see and can delete your account at any time. See the privacy policy for details.",
      },
      {
        q: "Can I cancel my subscription?",
        a: "Yes, at any time. You keep Pro until the end of the period you paid for, then your account moves to the Free plan with your data intact.",
      },
      {
        q: "What languages are supported?",
        a: "English and Latvian. You can switch language in the app settings at any time.",
      },
    ],
  },

  cta: {
    title: "Spend less time planning school.",
    subtitle: "Make more time for everything else.",
    getStarted: "Get started free",
    openApp: "Open web app",
    appStore: "App Store",
    playStore: "Google Play",
    comingSoon: "Coming soon",
    storesLabel: "Mobile apps",
  },

  footer: {
    tagline: "School, organised.",
    product: "Product",
    company: "Company",
    support: "Support",
    legal: "Legal",
    links: {
      product: "Product overview",
      features: "Features",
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
    social: "Follow Syllo",
    rights: "© {year} Syllo. All rights reserved.",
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
      title: "About Syllo",
      description: "Why we are building Syllo and the principles behind it.",
      lead:
        "Syllo is a personal school assistant for students aged roughly 13 to 19. It is designed first for students in Latvia and built to work in other countries later.",
      sections: [
        {
          heading: "Why Syllo exists",
          body: [
            "School information arrives from everywhere: the school diary, teachers, group chats, paper notes, sports clubs and family plans. Keeping it organised takes time and energy that students would rather spend learning, or not thinking about school at all.",
            "Syllo answers three questions every day: what do I need to do, when should I do it, and how can I get it done.",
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
            "Syllo is in active development. The web app is being prepared for early users, and native iPhone and Android apps are in progress. An official E-klase integration does not exist today.",
          ],
        },
      ],
      contactCta: "Get in touch",
    },

    contact: {
      title: "Contact",
      description: "How to reach the Syllo team.",
      lead: "Questions, feedback or a privacy request? We read every message.",
      emailLabel: "Email us",
      emailNote: "We usually reply within a few working days.",
      unavailableTitle: "Our contact inbox isn’t public yet",
      unavailableBody:
        "Syllo is still in development and we haven’t published a contact address. The help centre answers the most common questions in the meantime.",
      helpCta: "Visit the help centre",
      privacyTitle: "Privacy and data requests",
      privacyBody:
        "To access, correct, export or delete your data, use the settings in the app where possible. Anything else can be sent to the contact address above once it is published.",
    },

    help: {
      title: "Help centre",
      description: "Guides for getting started with Syllo, importing schoolwork, planning and your account.",
      lead: "Short guides to the things people ask about most.",
      articlesTitle: "Articles",
      backToHelp: "All articles",
      articles: [
        {
          slug: "getting-started",
          title: "Getting started with Syllo",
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
                "Enter your lessons once, or import them from a screenshot or a calendar file. Syllo uses the timetable to know when you are busy.",
              ],
            },
            {
              heading: "Add homework and tests",
              body: [
                "Add tasks by hand or import them from a screenshot, pasted text or a PDF. Give each one a due date; Syllo estimates how long it takes, and you can change the estimate.",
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
                "Take a screenshot of the page that lists your homework and choose Import, then Screenshot. Syllo reads the text, recognises subjects, tasks and due dates, and shows you a list of suggested tasks.",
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
          summary: "How Syllo decides when you should study, and how to change it.",
          sections: [
            {
              heading: "What Syllo looks at",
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
                "If you miss a session, add an event or a deadline moves, Syllo re-plans the open work. If something no longer fits before its deadline, it tells you instead of hiding it.",
                "You can move a session, lock it in place or turn automatic planning off for a task.",
              ],
            },
          ],
        },
        {
          slug: "e-klase",
          title: "Does Syllo connect to E-klase?",
          summary: "The current status of school system integrations.",
          sections: [
            {
              heading: "Current status",
              body: [
                "Syllo does not have an official E-klase integration today. It is not affiliated with or endorsed by E-klase.",
                "Syllo will never ask for your E-klase username or password, and we don’t scrape school systems.",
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
                "We will only add a direct connection if it is officially authorised, and it will always be optional and under your control.",
              ],
            },
          ],
        },
        {
          slug: "account-deletion",
          title: "Deleting your account",
          summary: "How to delete your Syllo account and what happens to your data.",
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
        description: "How Syllo collects, uses and protects personal data.",
        intro:
          "This policy explains what personal data Syllo processes, why, and the choices you have. We wrote it to be readable for students as well as parents.",
        sections: [
          {
            heading: "Who we are",
            body: [
              "Syllo is the data controller for personal data processed through the Syllo apps and website. Full legal entity and registration details will be added here before public launch.",
            ],
          },
          {
            heading: "Data we collect",
            body: ["We only collect what is needed to provide Syllo:"],
            list: [
              "Account data: email address, display name, language, school year and age confirmation.",
              "School data you add: tasks, tests, timetable, grades, notes and study sessions.",
              "Imports: screenshots, PDFs and text you choose to import. Screenshots are deleted after processing by default.",
              "Calendar connections: access tokens for Google or Outlook, only if you connect them.",
              "Payment status: whether you have a Pro subscription. Card details are handled by our payment providers and never reach our servers.",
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
              "We process data to perform our contract with you, on the basis of consent where we ask for it (for example notifications and optional AI processing), for our legitimate interests in keeping Syllo secure and reliable, and to comply with the law.",
            ],
          },
          {
            heading: "Students under 18",
            body: [
              "Syllo is designed for students aged 13 and older. If you are below the age at which you can consent to online services in your country, a parent or guardian must agree before you use features that rely on consent. Payments by users under 18 should be made with a parent’s or guardian’s permission.",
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
              "We will update this policy as Syllo develops and tell you about significant changes in the app. Questions can be sent using the details on our contact page.",
            ],
          },
        ],
      },

      terms: {
        title: "Terms of Service",
        description: "The rules for using Syllo.",
        intro: "These terms apply when you use the Syllo apps and website. Please read them together with the Privacy Policy.",
        sections: [
          {
            heading: "Using Syllo",
            body: [
              "Syllo is a personal planning and study tool for students. You need to be at least 13 to create an account. If you are under 18, please make sure a parent or guardian is happy for you to use Syllo.",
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
              "Tasks, notes and files you add stay yours. You give us permission to store and process them only to provide Syllo to you. Only import material you are allowed to use.",
            ],
          },
          {
            heading: "Acceptable use",
            body: ["Please don’t:"],
            list: [
              "use Syllo to break the law or your school’s rules;",
              "upload other people’s personal data without a good reason;",
              "try to access other accounts or disrupt the service;",
              "use automated tools to scrape or overload Syllo.",
            ],
          },
          {
            heading: "AI features",
            body: [
              "AI suggestions can be wrong or incomplete. Check important information, such as deadlines and test topics, with your teacher or school. Syllo helps you learn; it is not a tool for submitting work that isn’t yours.",
            ],
          },
          {
            heading: "School systems and third parties",
            body: [
              "Syllo is independent and is not affiliated with E-klase or any other school system. Third-party services you connect, such as calendars, are governed by their own terms.",
            ],
          },
          {
            heading: "Subscriptions",
            body: ["Pro subscriptions are covered by our Subscription terms."],
          },
          {
            heading: "Ending your use",
            body: [
              "You can stop using Syllo and delete your account at any time. We may suspend accounts that seriously or repeatedly break these terms, and will explain why where we can.",
            ],
          },
          {
            heading: "Liability",
            body: [
              "We work to keep Syllo available and accurate but provide it as it is. To the extent the law allows, we are not liable for indirect losses such as a missed deadline. Nothing in these terms limits your rights as a consumer.",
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
        description: "Which cookies the Syllo website uses and why.",
        intro: "This page explains the cookies and similar technologies used on the Syllo marketing website.",
        sections: [
          {
            heading: "What we use today",
            body: ["This website uses one strictly necessary cookie:"],
            list: ["syllo-locale: remembers the language you chose (English or Latvian). Kept for up to 12 months."],
          },
          {
            heading: "What we don’t use",
            body: [
              "This website does not use advertising cookies, cross-site tracking or third-party analytics cookies. If we ever add optional analytics, we will ask for your consent first and update this page.",
            ],
          },
          {
            heading: "The Syllo app",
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
        description: "How Syllo Pro billing, renewal and cancellation work.",
        intro: "These terms explain how paid Syllo Pro subscriptions work. The Free plan does not require payment.",
        sections: [
          {
            heading: "Plans and prices",
            body: [
              "Syllo Pro costs €4.99 per month or €39.99 per year. Prices are shown in euros; applicable taxes are shown before you pay.",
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
              "You can cancel at any time. Pro stays active until the end of the period you paid for; after that your account moves to the Free plan and your data stays.",
              "If you subscribed on the web, cancel in Settings, then Subscription. If you subscribed through the App Store or Google Play, cancel in your store account settings.",
            ],
          },
          {
            heading: "Right of withdrawal",
            body: [
              "If you are a consumer in the EU, you may have the right to withdraw from a purchase within 14 days. When you ask for Pro to start immediately, you acknowledge that this right may be affected once the service has been provided. Store purchases follow the refund rules of the App Store or Google Play.",
            ],
          },
          {
            heading: "Usage limits",
            body: [
              "Pro offers higher AI usage limits than Free; it does not offer unlimited usage. Current limits are shown in the app and may change with notice.",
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
        description: "How to delete your Syllo account and what happens to your data.",
        intro: "You can delete your Syllo account at any time. This page explains how and what happens next.",
        sections: [
          {
            heading: "How to delete your account",
            body: ["In the Syllo app or web app:"],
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
