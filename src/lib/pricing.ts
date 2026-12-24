/** Pricing maths. Prices are the single source of truth; savings are derived, never hardcoded. */

export const PREMIUM_MONTHLY_EUR = 4.99;
export const PREMIUM_ANNUAL_EUR = 39.99;

export type BillingPeriod = "monthly" | "annual";

/** Whole-number percentage saved by paying annually instead of 12 monthly payments. */
export function annualSavingPercent(monthly = PREMIUM_MONTHLY_EUR, annual = PREMIUM_ANNUAL_EUR): number {
  const yearOfMonthly = monthly * 12;
  if (yearOfMonthly <= 0) return 0;
  return Math.floor(((yearOfMonthly - annual) / yearOfMonthly) * 100);
}

/** Effective monthly price of the annual plan, rounded to cents. */
export function annualPerMonth(annual = PREMIUM_ANNUAL_EUR): number {
  return Math.round((annual / 12) * 100) / 100;
}

export function formatEur(amount: number, locale: string): string {
  return new Intl.NumberFormat(locale === "lv" ? "lv-LV" : "en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
