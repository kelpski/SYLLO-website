import Link from "next/link";
import { Logo } from "./Logo";
import { LanguageLinks } from "./LanguageLinks";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { socialLinks } from "@/lib/env";
import { fill } from "@/lib/format";
import { publishableReviews } from "@/content/reviews";
import type { Messages } from "@/messages/en";

export function Footer({ locale, m }: { locale: Locale; m: Messages }) {
  const t = m.footer;
  const p = (path: string) => localePath(locale, path);
  const columns: Array<{ title: string; links: Array<{ href: string; label: string }> }> = [
    {
      title: t.product,
      links: [
        { href: p("/"), label: t.links.product },
        { href: p("/#widgets"), label: t.links.widgets },
        { href: p("/#pricing"), label: t.links.pricing },
        // Shown only once real reviews exist.
        ...(publishableReviews().length ? [{ href: p("/reviews"), label: m.reviews.footerLink }] : []),
      ],
    },
    {
      title: t.company,
      links: [
        { href: p("/about"), label: t.links.about },
        { href: p("/contact"), label: t.links.contact },
        { href: p("/brand"), label: t.links.press },
      ],
    },
    {
      title: t.support,
      links: [
        { href: p("/help"), label: t.links.help },
        { href: p("/account-deletion"), label: t.links.deletion },
      ],
    },
    {
      title: t.legal,
      links: [
        { href: p("/privacy"), label: t.links.privacy },
        { href: p("/terms"), label: t.links.terms },
        { href: p("/cookies"), label: t.links.cookies },
        { href: p("/subscription-terms"), label: t.links.subscription },
      ],
    },
  ];

  return (
    <footer className="border-t border-line/70 bg-[#090d1a]" data-testid="site-footer">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.1fr_2fr]">
        <div className="flex flex-col gap-5">
          <Link href={p("/")} aria-label={m.nav.home} className="w-fit rounded-full">
            <Logo />
          </Link>
          <p className="max-w-[30ch] text-[0.9375rem] text-ink-2">{t.tagline}</p>
          <div>
            <p className="mb-2 text-[0.8125rem] text-ink-3">{t.language}</p>
            <LanguageLinks locale={locale} names={m.languageNames} />
          </div>
          {socialLinks.length > 0 && (
            <div>
              <p className="mb-2 text-[0.8125rem] text-ink-3">{t.social}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {socialLinks.map((s) => (
                  <li key={s.key}>
                    <a href={s.url} rel="me noopener" target="_blank" className="text-[0.875rem] text-ink-2 hover:text-ink">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <nav aria-label={t.legal} className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[0.8125rem] font-[560] text-ink">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[0.875rem] text-ink-2 transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-line/60 py-6 text-[0.8125rem] text-ink-3 sm:flex-row sm:justify-between">
        <p>{fill(t.rights, { year: new Date().getFullYear() })}</p>
        <p>{t.demoNote}</p>
      </div>
    </footer>
  );
}
