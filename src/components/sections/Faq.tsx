"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Messages } from "@/messages/en";
import { SectionHeader } from "@/components/SectionHeader";

export function Faq({ t }: { t: Messages["faq"] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" data-nav="faq" aria-labelledby="faq-title" className="py-24 sm:py-32">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader id="faq-title" title={t.title} />
        </div>
        <ul className="border-t border-line">
          {t.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-[540] tracking-[-0.01em] text-ink hover:text-white"
                  >
                    {item.q}
                    <ChevronDown
                      size={20}
                      aria-hidden
                      className={`shrink-0 text-ink-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  hidden={!isOpen}
                  className="pb-6"
                >
                  <p className="max-w-[64ch] text-[0.9875rem] leading-relaxed text-ink-2">{item.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
