import { brand } from "@/brand";
import { en, type Messages } from "@/messages/en";
import { lv } from "@/messages/lv";

export const locales = ["en", "lv"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = `${brand.slug}-locale`;
/** Cookie names from before the rebrand, still honoured so returning visitors keep their language. */
export const LEGACY_LOCALE_COOKIES = brand.legacySlugs.map((slug) => `${slug}-locale`);

const catalogues: Record<Locale, Messages> = { en, lv };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getMessages(locale: Locale): Messages {
  return catalogues[locale];
}

/** Build a locale-prefixed path: localePath("lv", "/privacy") -> "/lv/privacy". */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Swap the locale prefix of a pathname, keeping the rest of the path. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  if (parts[1] && hasLocale(parts[1])) {
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }
  return localePath(target, pathname);
}

/**
 * Pick a supported locale from an Accept-Language header, honouring q-values.
 * Returns `null` when nothing matches.
 */
export function matchAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;
  const ranked = header
    .split(",")
    .map((part, index) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const quality = q ? Number.parseFloat(q.slice(2)) : 1;
      return { tag: tag.toLowerCase(), quality: Number.isFinite(quality) ? quality : 0, index };
    })
    .filter((entry) => entry.tag && entry.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0] ?? "";
    if (hasLocale(base)) return base;
  }
  return null;
}

export const htmlLang: Record<Locale, string> = { en: "en", lv: "lv" };
export const ogLocale: Record<Locale, string> = { en: "en_GB", lv: "lv_LV" };
