/* eslint-disable @next/next/no-img-element -- static brand files, served as-is so the download matches the preview */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { brandAssets, type AssetGroup } from "@/content/brand-assets";
import { getMessages, hasLocale } from "@/lib/i18n";
import { publicAsset } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

const ORDER: AssetGroup[] = ["logo", "mark", "appIcon", "social", "thumbnails", "vector"];
const BG = {
  dark: "bg-[#0B1020]",
  light: "bg-[#F7F8FC]",
  checker: "bg-[conic-gradient(#e5e8f0_25%,#ffffff_0_50%,#e5e8f0_0_75%,#ffffff_0)] bg-[length:16px_16px]",
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/brand">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang).pages.brand;
  return pageMetadata(lang, "/brand", t.title, t.description);
}

export default async function BrandPage({ params }: PageProps<"/[lang]/brand">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getMessages(lang).pages.brand;
  // Longest phrases first so "transparent, for dark backgrounds" wins over "transparent".
  const terms = Object.entries(t.variantTerms).sort((a, b) => b[0].length - a[0].length);
  const label = (variant: string) => terms.reduce((s, [from, to]) => s.replace(from, to), variant);
  return (
    <PageShell title={t.title} lead={t.lead}>
      <p className="mb-12 text-[0.9375rem] text-ink-2">{t.nameNote}</p>
      {ORDER.map((group) => (
        <section key={group} aria-labelledby={`brand-${group}`} className="mb-14">
          <h2 id={`brand-${group}`} className="mb-5 text-[1.375rem] font-semibold tracking-[-0.02em]">
            {t.groups[group]}
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brandAssets[group].map((a) => {
              const href = publicAsset(`/brand/${a.file}`);
              return (
                <li key={a.file} className="surface flex min-w-0 flex-col overflow-hidden rounded-[18px]">
                  <div className={`flex h-44 items-center justify-center p-4 ${BG[a.bg]}`}>
                    <img
                      src={href}
                      alt={label(a.variant)}
                      width={a.w}
                      height={a.h}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <span className="min-w-0 text-[0.8125rem] text-ink-2 [overflow-wrap:anywhere]">{label(a.variant)}</span>
                    <a
                      href={href}
                      download={a.file}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[0.8125rem] font-[540] text-ink hover:border-indigo/60"
                      aria-label={`${t.download}: ${a.file}`}
                    >
                      <Download size={14} aria-hidden /> {t.download}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}
