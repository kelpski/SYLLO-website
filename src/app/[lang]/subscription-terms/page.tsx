import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import { getMessages, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/subscription-terms">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const doc = getMessages(lang).pages.legal.subscriptionTerms;
  return pageMetadata(lang, "/subscription-terms", doc.title, doc.description);
}

export default async function Page({ params }: PageProps<"/[lang]/subscription-terms">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const m = getMessages(lang);
  return <LegalPage doc={m.pages.legal.subscriptionTerms} common={m.common} />;
}
