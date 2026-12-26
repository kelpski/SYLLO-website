"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import type { Messages } from "@/messages/en";
import {
  PREMIUM_ANNUAL_EUR,
  PREMIUM_MONTHLY_EUR,
  annualPerMonth,
  annualSavingPercent,
  formatEur,
  type BillingPeriod,
} from "@/lib/pricing";
import { fill } from "@/lib/format";
import { radioKeyDown } from "@/lib/radio-keys";

const PERIODS: readonly BillingPeriod[] = ["monthly", "annual"];
import { SectionHeader } from "@/components/SectionHeader";

export function Pricing({
  t,
  locale,
  signUpHref,
  termsHref,
}: {
  t: Messages["pricing"];
  locale: string;
  signUpHref: string;
  termsHref: string;
}) {
  const [period, setPeriod] = useState<BillingPeriod>("annual");
  const saving = annualSavingPercent();
  const annual = period === "annual";
  const premiumPrice = annual ? PREMIUM_ANNUAL_EUR : PREMIUM_MONTHLY_EUR;

  return (
    <section id="pricing" data-nav="pricing" aria-labelledby="pricing-title" className="py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader id="pricing-title" title={t.title} body={t.body} />
          <div role="radiogroup" aria-label={t.periodLabel} className="segmented self-start lg:self-auto">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={period === p}
                tabIndex={period === p ? 0 : -1}
                data-testid={`billing-${p}`}
                onClick={() => setPeriod(p)}
                onKeyDown={(e) => radioKeyDown(e, PERIODS, period, setPeriod)}
                className={`flex items-center gap-2 ${period === p ? "bg-white/[0.09]" : "hover:text-ink"}`}
              >
                {p === "monthly" ? t.monthly : t.annual}
                {p === "annual" && (
                  <span data-testid="saving-badge" className="rounded-full bg-mint/15 px-1.5 py-0.5 text-[0.6875rem] font-semibold text-mint">
                    {fill(t.save, { percent: saving })}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {/* Free */}
          <div className="flex flex-col rounded-[24px] border border-line bg-surface p-7 sm:p-8">
            <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em]">{t.free.name}</h3>
            <p className="mt-1 text-[0.9375rem] text-ink-2">{t.free.description}</p>
            <p className="mt-7 flex items-baseline gap-1.5">
              <span className="text-[3rem] leading-none font-semibold tracking-[-0.04em]">{formatEur(0, locale)}</span>
            </p>
            <p className="mt-2 h-5 text-[0.8125rem] text-ink-3">{t.freeNote}</p>
            <a href={signUpHref} className="btn btn-secondary mt-7">
              {t.free.cta}
            </a>
            <ul className="mt-8 flex flex-col gap-3">
              {t.free.features.map((f) => (
                <li key={f} className="flex gap-3 text-[0.9375rem] text-ink-2">
                  <Check size={18} className="mt-0.5 shrink-0 text-mint" aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Premium */}
          <div className="relative flex flex-col overflow-hidden rounded-[24px] border border-indigo/60 bg-card p-7 shadow-[0_30px_80px_-40px_rgb(99_91_255/0.7)] sm:p-8">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_100%_0%,rgb(99_91_255/0.18),transparent)]" />
            <div className="relative flex items-center justify-between gap-3">
              <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em]">{t.premium.name}</h3>
              <span className="chip border border-lavender/30 bg-lavender/10 text-lavender">{t.premium.badge}</span>
            </div>
            <p className="relative mt-1 text-[0.9375rem] text-ink-2">{t.premium.description}</p>
            <p className="relative mt-7 flex items-baseline gap-1.5">
              <span data-testid="premium-price" className="text-[3rem] leading-none font-semibold tracking-[-0.04em]">
                {formatEur(premiumPrice, locale)}
              </span>
              <span className="text-[0.9375rem] text-ink-3">{annual ? t.perYear : t.perMonth}</span>
            </p>
            <p className="relative mt-2 h-5 text-[0.8125rem] text-ink-3" data-testid="premium-note">
              {annual ? fill(t.annualNote, { perMonth: formatEur(annualPerMonth(), locale) }) : t.monthlyNote}
            </p>
            <a href={`${signUpHref}?plan=premium&period=${period}`} className="btn btn-primary relative mt-7">
              {t.premium.cta}
            </a>
            <ul className="relative mt-8 flex flex-col gap-3">
              {t.premium.features.map((f) => (
                <li key={f} className="flex gap-3 text-[0.9375rem] text-ink">
                  <Check size={18} className="mt-0.5 shrink-0 text-lavender" aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em]">{t.compareTitle}</h3>
          <div className="mt-5 overflow-x-auto rounded-[20px] border border-line">
            <table className="w-full min-w-[520px] text-left text-[0.9375rem]">
              <thead className="bg-surface text-[0.8125rem] text-ink-3">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-[540]">{t.compareFeature}</th>
                  <th scope="col" className="px-5 py-3.5 font-[540]">{t.free.name}</th>
                  <th scope="col" className="px-5 py-3.5 font-[540] text-lavender">{t.premium.name}</th>
                </tr>
              </thead>
              <tbody>
                {t.rows.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th scope="row" className="px-5 py-3.5 font-normal text-ink">{row.label}</th>
                    {(["free", "premium"] as const).map((plan) => [plan, row[plan]] as const).map(([plan, v]) => (
                      <td key={plan} className="px-5 py-3.5 text-ink-2">
                        {v === t.included ? (
                          <span className="inline-flex items-center gap-1.5">
                            <Check size={16} className="text-mint" aria-hidden /> <span>{v}</span>
                          </span>
                        ) : v === t.notIncluded ? (
                          <span className="inline-flex items-center gap-1.5 text-ink-3">
                            <Minus size={16} aria-hidden /> {v}
                          </span>
                        ) : (
                          v
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.8125rem] text-ink-3">
            {t.footnote}{" "}
            <Link href={termsHref} className="text-ink-2 underline underline-offset-4 hover:text-ink">
              {t.termsLink}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
