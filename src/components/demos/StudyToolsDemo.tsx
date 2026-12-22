"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, FileText, RotateCcw, X } from "lucide-react";
import type { Messages } from "@/messages/en";
import { fill } from "@/lib/format";

type T = Messages["study"];
type Tab = keyof T["tabs"];
const TABS: Tab[] = ["summary", "flashcards", "test", "schedule"];

function Flashcard({ card, index }: { card: T["flashcards"][number]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      data-testid={`flashcard-${index}`}
      className="group h-[132px] w-full text-left [perspective:900px]"
    >
      <span
        className="relative block h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped && !reduce ? "rotateY(180deg)" : undefined }}
      >
        <span
          className={`absolute inset-0 flex flex-col justify-between rounded-[16px] border border-line bg-elevated p-4 [backface-visibility:hidden] ${
            flipped && reduce ? "hidden" : ""
          }`}
        >
          <span className="text-[0.9375rem] font-[540] text-ink">{card.front}</span>
          <span aria-hidden className="text-[0.75rem] text-ink-3">
            {index + 1}/4
          </span>
        </span>
        <span
          className={`absolute inset-0 flex items-center rounded-[16px] border border-indigo/40 bg-indigo/15 p-4 text-[0.9375rem] text-ink [backface-visibility:hidden] ${
            reduce ? (flipped ? "" : "hidden") : "[transform:rotateY(180deg)]"
          }`}
        >
          {/* Hidden from AT until flipped so screen readers get the same reveal. */}
          <span aria-hidden={!flipped}>{card.back}</span>
        </span>
      </span>
    </button>
  );
}

function PracticeTest({ t }: { t: T }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answered = Object.keys(answers).length;
  const score = t.testQuestions.reduce((s, q, i) => s + (answers[i] === q.correct ? 1 : 0), 0);
  return (
    <div className="flex flex-col gap-5">
      {t.testQuestions.map((q, qi) => {
        const chosen = answers[qi];
        return (
          <fieldset key={q.question}>
            <legend className="mb-2.5 text-[0.9375rem] font-[540] text-ink">
              {qi + 1}. {q.question}
            </legend>
            <div className="flex flex-wrap gap-2">
              {q.options.map((opt, oi) => {
                const isChosen = chosen === oi;
                const isCorrect = oi === q.correct;
                const state = chosen === undefined ? "idle" : isCorrect ? "correct" : isChosen ? "wrong" : "idle";
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={chosen !== undefined}
                    aria-pressed={isChosen}
                    onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.8125rem] transition-colors disabled:cursor-default ${
                      state === "correct"
                        ? "border-mint/60 bg-mint/15 text-ink"
                        : state === "wrong"
                          ? "border-coral/60 bg-coral/15 text-ink"
                          : "border-line text-ink-2 enabled:hover:border-indigo/60 enabled:hover:text-ink"
                    }`}
                  >
                    {state === "correct" && <Check size={13} aria-hidden className="text-mint" />}
                    {state === "wrong" && <X size={13} aria-hidden className="text-coral" />}
                    {opt}
                  </button>
                );
              })}
            </div>
            {chosen !== undefined && (
              <p className={`mt-2 text-[0.8125rem] ${chosen === q.correct ? "text-mint" : "text-ink-2"}`} role="status">
                {chosen === q.correct ? t.correct : fill(t.incorrect, { answer: q.options[q.correct] ?? "" })}
              </p>
            )}
          </fieldset>
        );
      })}
      {answered === t.testQuestions.length && (
        <div className="flex items-center justify-between rounded-[14px] border border-line px-4 py-3">
          <p className="text-[0.9375rem] font-[560]">{fill(t.score, { score, total: t.testQuestions.length })}</p>
          <button type="button" onClick={() => setAnswers({})} className="inline-flex items-center gap-1.5 text-[0.8125rem] text-ink-2 hover:text-ink">
            <RotateCcw size={13} aria-hidden /> {t.retry}
          </button>
        </div>
      )}
    </div>
  );
}

export function StudyToolsDemo({ t }: { t: T }) {
  const [tab, setTab] = useState<Tab>("summary");
  const reduce = useReducedMotion();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = TABS.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : null;
    if (next === null) return;
    e.preventDefault();
    setTab(TABS[next]!);
    refs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      {/* The source material: a page of notes on paper. */}
      <article
        aria-label={t.docLabel}
        className="relative rounded-[20px] bg-paper p-6 text-paper-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] sm:p-7"
      >
        <p className="flex items-center gap-2 text-[0.75rem] text-paper-ink-2">
          <FileText size={14} aria-hidden /> {t.docLabel}
        </p>
        <h3 className="mt-3 text-[1.25rem] font-semibold tracking-[-0.02em]">{t.docTitle}</h3>
        <p className="text-[0.8125rem] text-paper-ink-2">{t.docSubtitle}</p>
        <div className="mt-4 space-y-3 border-t border-paper-line pt-4 text-[0.875rem] leading-[1.65] text-[#334155]">
          {t.docBody.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <motion.span
          aria-hidden
          key={tab}
          initial={reduce ? false : { scaleY: 0, opacity: 0.6 }}
          animate={{ scaleY: 1, opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="pointer-events-none absolute inset-0 origin-top rounded-[20px] bg-gradient-to-b from-indigo/25 to-transparent"
        />
      </article>

      <div className="surface flex min-w-0 flex-col rounded-[24px] p-4 sm:p-5">
        <div role="tablist" aria-label={t.tabsLabel} className="segmented no-scrollbar max-w-full self-start overflow-x-auto">
          {TABS.map((key, i) => (
            <button
              key={key}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`study-tab-${key}`}
              aria-selected={tab === key}
              aria-controls="study-panel"
              tabIndex={tab === key ? 0 : -1}
              onClick={() => setTab(key)}
              onKeyDown={(e) => onKey(e, i)}
              className={`whitespace-nowrap ${tab === key ? "bg-white/[0.09]" : "hover:text-ink"}`}
            >
              {t.tabs[key]}
            </button>
          ))}
        </div>
        <div id="study-panel" role="tabpanel" aria-labelledby={`study-tab-${tab}`} className="mt-5 min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={reduce ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22 }}
            >
              {tab === "summary" && (
                <ul className="flex flex-col gap-3">
                  {t.summary.map((line, i) => (
                    <li key={line} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
                      <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-lavender" aria-hidden />
                      <motion.span
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.06 * i }}
                      >
                        {line}
                      </motion.span>
                    </li>
                  ))}
                </ul>
              )}
              {tab === "flashcards" && (
                <div>
                  <p className="mb-3 text-[0.8125rem] text-ink-3">{t.flashcardHint}</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {t.flashcards.map((card, i) => (
                      <Flashcard key={card.front} card={card} index={i} />
                    ))}
                  </div>
                </div>
              )}
              {tab === "test" && <PracticeTest t={t} />}
              {tab === "schedule" && (
                <div>
                  <ol className="relative flex flex-col gap-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-line">
                    {t.schedule.map((s, i) => (
                      <li key={s.when} className="relative">
                        <span
                          aria-hidden
                          className="absolute top-1.5 -left-6 size-[15px] rounded-full border-2 border-bg"
                          style={{ background: ["#B8A5FF", "#8F86FF", "#635BFF", "#58C4FF"][i] }}
                        />
                        <p className="text-[0.8125rem] text-ink-3">{s.when}</p>
                        <p className="text-[0.9375rem] font-[540] text-ink">
                          {s.what} <span className="font-normal text-ink-3">{s.minutes} min</span>
                        </p>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-5 text-[0.8125rem] text-ink-3">{t.scheduleNote}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
