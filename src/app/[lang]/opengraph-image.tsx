import { ImageResponse } from "next/og";
import { brand } from "@/brand";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getMessages, hasLocale, locales } from "@/lib/i18n";

// Generated once at build time (also required for the static GitHub Pages export).
export const dynamic = "force-static";

export const alt = `${brand.name} — ${brand.tagline.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const fontDir = join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans");

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const m = getMessages(hasLocale(lang) ? lang : "en");
  const [semibold, regular] = await Promise.all([
    readFile(join(fontDir, "Geist-SemiBold.ttf")),
    readFile(join(fontDir, "Geist-Regular.ttf")),
  ]);
  const rows = m.phone.priorities.slice(0, 3);
  const tones: Record<string, string> = { indigo: "#635BFF", amber: "#F5B942", sky: "#58C4FF", coral: "#FF5964" };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "radial-gradient(70% 80% at 80% 0%, rgba(99,91,255,0.35), #0B1020 70%)",
          backgroundColor: "#0B1020",
          color: "#F5F7FF",
          fontFamily: "Geist",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
              <path d="M8.5 8H23.5L15.5 16" stroke="#B8A5FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16.5 16L8.5 24H19.5L24 19.5" stroke="#635BFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.03em" }}>{brand.name}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.02 }}>
              {`${m.hero.title}.`}
            </div>
            <div style={{ marginTop: 24, fontSize: 26, lineHeight: 1.4, color: "#A0ABC3", fontWeight: 400 }}>{m.hero.tagline}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, marginLeft: "auto", width: 360 }}>
          {rows.map((row) => (
            <div
              key={row.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "18px 20px",
                borderRadius: 18,
                background: "#151C31",
                border: "1px solid #27324B",
              }}
            >
              <div style={{ width: 5, height: 40, borderRadius: 4, background: tones[row.tone] ?? "#635BFF" }} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: 24, fontWeight: 600 }}>{row.title}</span>
                <span style={{ fontSize: 19, color: "#78859F" }}>{row.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "Geist", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
