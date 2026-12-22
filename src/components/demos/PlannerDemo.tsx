"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, RotateCcw, TriangleExclamationPoint, X } from "lucide-react";
import type { Messages } from "@/messages/en";
import {
  diffPlans,
  formatTime,
  planAfterMissedSession,
  planWeek,
  type PlanResult,
  type StudyBlock,
} from "@/lib/planner";
import { basePersonalEvents, demoTasks, extraTraining, lessonEvents } from "@/lib/demo-week";
import { fill } from "@/lib/format";
import { subjectColor } from "@/components/SubjectDot";

type T = Messages["planner"];
type Toggle = "training" | "missed" | "testMoved";

const DAY_START = 8 * 60;
const DAY_END = 21 * 60 + 30;
const PX_PER_MIN = 0.72;
const HEIGHT = (DAY_END - DAY_START) * PX_PER_MIN;
const HOURS = Array.from({ length: 14 }, (_, i) => 8 + i);

const top = (m: number) => (m - DAY_START) * PX_PER_MIN;

function formatHours(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function computePlan(toggles: Record<Toggle, boolean>): PlanResult {
  const events = [...lessonEvents, ...basePersonalEvents, ...(toggles.training ? [extraTraining] : [])];
  const tasks = demoTasks.map((task) =>
    toggles.testMoved && task.id === "math-test" ? { ...task, dueDay: 2 } : task,
  );
  return toggles.missed ? planAfterMissedSession(events, tasks) : planWeek(events, tasks);
}

export function PlannerDemo({ t, subjects }: { t: T; subjects: Messages["subjects"] }) {
  const reduce = useReducedMotion();
  const [toggles, setToggles] = useState<Record<Toggle, boolean>>({ training: false, missed: false, testMoved: false });
  const [plan, setPlan] = useState<PlanResult>(() => computePlan({ training: false, missed: false, testMoved: false }));
  const [changed, setChanged] = useState<Set<string>>(new Set());
  const [summary, setSummary] = useState<string>(() => {
    const minutes = plan.blocks.reduce((sum, b) => sum + (b.end - b.start), 0);
    return fill(t.summaryInitial, { sessions: plan.blocks.length, hours: formatHours(minutes) });
  });
  const clearTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(clearTimer.current), []);

  /** Re-run the scheduler and describe what changed compared with the current plan. */
  const apply = (next: Record<Toggle, boolean>) => {
    const nextPlan = computePlan(next);
    // Compare by the underlying session (ignore done/missed suffixes) so moves are counted fairly.
    const base = (id: string) => id.split(":")[0]!;
    const norm = (blocks: StudyBlock[]) => blocks.map((b) => ({ ...b, id: base(b.id) }));
    const d = diffPlans(norm(plan.blocks), norm(nextPlan.blocks));
    const before = new Map(plan.blocks.map((b) => [base(b.id), b]));
    const moved = new Set(
      nextPlan.blocks
        .filter((b) => {
          const old = before.get(base(b.id));
          return !old || old.day !== b.day || old.start !== b.start;
        })
        .map((b) => b.id),
    );
    setToggles(next);
    setPlan(nextPlan);
    setChanged(moved);
    setSummary(
      d.moved + d.added + d.removed === 0
        ? t.summaryNoChange
        : fill(t.summaryChanged, { moved: d.moved, added: d.added, removed: d.removed }),
    );
    clearTimeout(clearTimer.current);
    clearTimer.current = setTimeout(() => setChanged(new Set()), 1800);
  };

  const personal = [...basePersonalEvents, ...(toggles.training ? [extraTraining] : [])];
  const deadlines = demoTasks
    .map((task) => (toggles.testMoved && task.id === "math-test" ? { ...task, dueDay: 2 } : task))
    .sort((a, b) => a.dueDay - b.dueDay);

  const toggle = (key: Toggle) => apply({ ...toggles, [key]: !toggles[key] });
  const reset = () => apply({ training: false, missed: false, testMoved: false });
  const anyOn = toggles.training || toggles.missed || toggles.testMoved;

  return (
    <div className="surface rounded-[28px] p-3 sm:p-5">
      <div className="flex flex-col gap-3 px-2 pt-1 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="planner-controls" className="text-[0.875rem] font-[560] text-ink">
          {t.controlsLabel}
        </p>
        <button
          type="button"
          onClick={reset}
          disabled={!anyOn}
          className="inline-flex items-center gap-1.5 self-start text-[0.8125rem] text-ink-2 hover:text-ink disabled:opacity-40 sm:self-auto"
        >
          <RotateCcw size={14} aria-hidden /> {t.reset}
        </button>
      </div>
      <div role="group" aria-labelledby="planner-controls" className="flex flex-wrap gap-2 px-2 pb-5">
        {(Object.keys(t.controls) as Toggle[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={toggles[key]}
            data-testid={`planner-toggle-${key}`}
            onClick={() => toggle(key)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-left text-[0.8125rem] font-[520] transition-colors ${
              toggles[key]
                ? "border-indigo bg-indigo/15 text-ink"
                : "border-line bg-white/[0.02] text-ink-2 hover:border-[#36425f] hover:text-ink"
            }`}
          >
            <span
              aria-hidden
              className={`flex size-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                toggles[key] ? "border-indigo bg-indigo text-white" : "border-[#46526f]"
              }`}
            >
              {toggles[key] && <Check size={11} strokeWidth={3} />}
            </span>
            {t.controls[key]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        {/* Calendar */}
        <div className="min-w-0 overflow-x-auto rounded-[20px] border border-line bg-surface">
          <div className="min-w-[620px]">
            <div className="grid grid-cols-[44px_repeat(5,minmax(0,1fr))] border-b border-line">
              <span />
              {t.days.map((d, i) => (
                <span key={d} className="py-2.5 text-center text-[0.75rem] font-[560] text-ink-2">
                  <abbr title={t.daysLong[i]} className="no-underline">
                    {d}
                  </abbr>
                </span>
              ))}
            </div>
            <div className="relative grid grid-cols-[44px_minmax(0,1fr)]" style={{ height: HEIGHT + 8 }}>
              <div className="relative">
                {HOURS.map((h) => (
                  <span
                    key={h}
                    className="absolute right-2 -translate-y-1/2 text-[10px] text-ink-3 tabular-nums"
                    style={{ top: top(h * 60) + 4 }}
                  >
                    {String(h).padStart(2, "0")}
                  </span>
                ))}
              </div>
              <div className="relative mt-1" data-testid="planner-grid">
                {HOURS.map((h) => (
                  <span key={h} aria-hidden className="absolute inset-x-0 border-t border-line/45" style={{ top: top(h * 60) }} />
                ))}
                <div aria-hidden className="absolute inset-0 grid grid-cols-5">
                  {t.days.map((d) => (
                    <span key={d} className="border-l border-line/45" />
                  ))}
                </div>

                {/* Lessons */}
                {lessonEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="absolute overflow-hidden rounded-[6px] bg-white/[0.045] px-1.5 text-[9.5px] leading-[1.1] text-ink-3"
                    style={{
                      left: `calc(${ev.day * 20}% + 3px)`,
                      width: "calc(20% - 6px)",
                      top: top(ev.start),
                      height: (ev.end - ev.start) * PX_PER_MIN - 2,
                      paddingTop: 3,
                    }}
                  >
                    <span className="block truncate">{subjects[ev.labelKey as keyof typeof subjects]}</span>
                  </div>
                ))}

                {/* Personal events */}
                <AnimatePresence>
                  {personal.map((ev) => (
                    <motion.div
                      key={ev.id}
                      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      data-testid={`planner-event-${ev.id}`}
                      className="absolute overflow-hidden rounded-[8px] border border-white/15 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.06)_0_6px,rgb(255_255_255/0.025)_6px_12px)] px-1.5 py-1 text-[10.5px] leading-tight text-ink"
                      style={{
                        left: `calc(${ev.day * 20}% + 3px)`,
                        width: "calc(20% - 6px)",
                        top: top(ev.start),
                        height: (ev.end - ev.start) * PX_PER_MIN - 2,
                      }}
                    >
                      <span className="block truncate font-[560]">{t.events[ev.labelKey as keyof typeof t.events]}</span>
                      <span className="block text-ink-2">{formatTime(ev.start)}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Study sessions: positioned by the scheduler, animated to their new slot. */}
                <AnimatePresence>
                  {plan.blocks.map((b) => {
                    const task = demoTasks.find((x) => x.id === b.taskId);
                    const color = subjectColor(task?.subject ?? "math");
                    const label = t.tasks[b.taskId as keyof typeof t.tasks] ?? b.taskId;
                    const highlight = changed.has(b.id);
                    return (
                      <motion.div
                        key={b.id}
                        data-testid="planner-block"
                        data-day={b.day}
                        data-start={b.start}
                        data-end={b.end}
                        data-status={b.status}
                        aria-label={fill(t.sessionLabel, {
                          task: label,
                          day: t.daysLong[b.day] ?? "",
                          start: formatTime(b.start),
                          end: formatTime(b.end),
                        })}
                        role="img"
                        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                          left: `calc(${b.day * 20}% + 3px)`,
                          top: top(b.start),
                          height: (b.end - b.start) * PX_PER_MIN - 2,
                        }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
                        className={`absolute flex items-start gap-1 overflow-hidden rounded-[8px] px-1.5 py-1 text-[10.5px] leading-tight ${
                          b.status === "missed"
                            ? "border border-dashed border-coral/70 text-ink-3"
                            : b.status === "done"
                              ? "text-ink-3"
                              : "text-ink"
                        }`}
                        style={{
                          width: "calc(20% - 6px)",
                          background:
                            b.status === "planned"
                              ? `color-mix(in oklab, ${color} 30%, #151c31)`
                              : b.status === "done"
                                ? "rgb(54 211 153 / 0.1)"
                                : "transparent",
                          borderLeft: b.status === "planned" ? `3px solid ${color}` : undefined,
                          boxShadow: highlight ? `0 0 0 2px ${color}, 0 0 18px -2px ${color}` : undefined,
                        }}
                      >
                        {b.status === "done" && <Check size={11} className="mt-px shrink-0 text-mint" aria-hidden />}
                        {b.status === "missed" && <X size={11} className="mt-px shrink-0 text-coral" aria-hidden />}
                        <span className={`truncate font-[540] ${b.status !== "planned" ? "line-through" : ""}`}>{label}</span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">
          <p
            aria-live="polite"
            data-testid="planner-summary"
            className="rounded-[16px] border border-indigo/30 bg-indigo/10 px-4 py-3 text-[0.875rem] leading-snug text-ink"
          >
            {summary}
          </p>
          {plan.unscheduled.map((u) => (
            <p key={u.taskId} className="flex gap-2 rounded-[16px] border border-amber/30 bg-amber/10 px-4 py-3 text-[0.8125rem] text-ink">
              <TriangleExclamationPoint size={15} className="mt-0.5 shrink-0 text-amber" aria-hidden />
              {fill(t.unscheduled, { task: t.tasks[u.taskId as keyof typeof t.tasks] ?? u.taskId, minutes: u.minutes })}
            </p>
          ))}
          <div className="rounded-[16px] border border-line px-4 py-3.5">
            <p className="text-[0.8125rem] font-[560] text-ink">{t.deadlinesTitle}</p>
            <ul className="mt-2.5 flex flex-col gap-2">
              {deadlines.map((task) => (
                <li key={task.id} className="flex items-center gap-2.5 text-[0.8125rem]">
                  <span aria-hidden className="size-2 rounded-full" style={{ background: subjectColor(task.subject) }} />
                  <span className="flex-1 text-ink-2">{t.tasks[task.id as keyof typeof t.tasks]}</span>
                  <span className="text-ink-3">{t.days[task.dueDay]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[16px] border border-line px-4 py-3.5">
            <p className="text-[0.8125rem] font-[560] text-ink">{t.rulesTitle}</p>
            <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-4 text-[0.8125rem] text-ink-2 marker:text-ink-3">
              {t.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 px-1 text-[0.75rem] text-ink-3">
            <li className="flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-[3px] bg-white/10" /> {t.legend.lesson}
            </li>
            <li className="flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-[3px] border border-white/25 bg-white/10" /> {t.legend.personal}
            </li>
            <li className="flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-[3px] bg-indigo" /> {t.legend.study}
            </li>
            <li className="flex items-center gap-1.5">
              <Check size={11} className="text-mint" aria-hidden /> {t.legend.done}
            </li>
            <li className="flex items-center gap-1.5">
              <X size={11} className="text-coral" aria-hidden /> {t.legend.missed}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
