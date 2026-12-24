"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { CalendarDays, ChartColumn, GraduationCap, House, ListChecks, Sparkles } from "lucide-react";
import type { Messages } from "@/messages/en";
import { StatusBar } from "./PhoneFrame";

const toneColor: Record<string, string> = {
  indigo: "var(--color-indigo)",
  amber: "var(--color-amber)",
  sky: "var(--color-sky)",
  coral: "var(--color-coral)",
  mint: "var(--color-mint)",
};

/** Scroll windows (0–1 of the hero track) in which each priority row "lands" in the phone. */
export const ROW_WINDOWS: Array<[number, number]> = [
  [0.24, 0.34],
  [0.3, 0.4],
  [0.36, 0.46],
  [0.42, 0.52],
];
export const RING_WINDOW: [number, number] = [0.12, 0.56];

function Row({
  item,
  progress,
  window,
}: {
  item: Messages["phone"]["priorities"][number];
  progress?: MotionValue<number>;
  window: [number, number];
}) {
  const fallback = useTransform(() => 1);
  const p = progress ?? fallback;
  const opacity = useTransform(p, window, [0, 1]);
  const y = useTransform(p, window, [10, 0]);
  const color = toneColor[item.tone] ?? toneColor.indigo;
  return (
    <div className="relative h-[50px]">
      {/* Empty slot shown before the item lands. */}
      <div aria-hidden className="absolute inset-0 rounded-[14px] border border-dashed border-line/70" />
      <motion.div
        style={{ opacity, y }}
        className="absolute inset-0 flex items-center gap-3 rounded-[14px] bg-card px-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
      >
        <span className="h-7 w-[3px] shrink-0 rounded-full" style={{ background: color }} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-[560] tracking-[-0.01em] text-ink">{item.title}</span>
          <span className="block truncate text-[11.5px] text-ink-3">{item.meta}</span>
        </span>
        <span aria-hidden className="size-[18px] shrink-0 rounded-full border-[1.5px] border-[#3a4663]" />
      </motion.div>
    </div>
  );
}

export function MobileDashboard({ t, progress }: { t: Messages["phone"]; progress?: MotionValue<number> }) {
  const fallback = useTransform(() => 1);
  const p = progress ?? fallback;
  const ring = useTransform(p, RING_WINDOW, [0.04, 0.6]);
  const ringOpacity = useTransform(p, [RING_WINDOW[0], RING_WINDOW[0] + 0.06], [0.35, 1]);
  const nextOpacity = useTransform(p, [0.5, 0.6], [0.35, 1]);

  return (
    <div className="flex h-full flex-col">
      <StatusBar time={t.time} />
      <div className="flex-1 px-4 pt-2">
        <div className="flex items-start justify-between px-1">
          <div>
            <p className="text-[11.5px] text-ink-3">{t.date}</p>
            <p className="mt-0.5 text-[21px] leading-[1.15] font-semibold tracking-[-0.03em] text-ink">{t.greeting}</p>
          </div>
          <span
            aria-hidden
            className="mt-1 flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-lavender to-indigo text-[13px] font-semibold text-white"
          >
            E
          </span>
        </div>

        <div className="mt-4 grid grid-cols-[auto_1fr] items-center gap-3.5 rounded-[18px] bg-card px-3.5 py-3">
          <motion.svg width="54" height="54" viewBox="0 0 54 54" aria-hidden style={{ opacity: ringOpacity }}>
            <circle cx="27" cy="27" r="22" stroke="#232d47" strokeWidth="6" fill="none" />
            <motion.circle
              cx="27"
              cy="27"
              r="22"
              stroke="url(#ring-grad)"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              style={{ pathLength: ring, rotate: -90, transformOrigin: "50% 50%" }}
            />
            <defs>
              <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#B8A5FF" />
                <stop offset="1" stopColor="#635BFF" />
              </linearGradient>
            </defs>
          </motion.svg>
          <div>
            <p className="text-[11.5px] text-ink-3">{t.progressTitle}</p>
            <p className="text-[15px] font-semibold tracking-[-0.02em] text-ink">{t.progressValue}</p>
          </div>
        </div>

        <motion.div
          style={{ opacity: nextOpacity }}
          className="mt-2.5 rounded-[18px] border border-sky/25 bg-[linear-gradient(160deg,rgb(88_196_255/0.14),rgb(99_91_255/0.08))] p-3.5"
        >
          <p className="flex items-center gap-1.5 text-[11.5px] font-[560] text-sky">
            <GraduationCap size={13} aria-hidden /> {t.nextLabel}
          </p>
          <p className="mt-1.5 text-[15px] leading-tight font-semibold tracking-[-0.02em] text-ink">{t.nextTitle}</p>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-[12px] text-ink-2">{t.nextMeta}</p>
            <span className="inline-flex h-7 items-center rounded-full bg-white/10 px-3 text-[11.5px] font-[560] text-ink">
              {t.nextAction}
            </span>
          </div>
        </motion.div>

        <div className="mt-4 mb-2 flex items-baseline justify-between px-1">
          <p className="text-[13px] font-semibold tracking-[-0.01em] text-ink">{t.listTitle}</p>
          <p className="text-[11.5px] text-ink-3">{t.seeAll}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          {t.priorities.map((item, i) => (
            <Row key={item.id} item={item} progress={progress} window={ROW_WINDOWS[i] ?? [0, 0.01]} />
          ))}
        </div>
      </div>

      <BottomNav t={t.tabs} />
    </div>
  );
}

export function BottomNav({ t }: { t: Messages["phone"]["tabs"] }) {
  const tabs = [
    { key: "home", icon: House, label: t.home, active: true },
    { key: "calendar", icon: CalendarDays, label: t.calendar },
    { key: "ai", icon: Sparkles, label: t.ai, center: true },
    { key: "tasks", icon: ListChecks, label: t.tasks },
    { key: "insights", icon: ChartColumn, label: t.insights },
  ];
  return (
    <div className="px-3 pb-4">
      <div className="glass flex h-[58px] items-center justify-around rounded-[22px] px-1.5">
        {tabs.map(({ key, icon: Icon, label, active, center }) =>
          center ? (
            <span
              key={key}
              aria-label={label}
              className="-mt-6 flex size-[50px] items-center justify-center rounded-[18px] bg-[conic-gradient(from_210deg,#635BFF,#58C4FF,#B8A5FF,#635BFF)] p-[1.5px] shadow-[0_10px_24px_-8px_rgb(99_91_255/0.9)]"
            >
              <span className="flex size-full items-center justify-center rounded-[16.5px] bg-[#1d2142]">
                <Sparkles size={20} className="text-white" aria-hidden />
              </span>
            </span>
          ) : (
            <span key={key} className={`flex w-11 flex-col items-center gap-0.5 ${active ? "text-ink" : "text-ink-3"}`}>
              <Icon size={18} aria-hidden strokeWidth={active ? 2.2 : 1.8} />
              <span className="text-[9px] font-[540]">{label}</span>
            </span>
          ),
        )}
      </div>
    </div>
  );
}
