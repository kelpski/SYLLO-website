/**
 * Brand identity — the ONE place to change the product name.
 *
 * The product is going to be renamed. Every visible brand string on the site (pages,
 * messages, metadata, Open Graph image, JSON-LD, legal pages) reads from here, so a rename
 * is a change to this file (plus the logo artwork in components/Logo.tsx and app/icon.svg
 * if the mark changes too).
 */
export const brand = {
  /** Product name as shown to people. Pronounced "ZER-lo" — like "zero", as in zero missed homework. */
  name: "Zerrlo",
  /** Lowercase identifier used for cookies/storage keys (e.g. "zerrlo-locale"). */
  slug: "zerrlo",
  /** Slugs used before a rename; their cookies/storage keys are still read as a fallback. */
  legacySlugs: ["syllo"],
  /** Short brand line used in titles, footer and OG image. */
  tagline: { en: "Zero missed homework.", lv: "Neviena nokavēta mājasdarba." },
  /** Public domain once registered; used only for display, URLs come from env. */
  domain: "zerrlo.com",
} as const;

export type Brand = typeof brand;
