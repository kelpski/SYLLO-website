import type { Messages } from "@/messages/en";
import { links } from "@/lib/env";
import { LogoMark } from "@/components/Logo";

function StoreButton({ label, href, comingSoon }: { label: string; href: string | null; comingSoon: string }) {
  if (href) {
    return (
      <a href={href} className="btn btn-secondary" rel="noopener" target="_blank">
        {label}
      </a>
    );
  }
  return (
    <span
      role="link"
      aria-disabled="true"
      className="btn btn-secondary cursor-not-allowed opacity-60"
      title={comingSoon}
    >
      {label}
      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.6875rem] font-[560] text-ink-2">{comingSoon}</span>
    </span>
  );
}

export function FinalCta({ t }: { t: Messages["cta"] }) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden py-28 sm:py-40">
      <div className="atmosphere" />
      <div className="container-page relative flex flex-col items-center text-center">
        <LogoMark size={52} />
        <h2
          id="cta-title"
          className="mt-8 max-w-[16ch] text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] font-semibold tracking-[var(--text-h2--letter-spacing)] text-balance"
        >
          {t.title} <span className="text-ink-2">{t.subtitle}</span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={links.signUp} className="btn btn-primary">
            {t.getStarted}
          </a>
          <a href={links.webApp} className="btn btn-secondary">
            {t.openApp}
          </a>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-3" aria-label={t.storesLabel} role="group">
          <StoreButton label={t.appStore} href={links.appStore} comingSoon={t.comingSoon} />
          {/* The Android app exists; until its public store link is configured, say so honestly. */}
          <StoreButton label={t.playStore} href={links.playStore} comingSoon={t.linkSoon} />
        </div>
      </div>
    </section>
  );
}
