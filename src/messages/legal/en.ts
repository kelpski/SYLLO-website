/**
 * English legal documents. DRAFTS pending legal review — never claim compliance or certification.
 * Operator details come from src/legal.ts; the product name from src/brand.ts.
 */
import { brand } from "@/brand";
import { legal } from "@/legal";
import { PREMIUM_ANNUAL_EUR, PREMIUM_MONTHLY_EUR } from "@/lib/pricing";
import type { LegalDoc } from "../types";

const N = brand.name;
const op = `${legal.companyName}, registration number ${legal.regNo}, ${legal.address}`;
const eur = (v: number) => `€${v.toFixed(2)}`;

const privacy: LegalDoc = {
  title: "Privacy Policy",
  description: `How ${N} collects, uses and protects personal data.`,
  intro: `This policy explains what personal data ${N} processes when you use the ${N} apps and website, why we process it, who helps us, and the choices and rights you have. We wrote it to be readable for students and parents.`,
  sections: [
    {
      heading: "Who is responsible",
      body: [
        `The controller of personal data processed through ${N} accounts (the mobile apps and the web app) is ${op}. You can contact us about privacy at ${legal.email}.`,
        `For this marketing website, the same operator is responsible. The website itself only uses a language cookie (see the Cookie Policy).`,
      ],
    },
    {
      heading: "What data we process",
      body: ["We only process what is needed for the features you use:"],
      list: [
        "Account data: email address, display name, password hash or sign-in provider ID, language, school year and age confirmation.",
        "School data you enter or import: homework, tests, subjects, timetable, notes and reminders. You add this yourself, by typing it or by importing a screenshot, copied text, a PDF or a calendar file.",
        "Calendar data: events from a calendar file you import, or from Google Calendar or Outlook if you connect them (we store the access tokens needed for sync, and only the events needed to show your schedule).",
        "AI processing data: the text or image you send to an AI feature (for example a screenshot import or an assistant message) and the result.",
        "Device data: push-notification tokens, device type, operating system and app version.",
        "Usage data: basic events needed to run and improve the service (for example that an import succeeded or failed), error reports and security logs.",
        "Subscription data: whether you have Premium, the plan and renewal date. Card details are handled by payment providers and never reach our servers.",
      ],
    },
    {
      heading: "Why we process it and on what legal basis",
      list: [
        "To provide the service you signed up for: your account, schedule, reminders, widgets, sync and the features you ask for (performance of a contract, GDPR Art. 6(1)(b)).",
        "To run AI features you choose to use, such as reading a screenshot (performance of a contract; you decide what to send).",
        "To send notifications you turned on (consent, which you can withdraw in your device or app settings).",
        "To keep the service secure, prevent abuse and fix errors (legitimate interests, Art. 6(1)(f)).",
        "To handle payments, invoices and legal requests (legal obligation, Art. 6(1)(c)).",
      ],
      after: ["We do not sell personal data and we do not use it for advertising or for profiling with legal or similar effects."],
    },
    {
      heading: "Children and parental consent",
      body: [
        `${N} is designed for students. In Latvia the age of digital consent is 13: students aged 13 and older can agree to the service themselves. If you are younger than 13, a parent or guardian must give consent before you use ${N}, and we may ask them to confirm it.`,
        "If you live in another country, the age of digital consent there applies. Payments by anyone under 18 should be made with a parent's or guardian's permission.",
        "If you believe a child under 13 is using the service without consent, contact us and we will delete the account.",
      ],
    },
    {
      heading: "AI features and data minimisation",
      body: [
        "AI features only receive the content needed for the request you make, without your email address or account ID. Imported screenshots are deleted after processing by default; you can choose to keep an import attached to its tasks.",
        "AI results are suggestions. You review imported tasks before they are saved, and teacher instructions you import are kept as you entered them.",
      ],
    },
    {
      heading: "Service providers (processors)",
      body: ["We use these providers, which process data on our behalf under data processing agreements:"],
      list: [
        "Supabase: database, authentication and private file storage, hosted in the EU (Ireland).",
        "Vercel: hosting of the website and web app.",
        "OpenAI: AI features (screenshot and text import, assistant, study help), with data minimisation as described above.",
        "Expo: delivery of push notifications to the mobile apps.",
        "Stripe and RevenueCat: payments and subscriptions, once paid plans are enabled. Apple and Google process store purchases under their own terms.",
        "Sentry: error monitoring, if enabled.",
      ],
    },
    {
      heading: "International transfers",
      body: [
        "Some providers are based outside the European Economic Area, or may access data from there. When data is transferred outside the EEA, we rely on safeguards such as the European Commission's Standard Contractual Clauses (and, where applicable, the EU–US Data Privacy Framework).",
      ],
    },
    {
      heading: "How long we keep data",
      list: [
        "Account and school data: while your account is active. When you delete your account, it is removed from active systems straight away and from backups within 30 days.",
        "Imported screenshots: deleted after processing by default.",
        "Security logs and error reports: up to 90 days, unless needed to investigate an incident.",
        "Payment and invoice records: as long as accounting law requires.",
      ],
    },
    {
      heading: "Your rights and how to use them",
      body: [
        "You have the right to access, correct, export and delete your data, to restrict or object to processing, and to withdraw consent at any time.",
        `In the app: Settings → Account → Export data downloads a copy of your data, and Settings → Account → Delete account deletes it. For anything else, email ${legal.email}. We reply within one month.`,
        `You also have the right to complain to a supervisory authority. In Latvia this is the ${legal.authority.name.en}, ${legal.authority.url}.`,
      ],
    },
    {
      heading: "Security",
      body: [
        "Data is encrypted in transit (HTTPS/TLS). Files are kept in private storage and shared only through short-lived links. Row-level access control in the database means each account can only reach its own data, and server keys are never shipped to apps or browsers.",
        "No system is perfectly secure, and we do not hold security certifications. If a personal data breach happens, we will notify the authority and affected users when the law requires it.",
      ],
    },
    {
      heading: "School systems",
      body: [
        `${N} is not affiliated with E-klase or any other school system and never asks for your E-klase username or password. Automatic E-klase sync does not exist yet; if it is added, it will only work with official authorisation and your consent.`,
      ],
    },
    {
      heading: "Changes",
      body: ["We will update this policy as the service develops and tell you about significant changes in the app before they take effect."],
    },
  ],
};

const terms: LegalDoc = {
  title: "Terms of Service",
  description: `The rules for using ${N}.`,
  intro: `These terms are an agreement between you and ${legal.companyName} (“we”) about using the ${N} apps and website. Please read them with the Privacy Policy.`,
  sections: [
    {
      heading: "Who can use the service",
      body: [
        `${N} is for students. You may create an account if you are 13 or older, or younger than 13 with a parent's or guardian's consent. If you are under 18, please make sure a parent or guardian agrees to these terms with you.`,
      ],
    },
    {
      heading: "Your account",
      body: [
        "Keep your sign-in details safe and tell us if you think someone else has used your account. You are responsible for activity on your account.",
      ],
    },
    {
      heading: "Your content",
      body: [
        "Homework, notes, imports and other content you add stay yours. You allow us to store and process it only to provide the service to you. Only import material you are allowed to use, and avoid importing other people's personal data.",
      ],
    },
    {
      heading: "Acceptable use",
      body: ["You agree not to:"],
      list: [
        "break the law or your school's rules using the service;",
        "try to access other people's accounts or our systems without permission;",
        "disrupt, overload or reverse-engineer the service, or scrape it with automated tools;",
        "use the AI features to create harmful content or to submit work that isn't yours.",
      ],
    },
    {
      heading: "AI features",
      body: [
        "AI results can be wrong or incomplete. Check important information, such as deadlines and test topics, with your teacher or school. Free and Premium plans have usage limits, shown in the app.",
      ],
    },
    {
      heading: "E-klase and other services",
      body: [
        `${N} is independent and is not affiliated with, endorsed by or connected to E-klase. We never ask for your E-klase password. Automatic E-klase sync does not exist yet. Calendars and other services you connect are governed by their own terms.`,
      ],
    },
    {
      heading: "Premium",
      body: ["Paid plans are covered by the Subscription Terms, which form part of these terms."],
    },
    {
      heading: "Availability and changes",
      body: [
        "We work to keep the service available and accurate, but it may sometimes be interrupted or change. We will tell you in advance about changes that significantly affect you.",
      ],
    },
    {
      heading: "Ending the agreement",
      body: [
        "You can stop using the service and delete your account at any time. We may suspend or close accounts that seriously or repeatedly break these terms; where possible we will warn you first and explain why.",
      ],
    },
    {
      heading: "Liability",
      body: [
        "To the extent the law allows, we are not liable for indirect losses, such as a missed deadline or a lower grade. Nothing in these terms limits liability that cannot be limited by law, or your rights as a consumer.",
      ],
    },
    {
      heading: "Law and disputes",
      body: [
        `These terms are governed by the laws of the Republic of Latvia, without removing the mandatory consumer protections of the country where you live. Contact us first at ${legal.email}; consumers in Latvia can also turn to the Consumer Rights Protection Centre (PTAC).`,
      ],
    },
    { heading: "Operator", body: [op, legal.email] },
  ],
};

const cookies: LegalDoc = {
  title: "Cookie Policy",
  description: `Which cookies ${N} uses and why.`,
  intro: "This page lists the cookies and similar storage the website and web app actually use.",
  sections: [
    {
      heading: "Website",
      body: ["The marketing website uses one cookie, which is strictly necessary for the language you chose:"],
      list: [
        `${brand.slug}-locale: remembers English or Latvian. Kept for 12 months. (Cookies with older names, ${brand.legacySlugs.map((s) => `${s}-locale`).join(" and ")}, may be read once and then replaced.)`,
      ],
    },
    {
      heading: "Web app",
      body: ["When you sign in to the web app, it uses essential cookies or local storage only:"],
      list: [
        "Authentication session (Supabase): keeps you signed in securely. Removed when you sign out or the session expires.",
        `${brand.slug}-locale: your language choice.`,
      ],
    },
    {
      heading: "What we don't use",
      body: [
        "No advertising cookies, no cross-site tracking and no third-party analytics cookies. If we ever add optional analytics, we will ask for consent first and update this page.",
      ],
    },
    {
      heading: "Managing cookies",
      body: [
        "You can delete or block cookies in your browser. Blocking the session cookie stops you staying signed in to the web app; blocking the language cookie means the site picks a language from your browser settings each visit.",
      ],
    },
  ],
};

const subscriptionTerms: LegalDoc = {
  title: "Subscription Terms",
  description: `How ${N} Premium billing, renewal, cancellation and refunds work.`,
  intro: `These terms apply to paid ${N} Premium subscriptions. The Free plan needs no payment.`,
  sections: [
    {
      heading: "Plans and prices",
      body: [
        `Premium costs ${eur(PREMIUM_MONTHLY_EUR)} per month or ${eur(PREMIUM_ANNUAL_EUR)} per year. Prices are in euros; any taxes are shown before you pay. Premium includes home-screen widgets, higher AI limits (for example 150 assistant messages a day and 100 AI imports a month), study help and planning up to 4 weeks ahead. Premium is not unlimited; current limits are shown in the app.`,
      ],
    },
    {
      heading: "Where you buy",
      body: [
        "You can subscribe in the iPhone or Android app (billed by Apple or Google) or on the web (billed by our payment provider). The place you buy decides how billing, cancellation and refunds work.",
      ],
    },
    {
      heading: "Renewal",
      body: [
        "Subscriptions renew automatically at the end of each period until you cancel. We will tell you in advance about price changes, and you can cancel before the new price applies.",
      ],
    },
    {
      heading: "Cancelling",
      list: [
        "App Store: Settings → your name → Subscriptions on your iPhone.",
        "Google Play: Play Store → profile → Payments & subscriptions → Subscriptions.",
        "Web: Settings → Subscription in the web app.",
      ],
      after: [
        "Premium stays active until the end of the period you paid for; then your account moves to Free and your data stays. Deleting your account does not cancel a store subscription.",
      ],
    },
    {
      heading: "Your 14-day right of withdrawal (EU)",
      body: [
        "If you are a consumer in the EU and buy on the web, you can withdraw from the contract within 14 days of purchase without giving a reason.",
        "Premium is a digital service that starts straight away. When you subscribe, we ask you to agree that it starts immediately. If you then withdraw within 14 days, we refund the price minus a proportionate amount for the days you already used.",
        `To withdraw, use Settings → Subscription in the web app or email ${legal.email}.`,
      ],
    },
    {
      heading: "Refunds for store purchases",
      body: [
        "Purchases made through the App Store or Google Play are refunded under Apple's or Google's rules, which also cover the EU withdrawal right for those purchases. Request a refund through the store; we cannot issue refunds for store payments ourselves.",
      ],
    },
    {
      heading: "Under 18",
      body: ["If you are under 18, please ask a parent or guardian before buying a subscription."],
    },
    { heading: "Seller", body: [op, legal.email] },
  ],
};

const accountDeletion: LegalDoc = {
  title: "Account Deletion",
  description: `How to delete your ${N} account and what happens to your data.`,
  intro: "You can delete your account at any time, in the app or by email. This page explains how and what happens next.",
  sections: [
    {
      heading: "Delete in the app",
      list: [
        "Open Settings and choose Account.",
        "Optionally choose Export data first to download a copy.",
        "Choose Delete account and confirm. You may be asked to sign in again.",
      ],
      after: ["The same steps work in the web app."],
    },
    {
      heading: "If you can't sign in",
      body: [
        `Email ${legal.email} from the address linked to your account. We verify the request and delete the account within one month, usually much sooner.`,
      ],
    },
    {
      heading: "What is deleted",
      body: [
        "Your profile, homework, tests, timetable, calendar events, imports, notes, reminders, flashcards, AI history and device tokens. Connected calendars are disconnected and their access tokens removed.",
      ],
    },
    {
      heading: "When",
      body: ["Immediately from active systems; from encrypted backups within 30 days as they rotate."],
    },
    {
      heading: "What we may keep",
      body: [
        "Payment and invoice records that accounting law requires, and limited security logs needed to prevent abuse. They are not used for anything else.",
      ],
    },
    {
      heading: "Subscriptions",
      body: [
        "Deleting your account does not cancel App Store or Google Play billing. Cancel the subscription in your store settings as well.",
      ],
    },
  ],
};

export const legalEn = { privacy, terms, cookies, subscriptionTerms, accountDeletion };
