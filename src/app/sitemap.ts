import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";
import { locales } from "@/lib/i18n";
import { en } from "@/messages/en";
import { publishableReviews } from "@/content/reviews";

// Generated once at build time (also required for the static GitHub Pages export).
export const dynamic = "force-static";

const PATHS = [
  "",
  "/about",
  "/contact",
  "/help",
  ...en.pages.help.articles.map((a) => `/help/${a.slug}`),
  "/privacy",
  "/terms",
  "/cookies",
  "/subscription-terms",
  "/account-deletion",
  "/brand",
  ...(publishableReviews().length ? ["/reviews"] : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.5,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
      },
    })),
  );
}
