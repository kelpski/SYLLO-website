# Werloo — marketing website

The public website for **Werloo** (say "WER-loo"), a school app for students. *Your school week, in one place.*

This repository is deployed independently from the product monorepo (`SYLLO-app`, which holds the
web app, mobile app, API and database). The site links into the web app for sign-up and sign-in.

## Stack

- Next.js 16 (App Router, React 19, TypeScript 5.9 strict), statically generated
- Tailwind CSS v4 (tokens in `@theme`, see `src/app/globals.css`)
- Motion (`motion/react`) for scroll-linked storytelling and interaction feedback
- lucide-react icons, Geist font via `next/font` (the `geist` package)
- Playwright for smoke tests

GSAP was considered for the scroll story but is not needed: Motion's `useScroll` covers the sticky,
scroll-linked sections without scroll hijacking.

## Getting started

```bash
pnpm install
cp .env.example .env.local   # optional, every variable has a safe default
pnpm dev                     # http://localhost:3100 (the web app uses :3000)
```

| Script            | What it does                                            |
| ----------------- | ------------------------------------------------------- |
| `pnpm dev`        | Development server on port 3100                          |
| `pnpm build`      | Production build (all pages are prerendered)             |
| `pnpm start`      | Serve the production build on port 3100                  |
| `pnpm lint`       | ESLint (`eslint-config-next` core-web-vitals + TS)       |
| `pnpm typecheck`  | `next typegen && tsc --noEmit`                           |
| `pnpm test:e2e`   | Playwright smoke tests (starts `pnpm start` if needed)   |

Run `pnpm build` before `pnpm test:e2e`. To test a deployed site, set `BASE_URL`. To use a specific
Chromium binary, set `CHROMIUM_PATH`.

## Environment variables

All variables are public (`NEXT_PUBLIC_*`) and only build links. Never put secrets here.

| Variable                       | Default                  | Used for                                                    |
| ------------------------------ | ------------------------ | ----------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | `http://localhost:3100`  | Canonical URLs, hreflang, sitemap, Open Graph               |
| `NEXT_PUBLIC_APP_URL`          | `http://localhost:3000`  | "Get started" → `/sign-up`, "Sign in" → `/sign-in`, "Open web app" |
| `NEXT_PUBLIC_CONTACT_EMAIL`    | empty                    | `/contact`. Empty shows an honest "not published yet" state |
| `NEXT_PUBLIC_APP_STORE_URL`    | empty                    | App Store button. Empty renders a disabled "Coming soon"    |
| `NEXT_PUBLIC_PLAY_STORE_URL`   | empty                    | Google Play button. Empty renders a disabled "Coming soon"  |
| `NEXT_PUBLIC_SOCIAL_INSTAGRAM` / `_TIKTOK` / `_YOUTUBE` / `_LINKEDIN` / `_X` | empty | Footer social links, each shown only when set |

## Structure

```
src/
  app/
    [lang]/              Every page lives under /en or /lv
      layout.tsx         Root layout: <html lang>, nav, footer, metadata
      page.tsx           Home page (all sections + SoftwareApplication & FAQPage JSON-LD)
      opengraph-image.tsx  Localised OG image (next/og)
      about, contact, help, help/[slug], privacy, terms, cookies,
      subscription-terms, account-deletion, not-found, [...rest]
    icon.svg, sitemap.ts, robots.ts, globals.css
  proxy.ts               Locale redirect: cookie > Accept-Language > en
  components/
    sections/            Hero, Problem (scroll stories), HowItWorks, Integrations,
                         Privacy, Pricing, Faq, FinalCta
    demos/               Interactive demos (planner, assistant, widgets, study tools,
                         devices), code-split via demos/lazy.tsx
    mockups/             CSS-drawn phone frame + mobile dashboard
  lib/
    planner.ts           Deterministic study scheduler used by the planner demo
    demo-week.ts         Fictional timetable/tasks for the demo
    pricing.ts           Prices + derived saving percentage
    i18n.ts, seo.ts, env.ts, format.ts
  messages/en.ts, lv.ts  ALL copy. lv.ts is typed against en.ts, so keys must match
  design-tokens.ts       Mirrors SYLLO-app/packages/design-tokens (keep in sync)
tests/smoke.spec.ts
```

### Copy and translations

Every user-facing string lives in `src/messages/en.ts` and `src/messages/lv.ts`. `lv` is typed as
`Messages` (the shape of `en`), so a missing or extra key fails `tsc`. Latvian copy uses the informal
"tu" form, which suits the 13–19 audience.

### Page structure

Hero (dashboard + home-screen widget), How it works (screenshot import, calendars, everything in
one place), Widgets (Premium; next test / homework for tomorrow / today, sizes and light/dark),
Pricing (Free vs Premium, saving computed in `lib/pricing.ts`), FAQ, final CTA. All demo content is
fictional. Automatic E-klase sync does not exist yet and the copy says so.

### Brand name (rename in one place)

The product name, slug, tagline and domain live in `src/brand.ts`. Messages, metadata, the OG image,
JSON-LD, legal pages, the locale cookie name (`<slug>-locale`) and `scripts/build-pages.sh` all read
from it. A rename = edit `brand.ts` (and the logo artwork in `components/Logo.tsx` / `app/icon.svg`
if the mark changes). The old `syllo-locale` cookie is still read as a fallback (`brand.legacySlugs`).
Brand source artwork lives in `SYLLO-app/packages/design-tokens/brand/werloo-*.svg`.

### Reviews (hidden until real)

Reviews live in `src/content/reviews.ts`. The list ships **empty**, and while it is empty the
homepage section, the `/reviews` page (404), its footer link, its sitemap entry and the
AggregateRating JSON-LD are all left out.

To add a review:

1. It must be a **real** review from a real user. Never invent, "improve" or sample reviews.
2. Get the reviewer's **written consent** to publish their words with the exact name and role shown
   (for reviewers under 16, also a parent's or guardian's consent). Keep the consent record (email or
   form) outside this repository.
3. Add an entry: `name` (as approved, e.g. "Elīna K."), `role` (e.g. "11th grade student, Riga"),
   `quote` (as written), `rating` 1–5, `date` (ISO), `locale` ("en" or "lv") and `consent: true`.
4. Rebuild. The section, page, link, sitemap entry and rating appear automatically.

`tests/fixtures/reviews.ts` is a test-only fixture; never copy it into `src/`.

### Legal pages and operator details

Legal texts are in `src/messages/legal/{en,lv}.ts` (drafts pending legal review). The operator's
company name, registration number, address and contact email come from `src/legal.ts`, which still
holds visible `[… — to be added]` placeholders. Fill them in (and set `NEXT_PUBLIC_CONTACT_EMAIL`)
before launch, then have the texts reviewed by a lawyer.

### Brand kit

`public/brand/` holds the logo, mark, app icon, social banners and thumbnails (PNG) plus the source
SVGs, listed on the `/brand` press-kit page (linked from the footer). Regenerate the PNGs with
`node scripts/generate-brand.mjs` after changing the artwork or the slogan in `src/brand.ts`.

### Accessibility and motion

Scroll stories use sticky sections and scroll-linked progress, never scroll hijacking. With
`prefers-reduced-motion: reduce`, they render their final, organised state without sticky tracks,
and transitions are disabled. Tabs, radio groups and the FAQ accordion use proper ARIA roles and
keyboard support. A skip link sits at the top of every page.

## Legal pages

Privacy, Terms, Cookies, Subscription terms and Account deletion are **drafts pending legal review**
and say so on the page. Before launch, add the legal entity details, confirm the processor list
(Supabase, OpenAI, Stripe, RevenueCat, Apple/Google, Vercel, Sentry) and retention periods, and have
them reviewed.

## Deployment (GitHub Pages)

The site is live at https://kelpski.github.io/werloo-website/ (after the repository rename), served from the `gh-pages` branch.
To publish a new version, build the static copy and push it to that branch:

```bash
NEXT_PUBLIC_APP_URL=https://werloo.vercel.app PAGES_BASE_PATH=/werloo-website SITE_URL=https://kelpski.github.io/werloo-website bash scripts/build-pages.sh
```

The output lands in `out-pages/`. In this static mode the language redirect runs in the
browser and custom response headers are not sent (GitHub Pages cannot send them).

## Discord change log

`.github/workflows/discord-log.yml` posts a short summary of every push (except `gh-pages`)
to Discord. The webhook link lives in the `DISCORD_WEBHOOK_URL` repository secret, never in code.

## Deployment (Vercel)

1. Import this repository in Vercel. The framework preset is Next.js and the install command is `pnpm install`.
2. Set `NEXT_PUBLIC_SITE_URL` (for example `https://werloo.com`) and `NEXT_PUBLIC_APP_URL`
   (for example `https://app.werloo.com`), plus any optional variables above.
3. Deploy. All pages are static; `proxy.ts` runs at the edge to pick the language for `/` and
   other paths without a locale.

Any host that runs `next start` (Node 20.9+) works too.

## Assumptions

- `/` redirects by saved language cookie, then `Accept-Language`, then English.
- The Free/Premium feature split on the pricing section is a proposal. Entitlements are enforced in
  `SYLLO-app`; update the copy if they change. Premium is never described as unlimited.
- The year in the footer is computed at build time.
