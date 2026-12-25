// Renders the brand kit PNGs into public/brand/ from the Werloo SVG artwork.
// Usage: node scripts/generate-brand.mjs   (uses @playwright/test + its Chromium)
// The source SVGs live in SYLLO-app/packages/design-tokens/brand/ and are copied into public/brand/.
import { chromium } from "@playwright/test";
import { mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/brand");
mkdirSync(out, { recursive: true });

const brandSrc = readFileSync(join(root, "src/brand.ts"), "utf8");
const NAME = /name: "([^"]+)"/.exec(brandSrc)[1];
const SLOGAN_EN = /en: "([^"]+)"/.exec(brandSrc)[1];
const SLOGAN_LV = /lv: "([^"]+)"/.exec(brandSrc)[1];
const DESC = {
  en: "Homework, tests and your calendar together, with your next test right on your home screen.",
  lv: "Mājasdarbi, kontroldarbi un tavs kalendārs kopā, un nākamais kontroldarbs tieši sākuma ekrānā.",
};

const fontDir = join(root, "node_modules/geist/dist/fonts/geist-sans");
const font = (w, f) => `@font-face{font-family:Geist;font-weight:${w};src:url("file://${join(fontDir, f)}")}`;
const css = `${font(400, "Geist-Regular.ttf")}${font(600, "Geist-SemiBold.ttf")}
*{margin:0;box-sizing:border-box}html,body{background:transparent;font-family:Geist,system-ui,sans-serif;-webkit-font-smoothing:antialiased}`;

const T = "M5.5 10.5 10.5 22.5 16 9.5";
const B = "M16 9.5 21.5 22.5 26.5 10.5";
const mark = (size, mono) => `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none">
<defs><linearGradient id="g" x1="16" y1="9" x2="26" y2="23" gradientUnits="userSpaceOnUse"><stop stop-color="#7A73FF"/><stop offset="1" stop-color="#5148E5"/></linearGradient></defs>
<path d="${T}" stroke="${mono ? "#FFFFFF" : "#B8A5FF"}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${B}" stroke="${mono ? "#FFFFFF" : "url(#g)"}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const appIcon = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 1024 1024" fill="none">${readFileSync(join(out, "werloo-app-icon.svg"), "utf8").replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "")}</svg>`;
const wordmark = (h, color) => `<div style="display:flex;align-items:center;gap:${h * 0.32}px">${mark(h)}<span style="font-weight:600;font-size:${h * 0.78}px;letter-spacing:-0.035em;color:${color};line-height:1">${NAME}</span></div>`;

const atmosphere = `background:radial-gradient(60% 70% at 78% 8%,rgba(99,91,255,.38),transparent 70%),radial-gradient(40% 50% at 92% 60%,rgba(184,165,255,.14),transparent 70%),radial-gradient(50% 50% at 8% 0%,rgba(88,196,255,.08),transparent 70%),#0B1020;`;

function widget(scale, lang) {
  const l = lang === "lv"
    ? { label: "Nākamais kontroldarbs", subject: "Matemātika", when: "Ceturtdien", days: "pēc 2 dienām", hw: "Rīt", items: ["Bioloģijas darba lapa", "Angļu valodas vārdi"] }
    : { label: "Next test", subject: "Mathematics", when: "Thursday", days: "in 2 days", hw: "Tomorrow", items: ["Biology worksheet", "English vocabulary"] };
  const s = scale;
  return `<div style="display:flex;gap:${18 * s}px">
  <div style="width:${230 * s}px;border-radius:${30 * s}px;padding:${22 * s}px;background:rgba(29,36,66,.92);border:1px solid rgba(255,255,255,.1);box-shadow:0 ${30 * s}px ${60 * s}px -${24 * s}px rgba(0,0,0,.9)">
    <div style="color:#B8A5FF;font-size:${15 * s}px;font-weight:600">${l.label}</div>
    <div style="color:#F5F7FF;font-size:${30 * s}px;font-weight:600;letter-spacing:-.03em;margin-top:${14 * s}px">${l.subject}</div>
    <div style="color:#A0ABC3;font-size:${16 * s}px;margin-top:${6 * s}px">${l.when}</div>
    <div style="color:#58C4FF;font-size:${20 * s}px;font-weight:600;margin-top:${16 * s}px">${l.days}</div>
  </div>
  <div style="width:${260 * s}px;border-radius:${30 * s}px;padding:${22 * s}px;background:rgba(21,28,49,.92);border:1px solid rgba(255,255,255,.08);box-shadow:0 ${30 * s}px ${60 * s}px -${24 * s}px rgba(0,0,0,.9)">
    <div style="color:#A0ABC3;font-size:${15 * s}px;font-weight:600">${l.hw}</div>
    ${l.items.map((t, i) => `<div style="display:flex;align-items:center;gap:${10 * s}px;margin-top:${14 * s}px"><span style="width:${4 * s}px;height:${22 * s}px;border-radius:9px;background:${["#36D399", "#B8A5FF"][i]}"></span><span style="color:#F5F7FF;font-size:${17 * s}px;font-weight:600">${t}</span></div>`).join("")}
  </div></div>`;
}

function banner(w, h, lang, { layout = "row", scale = 1, showWidget = true, safe = null } = {}) {
  const slogan = lang === "lv" ? SLOGAN_LV : SLOGAN_EN;
  const s = scale;
  const text = `<div style="display:flex;flex-direction:column;gap:${22 * s}px;max-width:${layout === "row" ? 620 * s : w * 0.86}px">
    ${wordmark(54 * s, "#F5F7FF")}
    <div style="color:#F5F7FF;font-weight:600;font-size:${66 * s}px;line-height:1.02;letter-spacing:-.04em">${slogan}</div>
    <div style="color:#A0ABC3;font-size:${25 * s}px;line-height:1.4">${DESC[lang]}</div>
  </div>`;
  const inner = layout === "row"
    ? `<div style="display:flex;align-items:center;justify-content:space-between;gap:${40 * s}px;width:100%">${text}${showWidget ? widget(s, lang) : ""}</div>`
    : `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:${70 * s}px;width:100%">${text}${showWidget ? widget(s, lang) : ""}</div>`;
  const box = safe ?? { w, h };
  return `<div style="width:${w}px;height:${h}px;${atmosphere}display:flex;align-items:center;justify-content:center">
    <div style="width:${box.w}px;height:${box.h}px;display:flex;align-items:center;padding:0 ${Math.round(box.w * 0.07)}px">${inner}</div></div>`;
}

const jobs = [];
for (const [bgName, bg, ink] of [["transparent", "transparent", "#F5F7FF"], ["light", "#F7F8FC", "#111827"], ["dark", "#0B1020", "#F5F7FF"]]) {
  for (const size of [512, 1024, 2048]) {
    const pad = Math.round(size * 0.16);
    jobs.push({ file: `werloo-mark-${bgName}-${size}.png`, w: size, h: size, transparent: bgName === "transparent",
      html: `<div style="width:${size}px;height:${size}px;background:${bg};display:flex;align-items:center;justify-content:center">${mark(size - pad * 2)}</div>` });
  }
  // Transparent logo: two text colours so it works on either background.
  const variants = bgName === "transparent" ? [["on-dark", "#F5F7FF"], ["on-light", "#111827"]] : [["", ink]];
  for (const [suffix, color] of variants) {
    jobs.push({ file: `werloo-logo-${bgName}${suffix ? "-" + suffix : ""}-2000.png`, w: 2000, h: 640, transparent: bgName === "transparent",
      html: `<div style="width:2000px;height:640px;background:${bg};display:flex;align-items:center;justify-content:center">${wordmark(300, color)}</div>` });
  }
}
for (const size of [1024, 512]) jobs.push({ file: `werloo-app-icon-${size}.png`, w: size, h: size, html: appIcon(size) });
jobs.push({ file: "werloo-mark-mono-white-1024.png", w: 1024, h: 1024, transparent: true,
  html: `<div style="width:1024px;height:1024px;display:flex;align-items:center;justify-content:center">${mark(720, true)}</div>` });

for (const lang of ["en", "lv"]) {
  jobs.push({ file: `werloo-og-${lang}-1200x630.png`, w: 1200, h: 630, html: banner(1200, 630, lang, { scale: 0.78 }) });
  jobs.push({ file: `werloo-x-header-${lang}-1500x500.png`, w: 1500, h: 500, html: banner(1500, 500, lang, { scale: 0.7 }) });
  jobs.push({ file: `werloo-linkedin-${lang}-1584x396.png`, w: 1584, h: 396, html: banner(1584, 396, lang, { scale: 0.62 }) });
  // YouTube: keep everything inside the 1546×423 area that shows on every device.
  jobs.push({ file: `werloo-youtube-${lang}-2560x1440.png`, w: 2560, h: 1440, html: banner(2560, 1440, lang, { scale: 0.95, safe: { w: 1546, h: 423 } }) });
  jobs.push({ file: `werloo-instagram-post-${lang}-1080x1080.png`, w: 1080, h: 1080, html: banner(1080, 1080, lang, { layout: "column", scale: 1.1 }) });
  jobs.push({ file: `werloo-instagram-story-${lang}-1080x1920.png`, w: 1080, h: 1920, html: banner(1080, 1920, lang, { layout: "column", scale: 1.6 }) });
  jobs.push({ file: `werloo-video-thumbnail-${lang}-1280x720.png`, w: 1280, h: 720, html: banner(1280, 720, lang, { scale: 0.85 }) });
}
jobs.push({ file: "werloo-avatar-400.png", w: 400, h: 400,
  html: `<div style="width:400px;height:400px;${atmosphere}display:flex;align-items:center;justify-content:center">${mark(250)}</div>` });

const browser = await chromium.launch();
for (const job of jobs) {
  const page = await browser.newPage({ viewport: { width: job.w, height: job.h }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head><style>${css}</style></head><body>${job.html}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(out, job.file), omitBackground: Boolean(job.transparent), clip: { x: 0, y: 0, width: job.w, height: job.h } });
  await page.close();
  console.log(job.file);
}
await browser.close();
