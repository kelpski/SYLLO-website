/**
 * Public configuration read from NEXT_PUBLIC_* variables. Every value has an honest default:
 * optional links (stores, socials, contact) are `null` when not configured, so the UI can show
 * a "coming soon" / "not available yet" state instead of a dead link.
 */

function clean(value: string | undefined): string | null {
  const v = value?.trim();
  return v ? v.replace(/\/+$/, "") : null;
}

export const siteUrl = clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3100";
export const appUrl = clean(process.env.NEXT_PUBLIC_APP_URL) ?? "http://localhost:3000";

export const links = {
  signUp: `${appUrl}/sign-up`,
  signIn: `${appUrl}/sign-in`,
  webApp: appUrl,
  appStore: clean(process.env.NEXT_PUBLIC_APP_STORE_URL),
  playStore: clean(process.env.NEXT_PUBLIC_PLAY_STORE_URL),
} as const;

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null;

export type SocialKey = "instagram" | "tiktok" | "youtube" | "linkedin" | "x";

const socialCandidates: Array<{ key: SocialKey; label: string; url: string | null }> = [
  { key: "instagram", label: "Instagram", url: clean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
  { key: "tiktok", label: "TikTok", url: clean(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK) },
  { key: "youtube", label: "YouTube", url: clean(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE) },
  { key: "linkedin", label: "LinkedIn", url: clean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN) },
  { key: "x", label: "X", url: clean(process.env.NEXT_PUBLIC_SOCIAL_X) },
];

/** Only social profiles that are actually configured. */
export const socialLinks = socialCandidates.filter(
  (s): s is { key: SocialKey; label: string; url: string } => s.url !== null,
);

/** Prefix for files served from /public (GitHub Pages serves the site under a sub-path). */
export function publicAsset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
