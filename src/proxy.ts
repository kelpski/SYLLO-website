import { NextResponse, type NextRequest } from "next/server";
import { LEGACY_LOCALE_COOKIES, LOCALE_COOKIE, defaultLocale, hasLocale, matchAcceptLanguage } from "@/lib/i18n";

/**
 * Locale routing. Every page lives under /en or /lv.
 * - Prefixed requests pass through and remember the locale in a cookie.
 * - Unprefixed requests redirect: saved cookie > Accept-Language > default (en).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";

  if (hasLocale(first)) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== first) {
      response.cookies.set(LOCALE_COOKIE, first, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  const saved =
    request.cookies.get(LOCALE_COOKIE)?.value ??
    LEGACY_LOCALE_COOKIES.map((name) => request.cookies.get(name)?.value).find(Boolean);
  const locale =
    (saved && hasLocale(saved) ? saved : null) ??
    matchAcceptLanguage(request.headers.get("accept-language")) ??
    defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Skip Next internals, metadata files and anything with a file extension.
    "/((?!_next|api|icon|apple-icon|opengraph-image|twitter-image|sitemap.xml|robots.txt|favicon.ico|.*\\..*).*)",
  ],
};
