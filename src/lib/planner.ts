/**
 * A tiny, deterministic study scheduler used by the "A schedule that adapts to you" demo.
 *
 * It is intentionally small but real: given fixed commitments (lessons, training) and
 * assignments with deadlines and estimated effort, it splits work into sessions and places
 * them into free afternoon time, earliest deadline first, while respecting a daily study cap,
 * buffers around commitments and "spread work across days" as a soft preference.
 *
 * The product's full engine lives in SYLLO-app/packages/planning-engine. This copy only
 * exists so the website demo re-plans for real instead of animating pre-baked positions.
 *
 * Times are minutes from midnight. Days are indices into the visible week (0 = Monday).
 */

export interface FixedEvent {
  id: string;
  day: number;
  start: number;
  end: number;
  kind: "lesson" | "personal";
  /** Message key for the label (lesson subject or personal event). */
  labelKey: string;
}

export interface PlannerTask {
  id: string;
  /** Work must be finished before this day starts (due at the start of the school day). */
  dueDay: number;
  minutes: number;
  /** 1 (low) – 3 (high). Breaks ties between equal deadlines. */
  priority: 1 | 2 | 3;
}

export interface StudyBlock {
  /** Stable id: `${taskId}#${index}` so the UI can animate a block to its new place. */
  id: string;
  taskId: string;
  day: number;
  start: number;
  end: number;
  status: "planned" | "done" | "missed";
}

export interface PlannerOptions {
  days: number;
  /** First day that can still receive new sessions (earlier days are in the past). */
  startDay: number;
  windowStart: number;
  windowEnd: number;
  sessionMax: number;
  sessionMin: number;
  buffer: number;
  dailyCap: number;
}

export interface PlanResult {
  blocks: StudyBlock[];
  /** Work that could not fit before its deadline, in minutes per task. */
  unscheduled: Array<{ taskId: string; minutes: number }>;
}

interface Interval {
  start: number;
  end: number;
}

export const defaultPlannerOptions: PlannerOptions = {
  days: 5,
  startDay: 0,
  windowStart: 15 * 60 + 30,
  windowEnd: 21 * 60 + 30,
  sessionMax: 45,
  sessionMin: 20,
  buffer: 15,
  dailyCap: 120,
};

/** Subtract `cut` from every interval in `list`. */
function subtract(list: Interval[], cut: Interval): Interval[] {
  const out: Interval[] = [];
  for (const iv of list) {
    if (cut.end <= iv.start || cut.start >= iv.end) {
      out.push(iv);
      continue;
    }
    if (cut.start > iv.start) out.push({ start: iv.start, end: cut.start });
    if (cut.end < iv.end) out.push({ start: cut.end, end: iv.end });
  }
  return out;
}

/** Split an amount of work into roughly equal sessions, rounded to 5 minutes. */
export function splitIntoSessions(minutes: number, max: number, min: number): number[] {
  if (minutes <= 0) return [];
  const count = Math.max(1, Math.ceil(minutes / max));
  const base = Math.floor(minutes / count / 5) * 5;
  const sessions = Array.from({ length: count }, () => Math.max(base, Math.min(min, minutes)));
  // Hand the remainder to the earliest sessions so the total stays exact.
  let rest = minutes - sessions.reduce((a, b) => a + b, 0);
  for (let i = 0; rest > 0; i = (i + 1) % count) {
    const add = Math.min(5, rest);
    sessions[i] = (sessions[i] ?? 0) + add;
    rest -= add;
  }
  return sessions;
}

export function planWeek(
  events: FixedEvent[],
  tasks: PlannerTask[],
  options: Partial<PlannerOptions> = {},
  progress: Record<string, number> = {},
): PlanResult {
  const o = { ...defaultPlannerOptions, ...options };

  // Free time per day = study window minus commitments (with buffers).
  const free: Interval[][] = [];
  const used: number[] = [];
  for (let day = 0; day < o.days; day++) {
    let intervals: Interval[] = [{ start: o.windowStart, end: o.windowEnd }];
    for (const ev of events) {
      if (ev.day !== day) continue;
      intervals = subtract(intervals, { start: ev.start - o.buffer, end: ev.end + o.buffer });
    }
    free.push(intervals);
    used.push(0);
  }

  const ordered = [...tasks].sort(
    (a, b) => a.dueDay - b.dueDay || b.priority - a.priority || a.id.localeCompare(b.id),
  );

  const blocks: StudyBlock[] = [];
  const unscheduled: PlanResult["unscheduled"] = [];

  for (const task of ordered) {
    const remaining = Math.max(0, task.minutes - (progress[task.id] ?? 0));
    const sessions = splitIntoSessions(remaining, o.sessionMax, o.sessionMin);
    const daysUsedByTask = new Set<number>();
    let missing = 0;

    sessions.forEach((length, index) => {
      const lastDay = Math.min(task.dueDay - 1, o.days - 1);
      // Pass 1 spreads a task over different days; pass 2 allows doubling up.
      for (const spread of [true, false]) {
        // Candidate days, least-loaded first (ties: earliest), so work is balanced over the week.
        const candidates: number[] = [];
        for (let day = o.startDay; day <= lastDay; day++) candidates.push(day);
        candidates.sort((a, b) => (used[a] ?? 0) - (used[b] ?? 0) || a - b);
        for (const day of candidates) {
          if (spread && daysUsedByTask.has(day)) continue;
          if ((used[day] ?? 0) + length > o.dailyCap) continue;
          const dayFree = free[day] ?? [];
          const slot = dayFree.find((iv) => iv.end - iv.start >= length);
          if (!slot) continue;
          const block: StudyBlock = {
            id: `${task.id}#${index}`,
            taskId: task.id,
            day,
            start: slot.start,
            end: slot.start + length,
            status: "planned",
          };
          blocks.push(block);
          free[day] = subtract(dayFree, { start: block.start, end: block.end + 10 });
          used[day] = (used[day] ?? 0) + length;
          daysUsedByTask.add(day);
          return;
        }
      }
      missing += length;
    });

    if (missing > 0) unscheduled.push({ taskId: task.id, minutes: missing });
  }

  blocks.sort((a, b) => a.day - b.day || a.start - b.start);
  return { blocks, unscheduled };
}

/**
 * Simulate "it's Monday night and the evening session was skipped":
 * Monday's other sessions count as done, the missed one stays visible,
 * and everything still open is re-planned from Tuesday.
 */
export function planAfterMissedSession(
  events: FixedEvent[],
  tasks: PlannerTask[],
  options: Partial<PlannerOptions> = {},
): PlanResult {
  const base = planWeek(events, tasks, options);
  const monday = base.blocks.filter((b) => b.day === 0);
  // The evening session is the one that got skipped; earlier ones were completed.
  const missed = monday[monday.length - 1];
  const completed = monday.slice(0, -1);
  if (!missed) return base;

  const progress: Record<string, number> = {};
  for (const b of completed) progress[b.taskId] = (progress[b.taskId] ?? 0) + (b.end - b.start);

  const replanned = planWeek(events, tasks, { ...options, startDay: 1 }, progress);
  const past: StudyBlock[] = [
    { ...missed, id: `${missed.id}:missed`, status: "missed" },
    ...completed.map((b) => ({ ...b, id: `${b.id}:done`, status: "done" as const })),
  ];
  return {
    blocks: [...past, ...replanned.blocks].sort((a, b) => a.day - b.day || a.start - b.start),
    unscheduled: replanned.unscheduled,
  };
}

/** Count how many planned sessions changed day or time between two plans. */
export function diffPlans(previous: StudyBlock[], next: StudyBlock[]) {
  const before = new Map(previous.map((b) => [b.id, b]));
  let moved = 0;
  let added = 0;
  for (const b of next) {
    const old = before.get(b.id);
    if (!old) added++;
    else if (old.day !== b.day || old.start !== b.start) moved++;
  }
  const removed = previous.filter((b) => !next.some((n) => n.id === b.id)).length;
  return { moved, added, removed };
}

export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
