import { Calendar, CalendarSync, ClipboardType, FileText, GraduationCap, ImageUp, PenLine, School } from "lucide-react";
import type { Messages } from "@/messages/en";
import { SectionHeader } from "@/components/SectionHeader";

type T = Messages["integrations"];

const AVAILABLE_ICONS = [PenLine, ImageUp, ClipboardType, FileText, Calendar];

export function Integrations({ t }: { t: T }) {
  const groups = [
    { key: "available", data: t.available, tone: "text-mint border-mint/30 bg-mint/10", dot: "bg-mint", icons: AVAILABLE_ICONS },
    { key: "configuration", data: t.configuration, tone: "text-amber border-amber/30 bg-amber/10", dot: "bg-amber", icons: [CalendarSync, CalendarSync] },
    { key: "planned", data: t.planned, tone: "text-ink-2 border-line bg-white/[0.03]", dot: "bg-ink-3", icons: [School, School, GraduationCap, GraduationCap, GraduationCap] },
  ] as const;

  return (
    <section data-nav="features" aria-labelledby="integrations-title" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeader id="integrations-title" title={t.title} body={t.body} split />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {groups.map((g) => (
            <div key={g.key} className={`rounded-[24px] border border-line p-6 ${g.key === "available" ? "bg-card" : "bg-surface"}`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em]">{g.data.title}</h3>
                <span className={`chip border ${g.tone}`}>
                  <span aria-hidden className={`size-1.5 rounded-full ${g.dot}`} />
                  {g.data.items.length}
                </span>
              </div>
              <p className="mt-1 text-[0.875rem] text-ink-3">{g.data.description}</p>
              <ul className="mt-5 flex flex-col gap-2">
                {g.data.items.map((item, i) => {
                  const Icon = g.icons[i] ?? School;
                  return (
                    <li key={item.name} className="flex items-start gap-3 rounded-[14px] border border-line/70 bg-bg/40 px-3.5 py-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.05] text-ink-2">
                        <Icon size={16} aria-hidden />
                      </span>
                      <span>
                        <span className="block text-[0.9375rem] font-[540] text-ink">{item.name}</span>
                        <span className="block text-[0.8125rem] text-ink-3">{item.note}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[80ch] text-[0.8125rem] text-ink-3">{t.disclaimer}</p>
      </div>
    </section>
  );
}
