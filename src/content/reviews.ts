/**
 * Real user reviews shown on the website.
 *
 * RULES (do not break):
 * - Only real reviews from real users. Never add invented, paraphrased-into-praise or "sample" reviews.
 * - Each review needs the reviewer's WRITTEN consent to publish it with the exact name and role shown
 *   (for under-16s, also a parent's/guardian's consent). Keep the consent record outside the repo.
 * - Quote the review as written (fix only obvious typos, never change its meaning).
 *
 * While this list is empty, the reviews section, the /reviews page, its footer link, its sitemap
 * entry and the AggregateRating structured data are all left out of the site.
 */
export interface Review {
  /** As the person approved it, e.g. "Elīna K." */
  name: string;
  /** e.g. "11th grade student, Riga" — in the review's own language. */
  role: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** ISO date the review was given, e.g. "2027-02-14". */
  date: string;
  /** Language of the quote. */
  locale: "en" | "lv";
  /** Must be true: written consent to publish was obtained and recorded. */
  consent: true;
}

export const reviews: Review[] = [];

/** Reviews that may be published (consent recorded). */
export function publishableReviews(list: readonly Review[] = reviews): Review[] {
  return list.filter((r) => r.consent === true && r.quote.trim().length > 0);
}

export function averageRating(list: readonly Review[]): number {
  if (!list.length) return 0;
  return Math.round((list.reduce((sum, r) => sum + r.rating, 0) / list.length) * 10) / 10;
}
