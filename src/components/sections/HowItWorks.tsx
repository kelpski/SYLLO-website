"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarDays, Check, GraduationCap, KeyRound, RefreshCw, ScanText, ShieldCheck } from "lucide-react";
import type { Messages } from "@/messages/en";
import { SubjectDot } from "@/components/SubjectDot";
import { DemoBadge } from "@/components/DemoBadge";

type T = Messages["how"];
type ImportState = "idle" | "reading" | "done";
type Source = "eklase" | "screenshot";

function Diary({ t }: { t: T["diary"] }) {
  return (
    <figure
      aria-label={t.label}
      className="overflow-hidden rounded-[14px] border border-[#d9dde6] bg-[#fbfbfd] text-[#1f2937] shadow-[0_20px_50px_-24px_rgb(0_0_0/0.9)]"
    >
      <div className="flex items-center justify-between border-b border-[#e6e8ee] bg-[#eef0f5] px-4 py-2.5">
        <span className="text-[12px] font-semibold text-[#374151]">{t.school}</span>
        <span className="text-[11px] text-[#6b7280]">{t.week}</span>
      </div>
      <table className="w-full table-fixed text-left text-[12px]">
        <thead>
          <tr className="text-[#6b7280]">
            <th scope="col" className="w-[34%] px-4 py-2 font-medium max-[400px]:px-3">{t.columns.subject}</th>
            <th scope="col" className="px-2 py-2 font-medium">{t.columns.homework}</th>
            <th scope="col" className="w-[5.25rem] px-4 py-2 text-right font-medium max-[400px]:w-[4.5rem] max-[400px]:px-3">{t.columns.due}</th>
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row) => (
            <tr key={row.subject} className="border-t border-[#eceef3]">
              <td className="px-4 py-2.5 font-medium max-[400px]:px-3">{row.subject}</td>
              <td className="px-2 py-2.5 text-[#4b5563]">{row.homework}</td>
              <td className="px-4 py-2.5 text-right text-[#4b5563] max-[400px]:px-3">{row.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="border-t border-[#eceef3] px-4 py-2 text-[10.5px] text-[#9ca3af]">{t.label}</figcaption>
    </figure>
  );
}

function ImportStep({ t, subjects }: { t: T; subjects: Messages["subjects"] }) {
  const [state, setState] = useState<ImportState>("idle");
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const read = () => {
    setState("reading");
    timer.current = setTimeout(() => setState("done"), reduce ? 50 : 1500);
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-[1.05fr_1fr] md:items-start">
      <div className="relative">
        <Diary t={t.diary} />
        {state === "reading" && (
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[14px]">
            <div className="h-10 w-full bg-gradient-to-b from-transparent via-sky/35 to-transparent [animation:scan_1.5s_ease-in-out_infinite]" />
          </div>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {state !== "done" ? (
            <button type="button" onClick={read} disabled={state === "reading"} className="btn btn-primary btn-sm">
              <ScanText size={16} aria-hidden />
              {state === "reading" ? t.importing : t.importAction}
            </button>
          ) : (
            <button type="button" onClick={() => setState("idle")} className="btn btn-secondary btn-sm">
              {t.importAgain}
            </button>
          )}
        </div>
      </div>

      <div aria-live="polite" className="md:min-h-[220px]">
        <AnimatePresence mode="popLayout">
          {state === "done" && (
            <motion.div key="cards" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="mb-3 flex items-center gap-2 text-[0.875rem] text-mint">
                <Check size={16} aria-hidden /> {t.importDone}
              </p>
              <ul className="flex flex-col gap-2">
                {t.extracted.map((task, i) => (
                  <motion.li
                    key={task.title}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.08 * i, duration: 0.35 }}
                    className="surface flex items-center gap-3 rounded-[14px] px-3.5 py-3"
                  >
                    <SubjectDot subject={task.subject} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.75rem] text-ink-3">
                        {subjects[task.subject as keyof typeof subjects] ?? task.subject}
                      </span>
                      <span className="block truncate text-[0.875rem] font-[540] text-ink">{task.title}</span>
                    </span>
                    <span className="text-right text-[0.75rem] text-ink-2">{task.due}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        {state !== "done" && (
          <div className="hidden h-full min-h-[220px] items-center justify-center rounded-[18px] border border-dashed border-line p-6 text-center text-[0.875rem] text-ink-3 md:flex">
            {state === "reading" ? t.importing : t.importAction}
          </div>
        )}
      </div>
    </div>
  );
}

function EklaseStep({ t, subjects }: { t: T; subjects: Messages["subjects"] }) {
  const [state, setState] = useState<ImportState>("idle");
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const e = t.eklase;

  const sync = () => {
    setState("reading");
    timer.current = setTimeout(() => setState("done"), reduce ? 50 : 1600);
  };

  const items = [
    ...e.tests.map((x) => ({ ...x, kind: "test" as const })),
    ...t.extracted.map((x) => ({ ...x, kind: "homework" as const })),
  ];

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_1.05fr] md:items-start">
      <div>
        <div className="surface rounded-[18px] p-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#e8f0ff] text-[15px] font-bold text-[#1f4fb5]"
            >
              e
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.9375rem] font-[560] text-ink">{e.title}</span>
              <span className="block truncate text-[0.75rem] text-ink-3">{e.account}</span>
            </span>
            <span className="chip shrink-0 border border-mint/30 bg-mint/10 text-[0.75rem] text-mint">
              {e.connected}
            </span>
          </div>
          <p className="mt-3 text-[0.75rem] text-ink-3">{state === "done" ? e.lastSyncDone : e.lastSync}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" onClick={sync} disabled={state === "reading"} className="btn btn-primary btn-sm">
              <RefreshCw size={16} aria-hidden className={state === "reading" && !reduce ? "animate-spin" : ""} />
              {state === "reading" ? e.syncing : e.action}
            </button>
            {state === "done" && (
              <button type="button" onClick={() => setState("idle")} className="btn btn-secondary btn-sm">
                {t.importAgain}
              </button>
            )}
          </div>
        </div>
        <p className="mt-3 flex items-start gap-2 text-[0.8125rem] leading-relaxed text-ink-3">
          <KeyRound size={15} className="mt-0.5 shrink-0" aria-hidden /> {e.password}
        </p>
      </div>

      <div aria-live="polite" className="md:min-h-[260px]">
        <AnimatePresence mode="popLayout">
          {state === "done" && (
            <motion.div key="synced" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="mb-3 flex items-center gap-2 text-[0.875rem] text-mint">
                <Check size={16} aria-hidden /> {e.done}
              </p>
              <ul className="flex flex-col gap-2">
                {items.map((task, i) => (
                  <motion.li
                    key={task.title}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.07 * i, duration: 0.35 }}
                    className="surface flex items-center gap-3 rounded-[14px] px-3.5 py-2.5"
                  >
                    <SubjectDot subject={task.subject} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.75rem] text-ink-3">
                        {subjects[task.subject as keyof typeof subjects] ?? task.subject}
                        {task.kind === "test" && <span className="ml-1.5 font-[560] text-lavender">· {e.testLabel}</span>}
                      </span>
                      <span className="block truncate text-[0.875rem] font-[540] text-ink">{task.title}</span>
                    </span>
                    <span className="text-right text-[0.75rem] text-ink-2">{task.due}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        {state !== "done" && (
          <div className="hidden h-full min-h-[260px] items-center justify-center rounded-[18px] border border-dashed border-line p-6 text-center text-[0.875rem] text-ink-3 md:flex">
            {state === "reading" ? e.syncing : e.action}
          </div>
        )}
      </div>
    </div>
  );
}

function SchoolStep({ t, subjects }: { t: T; subjects: Messages["subjects"] }) {
  const [source, setSource] = useState<Source>("eklase");
  return (
    <div>
      <div role="group" aria-label={t.sourcesLabel} className="mb-5 inline-flex rounded-full border border-line p-1">
        {(Object.keys(t.sources) as Source[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={source === k}
            onClick={() => setSource(k)}
            className={`rounded-full px-3.5 py-1.5 text-[0.8125rem] font-[540] transition-colors ${
              source === k ? "bg-indigo text-white" : "text-ink-2 hover:text-ink"
            }`}
          >
            {t.sources[k]}
          </button>
        ))}
      </div>
      {source === "eklase" ? <EklaseStep t={t} subjects={subjects} /> : <ImportStep t={t} subjects={subjects} />}
    </div>
  );
}

const STATUS_TONE: Record<string, string> = {
  available: "border-mint/30 bg-mint/10 text-mint",
  configuration: "border-amber/30 bg-amber/10 text-amber",
  planned: "border-line bg-white/[0.04] text-ink-2",
};
const KIND_TONE: Record<string, string> = {
  homework: "var(--color-amber)",
  test: "var(--color-indigo)",
  event: "var(--color-coral)",
};

function CalendarStep({ t }: { t: T["calendar"] }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-[0.9fr_1.3fr]">
      <div>
        <p className="mb-3 text-[0.875rem] font-[560] text-ink">{t.title}</p>
        <ul className="flex flex-col gap-2">
          {t.sources.map((src) => (
            <li key={src.name} className="surface flex items-center justify-between gap-3 rounded-[14px] px-3.5 py-3">
              <span className="flex items-center gap-2.5 text-[0.875rem] text-ink">
                <CalendarDays size={16} className="text-ink-3" aria-hidden /> {src.name}
              </span>
              <span className={`chip shrink-0 border text-[0.75rem] ${STATUS_TONE[src.status] ?? STATUS_TONE.planned}`}>
                {src.statusLabel}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0">
        <p className="mb-3 text-[0.875rem] font-[560] text-ink">{t.weekTitle}</p>
        <div className="grid grid-cols-5 gap-1.5">
          {t.days.map((day, d) => (
            <div key={day} className="surface min-h-[190px] rounded-[12px] p-1.5">
              <p className="mb-1.5 text-center text-[0.75rem] text-ink-3">{day}</p>
              <div className="flex flex-col gap-1">
                {t.items
                  .filter((item) => item.day === d)
                  .map((item, i) => (
                    <motion.div
                      key={item.title + i}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 * (d + i) }}
                      className="rounded-[7px] px-1.5 py-1 text-[0.6875rem] leading-tight text-ink"
                      style={{
                        background: `color-mix(in oklab, ${KIND_TONE[item.kind]} 20%, var(--color-card))`,
                        borderLeft: `2px solid ${KIND_TONE[item.kind]}`,
                      }}
                    >
                      {item.title}
                    </motion.div>
                  ))}
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.75rem] text-ink-3">
          {(Object.keys(t.legend) as Array<keyof T["calendar"]["legend"]>).map((k) => (
            <li key={k} className="flex items-center gap-1.5">
              <span aria-hidden className="size-2 rounded-full" style={{ background: KIND_TONE[k] }} /> {t.legend[k]}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TogetherStep({ t, widget }: { t: T["together"]; widget: Messages["hero"]["widget"] }) {
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-[1fr_auto]">
      <div>
        <p className="mb-3 text-[0.875rem] font-[560] text-ink">{t.listTitle}</p>
        <ul className="flex flex-col gap-2">
          {t.items.map((item, i) => {
            const isDone = Boolean(done[i]);
            return (
              <li key={item.title}>
                <button
                  type="button"
                  aria-pressed={isDone}
                  onClick={() => setDone((s) => ({ ...s, [i]: !s[i] }))}
                  className="surface flex w-full items-center gap-3 rounded-[14px] px-4 py-3.5 text-left"
                >
                  <span
                    aria-hidden
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
                      isDone ? "border-mint bg-mint text-bg" : "border-[#3a4663]"
                    }`}
                  >
                    {isDone && <Check size={13} strokeWidth={3} />}
                  </span>
                  <span className={`flex-1 text-[0.9375rem] ${isDone ? "text-ink-3 line-through" : "text-ink"}`}>{item.title}</span>
                  <span className="text-[0.8125rem] text-ink-3">{item.meta}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <figure className="mx-auto w-[176px]">
        <div className="rounded-[26px] border border-white/10 bg-[linear-gradient(160deg,#2a2470,#151c31)] p-4 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)]">
          <p className="flex items-center gap-1.5 text-[12px] font-[560] text-lavender">
            <GraduationCap size={14} aria-hidden /> {widget.label}
          </p>
          <p className="mt-3 text-[22px] leading-none font-semibold tracking-[-0.03em] text-ink">{widget.subject}</p>
          <p className="mt-1.5 text-[13px] text-ink-2">{widget.when}</p>
          <p className="mt-3 text-[15px] font-semibold text-sky">{widget.days}</p>
        </div>
        <figcaption className="mt-2.5 text-center text-[0.75rem] text-ink-3">{t.widgetCaption}</figcaption>
      </figure>
    </div>
  );
}

export function HowItWorks({
  t,
  subjects,
  demoLabel,
  widget,
}: {
  t: T;
  subjects: Messages["subjects"];
  demoLabel: string;
  widget: Messages["hero"]["widget"];
}) {
  const [step, setStep] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = t.steps.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + n) % n : null;
    if (next === null) return;
    e.preventDefault();
    setStep(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="how" data-nav="how" aria-labelledby="how-title" className="py-24 sm:py-32">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2
            id="how-title"
            className="max-w-[16ch] text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] font-semibold tracking-[var(--text-h2--letter-spacing)] text-balance"
          >
            {t.title}
          </h2>
          <p className="max-w-[52ch] text-[length:var(--text-lead)] leading-[var(--text-lead--line-height)] text-ink-2">{t.body}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)]">
          <div role="tablist" aria-label={t.stepsLabel} aria-orientation="vertical" className="flex flex-col gap-2">
            {t.steps.map((s, i) => {
              const selected = step === i;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`how-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="how-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setStep(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`group relative rounded-[18px] border p-5 text-left transition-colors ${
                    selected ? "border-indigo/50 bg-card" : "border-transparent hover:bg-white/[0.03]"
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`text-[0.875rem] font-semibold tabular-nums ${selected ? "text-lavender" : "text-ink-3"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className={`block text-[1.0625rem] font-[560] tracking-[-0.015em] ${selected ? "text-ink" : "text-ink-2"}`}>
                        {s.title}
                      </span>
                      <span className={`mt-1.5 block text-[0.9375rem] leading-relaxed text-ink-2 ${selected ? "" : "hidden sm:block sm:text-ink-3"}`}>
                        {s.body}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
            <p className="mt-3 flex items-start gap-2 px-5 text-[0.8125rem] leading-relaxed text-ink-3">
              <ShieldCheck size={16} className="mt-0.5 shrink-0" aria-hidden /> {t.privacyNote}
            </p>
          </div>

          <div
            id="how-panel"
            role="tabpanel"
            aria-labelledby={`how-tab-${step}`}
            className="surface relative min-h-[420px] rounded-[24px] p-5 sm:p-7"
          >
            <div className="mb-5 flex justify-end">
              <DemoBadge label={demoLabel} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {step === 0 && <SchoolStep t={t} subjects={subjects} />}
                {step === 1 && <CalendarStep t={t.calendar} />}
                {step === 2 && <TogetherStep t={t.together} widget={widget} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
