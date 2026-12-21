/**
 * Fictional demo week for the planner demo. All data is synthetic — no real school,
 * timetable or student. Labels are message keys, resolved per locale in the UI.
 */
import type { FixedEvent, PlannerTask } from "./planner";
import type { SubjectColorKey } from "@/design-tokens";

const t = (h: number, m = 0) => h * 60 + m;

/** Lesson slots of a fictional school day. */
const slots: Array<[number, number]> = [
  [t(8, 30), t(9, 10)],
  [t(9, 20), t(10, 0)],
  [t(10, 20), t(11, 0)],
  [t(11, 10), t(11, 50)],
  [t(12, 30), t(13, 10)],
  [t(13, 20), t(14, 0)],
  [t(14, 10), t(14, 50)],
];

const timetable: SubjectColorKey[][] = [
  ["math", "latvian", "english", "biology", "history", "physics"],
  ["chemistry", "math", "literature", "english", "computing", "economics", "latvian"],
  ["biology", "physics", "math", "latvian", "english"],
  ["math", "chemistry", "history", "literature", "biology", "computing"],
  ["english", "latvian", "physics", "math", "economics"],
];

export const lessonEvents: FixedEvent[] = timetable.flatMap((subjects, day) =>
  subjects.map((subject, i) => {
    const slot = slots[i] ?? slots[0]!;
    return {
      id: `lesson-${day}-${i}`,
      day,
      start: slot[0],
      end: slot[1],
      kind: "lesson" as const,
      labelKey: subject,
    };
  }),
);

export const basePersonalEvents: FixedEvent[] = [
  { id: "piano-wed", day: 2, start: t(16), end: t(17), kind: "personal", labelKey: "piano" },
  { id: "boxing-tue", day: 1, start: t(18), end: t(19, 30), kind: "personal", labelKey: "boxing" },
  { id: "boxing-thu", day: 3, start: t(18), end: t(19, 30), kind: "personal", labelKey: "boxing" },
  { id: "cinema-fri", day: 4, start: t(19), end: t(21, 30), kind: "personal", labelKey: "cinema" },
];

export const extraTraining: FixedEvent = {
  id: "training-wed",
  day: 2,
  start: t(18),
  end: t(19, 30),
  kind: "personal",
  labelKey: "training",
};

export interface DemoTask extends PlannerTask {
  subject: SubjectColorKey;
}

export const demoTasks: DemoTask[] = [
  { id: "math-test", subject: "math", dueDay: 3, minutes: 120, priority: 3 },
  { id: "bio-hw", subject: "biology", dueDay: 1, minutes: 40, priority: 2 },
  { id: "eng-vocab", subject: "english", dueDay: 2, minutes: 30, priority: 1 },
  { id: "lv-essay", subject: "latvian", dueDay: 4, minutes: 90, priority: 2 },
  { id: "phys-lab", subject: "physics", dueDay: 4, minutes: 60, priority: 2 },
];
