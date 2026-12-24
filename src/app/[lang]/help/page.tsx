import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { getMessages, hasLocale, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/help">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang).pages.help;
  return pageMetadata(lang, "/help", t.title, t.description);
}

export default async function HelpPage({ params }: PageProps<"/[lang]/help">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const m = getMessages(lang);
  const t = m.pages.help;
  return (
    <PageShell title={t.title} lead={t.lead}>
      <h2 className="sr-only">{t.articlesTitle}</h2>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {t.articles.map((a) => (
          <li key={a.slug}>
            <Link
              href={localePath(lang, `/help/${a.slug}`)}
              className="surface flex h-full flex-col rounded-[20px] p-6 transition-colors hover:border-indigo/50"
            >
              <span className="text-[1.125rem] font-semibold tracking-[-0.015em] text-ink">{a.title}</span>
              <span className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-2">{a.summary}</span>
              <span className="mt-5 text-[0.875rem] font-[540] text-lavender">{m.common.readMore}</span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
