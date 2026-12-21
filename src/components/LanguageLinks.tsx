"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, switchLocalePath, type Locale } from "@/lib/i18n";
import type { Messages } from "@/messages/en";

/** Language selector: links to the same page in each locale. */
export function LanguageLinks({ locale, names }: { locale: Locale; names: Messages["languageNames"] }) {
  const pathname = usePathname() ?? `/${locale}`;
  return (
    <ul className="segmented">
      {locales.map((l) => (
        <li key={l} className="contents">
          <Link
            href={switchLocalePath(pathname, l)}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? "true" : undefined}
            className={`rounded-full px-3.5 py-1.5 text-[0.8125rem] font-[520] transition-colors ${
              l === locale ? "bg-white/[0.08] text-ink" : "text-ink-2 hover:text-ink"
            }`}
          >
            {names[l]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
