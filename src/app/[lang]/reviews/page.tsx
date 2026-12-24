import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reviews } from "@/components/sections/Reviews";
import { publishableReviews } from "@/content/reviews";
import { getMessages, hasLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

/** The page only exists once there are real, consented reviews. */
export function generateStaticParams() {
  return publishableReviews().length ? locales.map((lang) => ({ lang })) : [];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/reviews">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang) || !publishableReviews().length) return {};
  const t = getMessages(lang).reviews;
  return pageMetadata(lang, "/reviews", t.pageTitle, t.description);
}

export default async function ReviewsPage({ params }: PageProps<"/[lang]/reviews">) {
  const { lang } = await params;
  const list = publishableReviews();
  if (!hasLocale(lang) || !list.length) notFound();
  const t = getMessages(lang).reviews;
  return (
    <div className="pt-16">
      <Reviews reviews={list} t={t} locale={lang} headingLevel={1} />
    </div>
  );
}
