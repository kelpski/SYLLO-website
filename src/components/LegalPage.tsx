import { FilePenLine } from "lucide-react";
import type { DocSection, LegalDoc, Messages } from "@/messages/en";
import { PageShell } from "./PageShell";

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function DocSections({ sections }: { sections: DocSection[] }) {
  return (
    <div className="prose-doc max-w-[68ch]">
      {sections.map((s) => (
        <section key={s.heading} aria-labelledby={slugify(s.heading)}>
          <h2 id={slugify(s.heading)}>{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.list && (
            <ul>
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

export function LegalPage({ doc, common }: { doc: LegalDoc; common: Messages["common"] }) {
  return (
    <PageShell
      title={doc.title}
      lead={doc.intro}
      aside={
        <nav aria-label={common.onThisPage} className="sticky top-28">
          <p className="text-[0.8125rem] font-[560] text-ink">{common.onThisPage}</p>
          <ul className="mt-3 flex flex-col gap-2 border-l border-line pl-4">
            {doc.sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slugify(s.heading)}`} className="text-[0.8125rem] text-ink-3 hover:text-ink">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      }
    >
      <div role="note" className="mb-6 flex max-w-[68ch] gap-3 rounded-[16px] border border-amber/35 bg-amber/10 px-5 py-4">
        <FilePenLine size={20} className="mt-0.5 shrink-0 text-amber" aria-hidden />
        <div>
          <p className="text-[0.9375rem] font-semibold text-ink">{common.draftNotice}</p>
          <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-2">{common.draftBody}</p>
        </div>
      </div>
      <p className="text-[0.875rem] text-ink-3">
        {common.lastUpdated}: {common.updatedDate}
      </p>
      <DocSections sections={doc.sections} />
    </PageShell>
  );
}
