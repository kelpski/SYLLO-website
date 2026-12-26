/** @jsxImportSource react */
// The pragma keeps the standard React JSX runtime when this file is rendered from Playwright tests.
import { Star } from "lucide-react";
import type { Review } from "@/content/reviews";
import { fill } from "@/lib/format";
import type { Messages } from "@/messages/en";

/** Renders nothing at all when there are no (publishable) reviews. */
export function Reviews({
  reviews,
  t,
  locale,
  headingLevel = 2,
}: {
  reviews: readonly Review[];
  t: Messages["reviews"];
  locale: string;
  headingLevel?: 1 | 2;
}) {
  if (!reviews.length) return null;
  const Heading = headingLevel === 1 ? "h1" : "h2";
  // Reviews in the visitor's language first, then the rest.
  const ordered = [...reviews].sort((a, b) => Number(b.locale === locale) - Number(a.locale === locale));
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-24 sm:py-32" data-testid="reviews-section">
      <div className="container-page">
        <Heading
          id="reviews-title"
          className="max-w-[18ch] text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] font-semibold tracking-[var(--text-h2--letter-spacing)] text-balance"
        >
          {t.title}
        </Heading>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ordered.map((r) => (
            <li key={`${r.name}-${r.date}`} className="surface flex flex-col rounded-[20px] p-6">
              <p className="flex gap-0.5 text-amber" aria-label={fill(t.ratingLabel, { rating: r.rating })} role="img">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={`star-${i + 1}`} size={16} aria-hidden fill={i < r.rating ? "currentColor" : "none"} />
                ))}
              </p>
              <blockquote lang={r.locale} className="mt-4 flex-1 text-[1rem] leading-relaxed text-ink">
                “{r.quote}”
              </blockquote>
              <p className="mt-5 text-[0.875rem] font-[560] text-ink">{r.name}</p>
              <p className="text-[0.8125rem] text-ink-3" lang={r.locale}>
                {r.role}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
