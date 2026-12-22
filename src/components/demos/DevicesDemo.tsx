"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, RefreshCw } from "lucide-react";
import type { Messages } from "@/messages/en";
import { fill } from "@/lib/format";
import { LogoMark } from "@/components/Logo";

type T = Messages["devices"];
type Device = "phone" | "tablet" | "laptop";

function TaskList({
  t,
  device,
  done,
  onToggle,
  synced,
  dense,
}: {
  t: T;
  device: Device;
  done: Record<string, boolean>;
  onToggle: (id: string, from: Device) => void;
  synced: boolean;
  dense?: boolean;
}) {
  const count = t.tasks.filter((x) => done[x.id]).length;
  return (
    <div className={`flex h-full flex-col ${dense ? "p-3" : "p-4"}`}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <LogoMark size={dense ? 14 : 16} />
          <span className={`${dense ? "text-[11px]" : "text-[13px]"} font-semibold text-ink`}>{t.listTitle}</span>
        </span>
        <AnimatePresence>
          {synced && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1 rounded-full bg-mint/15 px-2 py-0.5 text-[10px] font-[560] text-mint"
            >
              <RefreshCw size={9} aria-hidden /> {t.synced}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <p className={`mt-0.5 ${dense ? "text-[10px]" : "text-[11.5px]"} text-ink-3`}>
        {fill(t.doneCount, { done: count, total: t.tasks.length })}
      </p>
      <ul className={`mt-2.5 flex flex-col ${dense ? "gap-1.5" : "gap-2"}`}>
        {t.tasks.map((task) => {
          const isDone = Boolean(done[task.id]);
          return (
            <li key={task.id}>
              <button
                type="button"
                aria-pressed={isDone}
                data-testid={`device-${device}-${task.id}`}
                onClick={() => onToggle(task.id, device)}
                className={`flex w-full items-center gap-2 rounded-[10px] bg-white/[0.04] text-left transition-colors hover:bg-white/[0.07] ${
                  dense ? "px-2 py-1.5" : "px-2.5 py-2"
                }`}
              >
                <span
                  aria-hidden
                  className={`flex shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
                    dense ? "size-3.5" : "size-4"
                  } ${isDone ? "border-mint bg-mint text-bg" : "border-[#46526f]"}`}
                >
                  {isDone && <Check size={dense ? 8 : 10} strokeWidth={3.5} />}
                </span>
                <span
                  className={`min-w-0 flex-1 truncate ${dense ? "text-[10.5px]" : "text-[12.5px]"} ${
                    isDone ? "text-ink-3 line-through" : "text-ink"
                  }`}
                >
                  {task.title}
                </span>
                {!dense && <span className="text-[10.5px] text-ink-3">{task.meta}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function DevicesDemo({ t }: { t: T }) {
  const [done, setDone] = useState<Record<string, boolean>>({ gloves: true });
  const [flash, setFlash] = useState<Device[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onToggle = (id: string, from: Device) => {
    setDone((d) => ({ ...d, [id]: !d[id] }));
    setFlash((["phone", "tablet", "laptop"] as Device[]).filter((d) => d !== from));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFlash([]), 1600);
  };

  const list = (device: Device, dense = false) => (
    <TaskList t={t} device={device} done={done} onToggle={onToggle} synced={flash.includes(device)} dense={dense} />
  );

  return (
    <div>
      <p className="mb-8 text-center text-[0.875rem] text-ink-3">{t.hint}</p>
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-end lg:justify-center lg:gap-8">
        {/* Laptop */}
        <figure className="w-full max-w-[560px]" aria-label={t.labels.laptop}>
          <div className="rounded-t-[18px] border border-[#2b3550] bg-[#05070f] p-2.5 pb-3">
            <div className="flex h-[300px] overflow-hidden rounded-[10px] bg-bg">
              <div className="hidden w-[130px] shrink-0 flex-col gap-2 border-r border-line bg-surface p-3 sm:flex" aria-hidden>
                <span className="flex items-center gap-1.5 text-[12px] font-semibold">
                  <LogoMark size={14} /> Syllo
                </span>
                {[70, 55, 62, 48].map((w, i) => (
                  <span key={i} className={`h-2 rounded-full ${i === 0 ? "bg-indigo/60" : "bg-white/10"}`} style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="flex-1">{list("laptop")}</div>
            </div>
          </div>
          <div aria-hidden className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-[12px] bg-gradient-to-b from-[#2b3550] to-[#141a2c]" />
          <figcaption className="mt-3 text-center text-[0.8125rem] text-ink-3">{t.labels.laptop}</figcaption>
        </figure>

        <div className="flex items-end gap-4 sm:gap-8">
          {/* Tablet */}
          <figure aria-label={t.labels.tablet}>
            <div className="w-[196px] rounded-[22px] border border-[#2b3550] bg-[#05070f] p-2 sm:w-[260px]">
              <div className="h-[250px] overflow-hidden rounded-[15px] bg-bg">{list("tablet", true)}</div>
            </div>
            <figcaption className="mt-3 text-center text-[0.8125rem] text-ink-3">{t.labels.tablet}</figcaption>
          </figure>
          {/* Phone */}
          <figure aria-label={t.labels.phone}>
            <div className="w-[124px] rounded-[26px] border border-[#2b3550] bg-[#05070f] p-1.5 sm:w-[150px]">
              <div className="h-[230px] overflow-hidden rounded-[20px] bg-bg pt-3">{list("phone", true)}</div>
            </div>
            <figcaption className="mt-3 text-center text-[0.8125rem] text-ink-3">{t.labels.phone}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
