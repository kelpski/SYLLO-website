"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { Messages } from "@/messages/en";

type Item = Messages["problem"]["items"][number];

// Scattered start positions (design px from stage centre) — deliberately untidy.
const SCATTER: Array<{ x: number; y: number; r: number }> = [
  { x: -150, y: -205, r: -8 },
  { x: 165, y: -185, r: 6 },
  { x: -205, y: -40, r: 5 },
  { x: 120, y: -55, r: -4 },
  { x: 205, y: 80, r: 9 },
  { x: -120, y: 110, r: -6 },
  { x: 60, y: 200, r: 4 },
  { x: -215, y: 220, r: -10 },
];

const ROW_H = 44;
const ROW_GAP = 6;
const GROUP_H = 34;
const GROUP_GAP = 10;
const PANEL_TOP = -232;

const KIND_TONE: Record<string, string> = {
  chem: "var(--color-amber)",
  room: "var(--color-sky)",
  boxing: "var(--color-coral)",
  bio: "var(--color-mint)",
  note: "var(--color-lavender)",
  math: "var(--color-indigo)",
  essay: "var(--color-coral)",
  cinema: "var(--color-lavender)",
};

/** Organised target positions: rows stacked under their group headers. */
function layout(items: Item[]) {
  const groups = ["today", "tomorrow", "week"] as const;
  const targets = new Map<string, number>();
  const headers: Array<{ key: (typeof groups)[number]; y: number }> = [];
  let y = PANEL_TOP + 20;
  for (const g of groups) {
    headers.push({ key: g, y });
    y += GROUP_H;
    for (const item of items.filter((i) => i.group === g)) {
      targets.set(item.id, y + ROW_H / 2);
      y += ROW_H + ROW_GAP;
    }
    y += GROUP_GAP;
  }
  return { targets, headers, bottom: y };
}

const WINDOW: [number, number] = [0.12, 0.62];

function ScatterItem({
  item,
  index,
  targetY,
  progress,
}: {
  item: Item;
  index: number;
  targetY: number;
  progress: MotionValue<number>;
}) {
  const from = SCATTER[index % SCATTER.length]!;
  const stagger = index * 0.02;
  const range: [number, number] = [WINDOW[0] + stagger, WINDOW[1] - 0.14 + stagger];
  const x = useTransform(progress, range, [from.x, 0]);
  const y = useTransform(progress, range, [from.y, targetY]);
  const rotate = useTransform(progress, range, [from.r, 0]);
  const width = useTransform(progress, range, [250, 392]);
  const kindOpacity = useTransform(progress, range, [1, 0]);
  const kindHeight = useTransform(progress, range, [12, 0]);
  const tone = KIND_TONE[item.id] ?? "var(--color-indigo)";

  return (
    <motion.li
      style={{ x, y, rotate, width, translateX: "-50%", translateY: "-50%" }}
      className="absolute top-1/2 left-1/2 flex h-[44px] items-center gap-3 rounded-[13px] border border-line bg-card px-3.5 shadow-[0_14px_30px_-18px_rgb(0_0_0/0.9)]"
    >
      <span aria-hidden className="h-6 w-[3px] shrink-0 rounded-full" style={{ background: tone }} />
      <span className="min-w-0 flex-1">
        <motion.span style={{ opacity: kindOpacity, height: kindHeight }} className="block overflow-hidden text-[10.5px] leading-none text-ink-3">
          {item.kind}
        </motion.span>
        <span className="block truncate text-[13.5px] font-[540] tracking-[-0.01em] text-ink">{item.title}</span>
      </span>
      <span className="shrink-0 text-[12px] text-ink-3">{item.meta}</span>
    </motion.li>
  );
}

export function Problem({ t }: { t: Messages["problem"] }) {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const done = useTransform(() => 1);
  const progress = reduce ? done : scrollYProgress;
  const [organised, setOrganised] = useState(Boolean(reduce));
  useMotionValueEvent(progress, "change", (v) => setOrganised(v > 0.45));

  const panelOpacity = useTransform(progress, [WINDOW[1] - 0.2, WINDOW[1]], [0, 1]);
  const resolvedOpacity = useTransform(progress, [WINDOW[1] - 0.05, WINDOW[1] + 0.05], [0, 1]);
  const { targets, headers, bottom } = layout(t.items);

  return (
    <section aria-labelledby="problem-title" className="relative">
      <div ref={track} className={reduce ? "relative" : "relative h-[220svh] lg:h-[240vh]"}>
        <div className={`${reduce ? "py-24" : "sticky top-0 lg:h-screen"} flex min-h-[100svh] items-center overflow-hidden`}>
          <div className="container-page grid items-center gap-6 pt-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 lg:pt-0">
            <div className="max-w-[520px]">
              <h2
                id="problem-title"
                className="text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] font-semibold tracking-[var(--text-h2--letter-spacing)] text-balance"
              >
                {t.title}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] leading-[var(--text-lead--line-height)] text-ink-2">{t.body}</p>
              <div className="mt-6 flex items-center gap-3" aria-live="polite">
                <span
                  className={`chip border transition-colors duration-500 ${
                    organised ? "border-mint/30 bg-mint/10 text-mint" : "border-coral/30 bg-coral/10 text-coral"
                  }`}
                >
                  <span aria-hidden className="size-1.5 rounded-full bg-current" />
                  {organised ? t.stateOrganised : t.stateScattered}
                </span>
              </div>
              <motion.p style={{ opacity: resolvedOpacity }} className="mt-5 hidden max-w-[40ch] text-[1rem] text-ink sm:block">
                {t.resolved}
              </motion.p>
            </div>

            <div className="relative h-[330px] sm:h-[520px] lg:h-[600px]">
              <div className="dot-grid absolute top-1/2 left-1/2 h-[560px] w-[620px] -translate-x-1/2 -translate-y-1/2 scale-[0.58] rounded-[28px] sm:scale-[0.9] lg:scale-100">
                <motion.div
                  aria-hidden
                  style={{ opacity: panelOpacity, top: `calc(50% + ${PANEL_TOP}px)`, height: bottom - PANEL_TOP + 8 }}
                  className="surface absolute left-1/2 w-[432px] -translate-x-1/2 rounded-[24px]"
                />
                {headers.map((h) => (
                  <motion.p
                    key={h.key}
                    aria-hidden
                    style={{ opacity: panelOpacity, top: `calc(50% + ${h.y}px)` }}
                    className="absolute left-1/2 w-[392px] -translate-x-1/2 pt-2 text-[12px] font-[560] text-ink-2"
                  >
                    {t.groups[h.key as keyof typeof t.groups]}
                  </motion.p>
                ))}
                <ul aria-label={organised ? t.stateOrganised : t.stateScattered}>
                  {t.items.map((item, i) => (
                    <ScatterItem
                      key={item.id}
                      item={item}
                      index={i}
                      targetY={targets.get(item.id) ?? 0}
                      progress={progress}
                    />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
