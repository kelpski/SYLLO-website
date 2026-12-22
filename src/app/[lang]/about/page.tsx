import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { DocSections } from "@/components/LegalPage";
import { getMessages, hasLocale, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang).pages.about;
  return pageMetadata(lang, "/about", t.title, t.description);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getMessages(lang).pages.about;
  return (
    <PageShell title={t.title} lead={t.lead}>
      <DocSections sections={t.sections} />
      <Link href={localePath(lang, "/contact")} className="btn btn-secondary mt-12">
        {t.contactCta}
      </Link>
    </PageShell>
  );
}
