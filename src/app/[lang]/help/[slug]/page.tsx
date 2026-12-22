import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { DocSections } from "@/components/LegalPage";
import { getMessages, hasLocale, localePath, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { en } from "@/messages/en";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => en.pages.help.articles.map((a) => ({ lang, slug: a.slug })));
}

function findArticle(lang: string, slug: string) {
  if (!hasLocale(lang)) return null;
  return getMessages(lang).pages.help.articles.find((a) => a.slug === slug) ?? null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/help/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const article = findArticle(lang, slug);
  if (!article || !hasLocale(lang)) return {};
  return pageMetadata(lang, `/help/${slug}`, article.title, article.summary);
}

export default async function HelpArticlePage({ params }: PageProps<"/[lang]/help/[slug]">) {
  const { lang, slug } = await params;
  const article = findArticle(lang, slug);
  if (!article || !hasLocale(lang)) notFound();
  const t = getMessages(lang).pages.help;
  return (
    <PageShell title={article.title} lead={article.summary} backHref={localePath(lang, "/help")} backLabel={t.backToHelp}>
      <DocSections sections={article.sections} />
    </PageShell>
  );
}
