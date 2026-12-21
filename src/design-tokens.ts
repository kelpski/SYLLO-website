/**
 * Syllo design tokens — marketing website copy.
 *
 * These values MIRROR `SYLLO-app/packages/design-tokens` (the product monorepo) and must be
 * kept in sync with it by hand. The marketing site is deployed from a separate repository,
 * so it vendors this file instead of depending on the package.
 *
 * The same values are exposed to CSS as custom properties in `src/app/globals.css`
 * (Tailwind v4 `@theme`). If you change a value here, change it there too.
 */

export const brand = {
  indigo: "#635BFF",
  indigoHover: "#5148E5",
  lavender: "#B8A5FF",
  sky: "#58C4FF", // AI accent
  mint: "#36D399", // success / done
  amber: "#F5B942", // warning / due soon
  coral: "#FF5964", // urgent / overdue
} as const;

export const dark = {
  bg: "#0B1020",
  surface: "#101629",
  card: "#151C31",
  elevated: "#1B243B",
  border: "#27324B",
  text: "#F5F7FF",
  textSecondary: "#A0ABC3",
  textMuted: "#78859F",
} as const;

export const light = {
  bg: "#F7F8FC",
  surface: "#F0F2F8",
  card: "#FFFFFF",
  border: "#E5E8F0",
  text: "#111827",
  textSecondary: "#64748B",
} as const;

export const radius = {
  chip: 10,
  control: 12,
  card: 18,
  panel: 24,
  device: 44,
} as const;

/** Subject colours used by demo data. Keys match the product's subject palette slots. */
export const subjectColors = {
  math: brand.indigo,
  biology: brand.mint,
  physics: brand.sky,
  chemistry: brand.amber,
  latvian: brand.coral,
  english: brand.lavender,
  history: "#E39B6B",
  literature: "#F08FC0",
  economics: "#7BD389",
  computing: "#58C4FF",
} as const;

export const motion = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  durationFast: 0.18,
  durationBase: 0.32,
  durationSlow: 0.6,
} as const;

export type SubjectColorKey = keyof typeof subjectColors;
