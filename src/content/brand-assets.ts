/** Files in public/brand/, grouped for the /brand press-kit page. Regenerate with scripts/generate-brand.mjs. */
export type AssetGroup = "logo" | "mark" | "appIcon" | "social" | "thumbnails" | "vector";

export interface BrandAsset {
  file: string;
  /** Width × height in pixels (vector files: viewBox size). */
  w: number;
  h: number;
  /** Background the preview needs to be visible on. */
  bg: "dark" | "light" | "checker";
  /** Short variant label shown under the preview (not translated: it's sizes and tech terms). */
  variant: string;
}

const marks = (["transparent", "light", "dark"] as const).flatMap((bg) =>
  [512, 1024, 2048].map((size) => ({
    file: `werloo-mark-${bg}-${size}.png`,
    w: size,
    h: size,
    bg: bg === "light" ? ("light" as const) : bg === "dark" ? ("dark" as const) : ("checker" as const),
    variant: `${bg}, ${size} px`,
  })),
);

const social = (["en", "lv"] as const).flatMap((lang) => [
  { file: `werloo-og-${lang}-1200x630.png`, w: 1200, h: 630, variant: `Open Graph 1200×630 (${lang.toUpperCase()})` },
  { file: `werloo-x-header-${lang}-1500x500.png`, w: 1500, h: 500, variant: `X header 1500×500 (${lang.toUpperCase()})` },
  { file: `werloo-linkedin-${lang}-1584x396.png`, w: 1584, h: 396, variant: `LinkedIn 1584×396 (${lang.toUpperCase()})` },
  { file: `werloo-youtube-${lang}-2560x1440.png`, w: 2560, h: 1440, variant: `YouTube 2560×1440 (${lang.toUpperCase()})` },
  { file: `werloo-instagram-post-${lang}-1080x1080.png`, w: 1080, h: 1080, variant: `Instagram post 1080×1080 (${lang.toUpperCase()})` },
  { file: `werloo-instagram-story-${lang}-1080x1920.png`, w: 1080, h: 1920, variant: `Instagram story 1080×1920 (${lang.toUpperCase()})` },
]).map((a) => ({ ...a, bg: "dark" as const }));

export const brandAssets: Record<AssetGroup, BrandAsset[]> = {
  logo: [
    { file: "werloo-logo-transparent-on-dark-2000.png", w: 2000, h: 640, bg: "dark", variant: "transparent, for dark backgrounds" },
    { file: "werloo-logo-transparent-on-light-2000.png", w: 2000, h: 640, bg: "light", variant: "transparent, for light backgrounds" },
    { file: "werloo-logo-light-2000.png", w: 2000, h: 640, bg: "light", variant: "light #F7F8FC" },
    { file: "werloo-logo-dark-2000.png", w: 2000, h: 640, bg: "dark", variant: "dark #0B1020" },
  ],
  mark: [...marks, { file: "werloo-mark-mono-white-1024.png", w: 1024, h: 1024, bg: "dark", variant: "monochrome white, 1024 px" }],
  appIcon: [
    { file: "werloo-app-icon-1024.png", w: 1024, h: 1024, bg: "dark", variant: "1024 px" },
    { file: "werloo-app-icon-512.png", w: 512, h: 512, bg: "dark", variant: "512 px" },
  ],
  social,
  thumbnails: [
    { file: "werloo-video-thumbnail-en-1280x720.png", w: 1280, h: 720, bg: "dark", variant: "Video 1280×720 (EN)" },
    { file: "werloo-video-thumbnail-lv-1280x720.png", w: 1280, h: 720, bg: "dark", variant: "Video 1280×720 (LV)" },
    { file: "werloo-avatar-400.png", w: 400, h: 400, bg: "dark", variant: "Profile avatar 400×400" },
  ],
  vector: [
    { file: "werloo-mark.svg", w: 32, h: 32, bg: "checker", variant: "Mark SVG" },
    { file: "werloo-mark-mono.svg", w: 32, h: 32, bg: "light", variant: "Monochrome mark SVG" },
    { file: "werloo-wordmark.svg", w: 150, h: 40, bg: "light", variant: "Wordmark SVG" },
    { file: "werloo-app-icon.svg", w: 1024, h: 1024, bg: "dark", variant: "App icon SVG" },
    { file: "werloo-splash.svg", w: 1284, h: 2778, bg: "dark", variant: "Splash SVG" },
  ],
};
