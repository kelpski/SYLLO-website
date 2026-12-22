import Link from "next/link";
import { Eye, Lock, Plug, ShieldCheck, SlidersHorizontal, Trash, Minimize2 } from "lucide-react";
import type { Messages } from "@/messages/en";
import { SectionHeader } from "@/components/SectionHeader";

const ICONS = {
  plug: Plug,
  minimise: Minimize2,
  ai: Eye,
  lock: Lock,
  permissions: SlidersHorizontal,
  delete: Trash,
} as const;

export function Privacy({ t, privacyHref }: { t: Messages["privacy"]; privacyHref: string }) {
  return (
    <section data-nav="features" aria-labelledby="privacy-title" className="border-y border-line/60 bg-surface/60 py-24 sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <span className="mb-6 flex size-12 items-center justify-center rounded-[14px] bg-mint/10 text-mint" aria-hidden>
            <ShieldCheck size={22} />
          </span>
          <SectionHeader id="privacy-title" title={t.title} body={t.body}>
            <Link href={privacyHref} className="mt-6 inline-flex text-[0.9375rem] font-[540] text-lavender underline-offset-4 hover:underline">
              {t.link}
            </Link>
          </SectionHeader>
        </div>
        <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
          {t.items.map((item) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS] ?? ShieldCheck;
            return (
              <li key={item.title}>
                <Icon size={20} className="text-lavender" aria-hidden />
                <h3 className="mt-3 text-[1.0625rem] font-semibold tracking-[-0.015em]">{item.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
