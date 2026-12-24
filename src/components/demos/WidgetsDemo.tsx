"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  Camera,
  Clock,
  CloudSun,
  FileText,
  Folder,
  Image as ImageIcon,
  MapPin,
  Headphones,
} from "lucide-react";
import type { Messages } from "@/messages/en";
import { PhoneFrame, StatusBar } from "@/components/mockups/PhoneFrame";
import { subjectColor } from "@/components/SubjectDot";
import { LogoMark } from "@/components/Logo";
import { fill } from "@/lib/format";
import { radioKeyDown } from "@/lib/radio-keys";

type T = Messages["widgets"];
type Kind = keyof T["names"];
type Size = keyof T["sizes"];
type Appearance = keyof T["appearances"];

const KINDS: Kind[] = ["tests", "homework", "today"];
const SIZES: Size[] = ["small", "medium", "large"];
const DIMENSIONS: Record<Size, { w: number; h: number }> = {
  small: { w: 128, h: 128 },
  medium: { w: 272, h: 128 },
  large: { w: 272, h: 288 },
};

function WidgetBody({
  kind,
  size,
  light,
  t,
}: {
  kind: Kind;
  size: Size;
  light: boolean;
  t: T;
}) {
  const muted = light ? "text-paper-ink-2" : "text-ink-3";
  const strong = light ? "text-paper-ink" : "text-ink";
  const rowBg = light ? "bg-paper-2" : "bg-white/[0.05]";

  if (kind === "today") {
    const count = size === "small" ? 2 : size === "medium" ? 3 : 4;
    const items = t.today.items.slice(0, count);
    const rest = t.today.items.length - count;
    return (
      <div className="flex h-full flex-col">
        <p className={`text-[11px] font-[560] ${muted}`}>{t.today.date}</p>
        <ul className={`mt-1.5 flex flex-1 flex-col gap-1 ${size === "medium" ? "" : ""}`}>
          {items.map((item, i) => (
            <li key={item.title} className={`flex items-center gap-2 ${size === "large" ? `rounded-[10px] ${rowBg} px-2.5 py-2` : ""}`}>
              <span aria-hidden className="h-4 w-[3px] shrink-0 rounded-full" style={{ background: ["#36D399", "#635BFF", "#FF5964", "#B8A5FF"][i] }} />
              <span className={`min-w-0 flex-1 truncate text-[12px] font-[540] ${strong}`}>{item.title}</span>
              {size !== "small" && <span className={`text-[11px] ${muted}`}>{item.meta}</span>}
            </li>
          ))}
        </ul>
        {rest > 0 && <p className={`text-[10.5px] ${muted}`}>{fill(t.today.more, { count: rest })}</p>}
      </div>
    );
  }

  if (kind === "tests") {
    const items = t.tests.items.slice(0, size === "small" ? 1 : size === "medium" ? 2 : 3);
    return (
      <div className="flex h-full flex-col">
        <p className={`text-[11px] font-[560] ${muted}`}>{t.names.tests}</p>
        <ul className={`mt-2 flex flex-1 ${size === "medium" ? "gap-2" : "flex-col gap-1.5"}`}>
          {items.map((item) => (
            <li
              key={item.title}
              className={`flex-1 rounded-[12px] px-2.5 py-2 ${size === "small" ? "flex flex-col justify-between" : ""}`}
              style={{ background: `color-mix(in oklab, ${subjectColor(item.subject)} ${light ? 14 : 22}%, transparent)` }}
            >
              <p className={`text-[12.5px] font-[560] ${strong}`}>{item.title}</p>
              <p className={`text-[11px] ${muted}`}>{item.when}</p>
              {size !== "medium" && <p className={`mt-1 text-[18px] font-semibold tracking-[-0.02em] ${strong}`}>{item.days}</p>}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Homework for tomorrow.
  const count = size === "small" ? 2 : size === "medium" ? 3 : 4;
  const items = t.homework.items.slice(0, count);
  const rest = t.homework.items.length - count;
  return (
    <div className="flex h-full flex-col">
      <p className={`text-[11px] font-[560] ${muted}`}>{t.names.homework}</p>
      <p className={`text-[11px] ${muted}`}>{t.homework.date}</p>
      <ul className="mt-2 flex flex-1 flex-col gap-1.5">
        {items.map((item) => (
          <li key={item.title} className={`flex items-center gap-2 ${size === "large" ? `rounded-[10px] ${rowBg} px-2.5 py-2` : ""}`}>
            <span aria-hidden className="h-4 w-[3px] shrink-0 rounded-full" style={{ background: subjectColor(item.subject) }} />
            <span className={`min-w-0 flex-1 truncate text-[12px] font-[540] ${strong}`}>{item.title}</span>
          </li>
        ))}
      </ul>
      {rest > 0 && size !== "large" && <p className={`text-[10.5px] ${muted}`}>{fill(t.homework.more, { count: rest })}</p>}
    </div>
  );
}

const APP_ICONS = [ImageIcon, Headphones, MapPin, FileText, Camera, Clock, CloudSun, Folder];

function Segmented<V extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: V;
  options: Array<{ value: V; label: string }>;
  onChange: (v: V) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-[0.8125rem] text-ink-3" id={`seg-${label}`}>
        {label}
      </p>
      <div role="radiogroup" aria-labelledby={`seg-${label}`} className="segmented flex-wrap">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            tabIndex={value === o.value ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => radioKeyDown(e, options.map((x) => x.value), value, onChange)}
            className={value === o.value ? "bg-white/[0.09]" : "hover:text-ink"}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function WidgetsDemo({ t, phoneTime, intro }: { t: T; phoneTime: string; intro?: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [kind, setKind] = useState<Kind>("tests");
  const [size, setSize] = useState<Size>("medium");
  const [appearance, setAppearance] = useState<Appearance>("dark");
  const light = appearance === "light";
  const dim = DIMENSIONS[size];
  const iconCount = size === "large" ? 4 : size === "medium" ? 12 : 12;

  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
      <div className="flex min-w-0 flex-col gap-6">
        {intro && <div className="mb-4">{intro}</div>}
        <Segmented
          label={t.widgetLabel}
          value={kind}
          onChange={setKind}
          options={KINDS.map((k) => ({ value: k, label: t.names[k] }))}
        />
        <Segmented label={t.sizeLabel} value={size} onChange={setSize} options={SIZES.map((s) => ({ value: s, label: t.sizes[s] }))} />
        <Segmented
          label={t.appearanceLabel}
          value={appearance}
          onChange={setAppearance}
          options={(["light", "dark"] as Appearance[]).map((a) => ({ value: a, label: t.appearances[a] }))}
        />
      </div>

      {/* Phones narrower than the 318px frame get a scaled-down mockup instead of a sideways scroll. */}
      <div className="flex min-w-0 justify-center max-[379px]:-mb-[90px]">
        <PhoneFrame
          className="origin-top max-[379px]:scale-[0.84]" tone={light ? "light" : "dark"} width={300} height={600}>
          <div
            className="absolute inset-0 transition-colors duration-500"
            style={{
              background: light
                ? "radial-gradient(120% 70% at 20% 0%, #dcd6ff 0%, #eef1fb 55%, #f7f8fc 100%)"
                : "radial-gradient(120% 70% at 20% 0%, #2a2470 0%, #121735 55%, #0b1020 100%)",
            }}
          />
          <div className="relative flex h-full flex-col">
            <StatusBar time={phoneTime} tone={light ? "light" : "dark"} />
            <div className="grid grid-cols-4 gap-x-4 gap-y-4 px-[14px] pt-3">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={`${kind}-${size}`}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.28 }}
                  data-testid="widget-preview"
                  data-size={size}
                  className={`rounded-[24px] p-3.5 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.45)] ${
                    size === "small" ? "col-span-2 row-span-2" : size === "medium" ? "col-span-4 row-span-2" : "col-span-4 row-span-4"
                  } ${light ? "bg-white/90" : "bg-[#151c31]/90 ring-1 ring-white/[0.06]"}`}
                  style={{ height: dim.h, backdropFilter: "blur(14px)" }}
                >
                  <WidgetBody kind={kind} size={size} light={light} t={t} />
                </motion.div>
              </AnimatePresence>
              {size === "small" && (
                <div className="col-span-2 row-span-2 grid grid-cols-2 gap-x-4 gap-y-4">
                  {[0, 1, 2, 3].map((i) => (
                    <AppIcon key={i} index={i} label={t.appIcons[i] ?? ""} light={light} />
                  ))}
                </div>
              )}
              {Array.from({ length: iconCount - (size === "small" ? 4 : 0) }).map((_, i) => {
                const index = (i + (size === "small" ? 4 : 0)) % APP_ICONS.length;
                return <AppIcon key={`icon-${i}`} index={index} label={t.appIcons[index] ?? ""} light={light} />;
              })}
            </div>
            <div className="mt-auto px-[14px] pb-5">
              <div className={`flex justify-around rounded-[26px] px-2 py-2.5 ${light ? "bg-white/50" : "bg-white/[0.08]"}`}>
                <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-[#0b1020]">
                  <LogoMark size={30} />
                </span>
                {[5, 2, 6].map((i) => (
                  <AppIcon key={i} index={i} light={light} />
                ))}
              </div>
            </div>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}

function AppIcon({ index, label, light }: { index: number; label?: string; light: boolean }) {
  const Icon = APP_ICONS[index % APP_ICONS.length] ?? BookOpen;
  return (
    <span className="flex flex-col items-center gap-1" aria-hidden>
      <span
        className={`flex size-[52px] items-center justify-center rounded-[14px] ${
          light ? "bg-white/80 text-paper-ink-2" : "bg-white/[0.09] text-ink-2"
        }`}
      >
        <Icon size={22} strokeWidth={1.7} />
      </span>
      {label !== undefined && (
        <span className={`max-w-[60px] truncate text-[9.5px] ${light ? "text-paper-ink" : "text-ink-2"}`}>{label}</span>
      )}
    </span>
  );
}
