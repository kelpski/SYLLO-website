import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { getMessages, hasLocale } from "@/lib/i18n";
import { links } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getMessages(lang);
  return pageMetadata(lang, "/", null, m.meta.description);
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const m = getMessages(lang);
  return (
    <>
      <Hero t={m.hero} phone={m.phone} signUpHref={links.signUp} />
      <div className="h-[100vh]" />
    </>
  );
}
