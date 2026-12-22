"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import type { Locale } from "@/lib/i18n";
import { switchLocalePath } from "@/lib/i18n";
import type { Messages } from "@/messages/en";

type NavKey = "features" | "how" | "ai" | "pricing" | "faq";
const ITEMS: Array<{ key: NavKey; href: string }> = [
  { key: "features", href: "#features" },
  { key: "how", href: "#how" },
  { key: "ai", href: "#ai" },
  { key: "pricing", href: "#pricing" },
  { key: "faq", href: "#faq" },
];

interface NavProps {
  locale: Locale;
  t: Messages["nav"];
  languageNames: Messages["languageNames"];
  signInHref: string;
  signUpHref: string;
}

export function Nav({ locale, t, languageNames, signInHref, signUpHref }: NavProps) {
  const pathname = usePathname() ?? `/${locale}`;
  // On the home page anchors are in-page; elsewhere they point back to the home page.
  const isHome = pathname.replace(/\/$/, "") === `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavKey | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section: whichever [data-nav] section crosses a thin line 35% down the viewport.
  useEffect(() => {
    if (!isHome) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    if (!sections.length) return;
    const visible = new Map<Element, NavKey>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const key = (entry.target as HTMLElement).dataset.nav as NavKey | undefined;
          if (entry.isIntersecting && key) visible.set(entry.target, key);
          else visible.delete(entry.target);
        }
        const first = sections.find((s) => visible.has(s));
        setActive(first ? (visible.get(first) ?? null) : null);
      },
      { rootMargin: "-35% 0px -64% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  // Mobile menu: Escape closes, focus moves into the panel, page doesn't scroll behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const otherLocale: Locale = locale === "en" ? "lv" : "en";
  const switchHref = switchLocalePath(pathname, otherLocale);
  const hrefFor = (hash: string) => (isHome ? hash : `/${locale}${hash}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav
        aria-label={t.primary}
        className={`flex w-full items-center justify-between gap-4 rounded-full transition-all duration-300 ease-out ${
          scrolled || open
            ? "glass max-w-[1080px] py-2 pr-2 pl-5 shadow-[0_12px_40px_-16px_rgb(0_0_0/0.6)]"
            : "max-w-[1240px] border border-transparent py-3 pr-3 pl-5"
        }`}
      >
        <Link href={`/${locale}`} aria-label={t.home} className="shrink-0 rounded-full">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {ITEMS.map((item) => {
            const isActive = active === item.key;
            return (
              <li key={item.key}>
                <a
                  href={hrefFor(item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.875rem] font-[520] transition-colors ${
                    isActive ? "text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <span aria-hidden className="absolute inset-0 rounded-full bg-white/[0.07]" />
                  )}
                  <span className="relative">{t[item.key]}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href={switchHref}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={`${t.language}: ${languageNames[otherLocale]}`}
            className="hidden h-9 items-center rounded-full px-3 text-[0.8125rem] font-semibold text-ink-2 uppercase transition-colors hover:text-ink sm:inline-flex"
          >
            {otherLocale}
          </Link>
          <a
            href={signInHref}
            className="hidden h-9 items-center rounded-full px-3.5 text-[0.875rem] font-[520] text-ink-2 transition-colors hover:text-ink sm:inline-flex"
          >
            {t.signIn}
          </a>
          <a href={signUpHref} className="btn btn-primary btn-sm">
            {t.getStarted}
          </a>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-ink-2 hover:text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          ref={panel}
          className="fixed inset-x-3 top-[4.75rem] rounded-[24px] border border-line bg-[#101629]/[0.97] p-3 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col">
            {ITEMS.map((item) => (
              <li key={item.key}>
                <a
                  href={hrefFor(item.href)}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.key ? "location" : undefined}
                  className={`flex items-center justify-between rounded-[14px] px-4 py-3.5 text-[1.0625rem] font-[520] ${
                    active === item.key ? "bg-white/[0.06] text-ink" : "text-ink-2"
                  }`}
                >
                  {t[item.key]}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-2 border-t border-line px-1 pt-3">
            <a href={signInHref} className="btn btn-secondary btn-sm flex-1">
              {t.signIn}
            </a>
            <Link
              href={switchHref}
              hrefLang={otherLocale}
              lang={otherLocale}
              onClick={() => setOpen(false)}
              className="btn btn-secondary btn-sm"
            >
              {languageNames[otherLocale]}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
