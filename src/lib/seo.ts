import type { Metadata } from "next";
import { brand } from "@/brand";
import { siteUrl } from "./env";
import { locales, ogLocale, type Locale } from "./i18n";
import { getMessages } from "./i18n";

/** Canonical + hreflang alternates for a locale-prefixed path ("/" for home). */
export function alternatesFor(locale: Locale, path = "/") {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${siteUrl}/${l}${suffix}`;
  languages["x-default"] = `${siteUrl}/en${suffix}`;
  return { canonical: `${siteUrl}/${locale}${suffix}`, languages };
}

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string | null,
  description: string,
): Metadata {
  const m = getMessages(locale);
  const fullTitle = title ? `${title} — ${brand.name}` : m.meta.title;
  return {
    title: title ? { absolute: fullTitle } : { absolute: m.meta.title },
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      siteName: brand.name,
      title: fullTitle,
      description,
      url: `${siteUrl}/${locale}${path === "/" ? "" : path}`,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
