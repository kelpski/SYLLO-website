import type { Metadata, Viewport } from "next";
import { brand } from "@/brand";
import { notFound } from "next/navigation";
import { GeistSans } from "geist/font/sans";
import "../globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { getMessages, hasLocale, htmlLang, locales } from "@/lib/i18n";
import { links, siteUrl } from "@/lib/env";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getMessages(lang);
  return {
    metadataBase: new URL(siteUrl),
    applicationName: brand.name,
    title: { default: m.meta.title, template: `%s — ${brand.name}` },
    description: m.meta.description,
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0B1020",
  colorScheme: "dark",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const m = getMessages(lang);

  return (
    <html lang={htmlLang[lang]} className={GeistSans.variable}>
      <body className="min-h-screen overflow-x-clip">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-indigo px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {m.nav.skip}
        </a>
        <Nav
          locale={lang}
          t={m.nav}
          languageNames={m.languageNames}
          signInHref={links.signIn}
          signUpHref={links.signUp}
        />
        <main id="main">{children}</main>
        <Footer locale={lang} m={m} />
      </body>
    </html>
  );
}
