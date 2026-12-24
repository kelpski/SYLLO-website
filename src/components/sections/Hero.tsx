"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { BookOpen, Dumbbell, FlaskConical, GraduationCap, Languages } from "lucide-react";
import type { Messages } from "@/messages/en";
import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import { MobileDashboard, ROW_WINDOWS } from "@/components/mockups/MobileDashboard";
import { useMediaQuery } from "@/lib/use-media-query";

type CardKey = keyof Messages["hero"]["cards"];

interface CardSpec {
  key: CardKey;
  icon: typeof BookOpen;
  color: string;
  /** Start position relative to the phone centre (design px) and tilt. */
  from: { x: number; y: number; r: number };
  /** Where it lands inside the phone. */
  to: { x: number; y: number };
  window: [number, number];
}

// Targets line up with the dashboard's priority rows / progress ring.
const CARDS: CardSpec[] = [
  { key: "math", icon: BookOpen, color: "var(--color-indigo)", from: { x: -240, y: -170, r: -7 }, to: { x: 0, y: 77 }, window: [0.02, ROW_WINDOWS[0]![1]] },
  { key: "boxing", icon: Dumbbell, color: "var(--color-coral)", from: { x: 245, y: 230, r: 5 }, to: { x: 0, y: 233 }, window: [0.1, ROW_WINDOWS[3]![1]] },
  { key: "biology", icon: FlaskConical, color: "var(--color-amber)", from: { x: 250, y: -170, r: 6 }, to: { x: 0, y: 129 }, window: [0.06, ROW_WINDOWS[1]![1]] },
  { key: "english", icon: Languages, color: "var(--color-sky)", from: { x: 255, y: 40, r: -5 }, to: { x: 0, y: 181 }, window: [0.08, ROW_WINDOWS[2]![1]] },
];

function FloatingCard({
  spec,
  label,
  progress,
  compact,
}: {
  spec: CardSpec;
  label: Messages["hero"]["cards"][CardKey];
  progress: MotionValue<number>;
  compact: boolean;
}) {
  const [start, end] = spec.window;
  // On phones the stage is scaled down; pull cards in so they stay on screen.
  const fromX = compact ? Math.sign(spec.from.x) * Math.min(Math.abs(spec.from.x), 205) : spec.from.x;
  const x = useTransform(progress, [start, end], [fromX, spec.to.x]);
  const y = useTransform(progress, [start, end], [spec.from.y, spec.to.y]);
  const rotate = useTransform(progress, [start, end], [spec.from.r, 0]);
  const scale = useTransform(progress, [start, end], [1, 0.62]);
  const opacity = useTransform(progress, [start, end - 0.06, end], [1, 1, 0]);
  const Icon = spec.icon;
  return (
    <motion.div
      aria-hidden
      style={{ x, y, rotate, scale, opacity, translateX: "-50%", translateY: "-50%" }}
      className="absolute top-1/2 left-1/2 z-20 flex w-[218px] items-center gap-3 rounded-[18px] border border-line bg-card/95 p-3 shadow-[0_20px_40px_-18px_rgb(0_0_0/0.8)] backdrop-blur"
    >
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-[11px]"
        style={{ background: `color-mix(in oklab, ${spec.color} 18%, transparent)`, color: spec.color }}
      >
        <Icon size={17} />
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] leading-tight font-[560] tracking-[-0.01em] text-ink">{label.title}</span>
        <span className="block text-[12.5px] text-ink-3">{label.meta}</span>
      </span>
    </motion.div>
  );
}

/** A home-screen widget tile beside the phone: the "next test at a glance" promise. */
function HomeWidget({ t, progress }: { t: Messages["hero"]["widget"]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.5, 0.62], [0, 1]);
  const y = useTransform(progress, [0.5, 0.62], [24, 0]);
  return (
    <motion.div
      aria-hidden
      style={{ opacity, y }}
      className="absolute top-[57%] left-[17%] min-[380px]:left-[10%] sm:left-[2%] z-30 w-[176px] rounded-[26px] border border-white/10 bg-[#1d2442]/90 p-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl"
    >
      <p className="flex items-center gap-1.5 text-[12px] font-[560] text-lavender">
        <GraduationCap size={14} /> {t.label}
      </p>
      <p className="mt-3 text-[22px] leading-none font-semibold tracking-[-0.03em] text-ink">{t.subject}</p>
      <p className="mt-1.5 text-[13px] text-ink-2">{t.when}</p>
      <p className="mt-3 text-[15px] font-semibold text-sky">{t.days}</p>
    </motion.div>
  );
}

export function Hero({
  t,
  phone,
  signUpHref,
}: {
  t: Messages["hero"];
  phone: Messages["phone"];
  signUpHref: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const settled = useTransform(() => 1);
  const progress = reduce ? settled : scrollYProgress;
  const glow = useTransform(progress, [0, 0.6], [0.55, 1]);
  const compact = useMediaQuery("(max-width: 639px)");

  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <div ref={track} className={reduce ? "relative" : "relative h-[150svh] lg:h-[175vh]"}>
        <div
          className={`${reduce ? "" : "sticky top-0"} flex min-h-[100svh] items-center overflow-hidden pt-20 pb-6 lg:h-screen lg:pt-16 lg:pb-0`}
        >
          <div className="atmosphere" />
          <div className="container-page relative grid items-center gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-6">
            <div className="relative z-30 max-w-[600px]">
              <h1
                id="hero-title"
                className="text-[length:var(--text-display)] leading-[var(--text-display--line-height)] font-semibold tracking-[var(--text-display--letter-spacing)] text-balance"
              >
                {t.title}
                <span aria-hidden className="ml-[0.04em] inline-block size-[0.17em] translate-y-[-0.02em] rounded-[0.05em] bg-indigo align-baseline" />
                <span className="sr-only">.</span>
              </h1>
              <p className="mt-5 max-w-[34ch] text-[length:var(--text-lead)] leading-[var(--text-lead--line-height)] text-ink-2 sm:mt-7">
                {t.tagline}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-9">
                <a href={signUpHref} className="btn btn-primary">
                  {t.ctaPrimary}
                </a>
                <a href="#how" className="btn btn-secondary">
                  {t.ctaSecondary}
                </a>
              </div>
              <p className="mt-4 max-w-[44ch] text-[0.8125rem] leading-relaxed text-ink-3 sm:mt-6 sm:text-[0.875rem]">{t.note}</p>
            </div>

            <div className="relative h-[430px] sm:h-[600px] lg:h-[720px]">
              <div className="absolute top-1/2 left-1/2 h-[720px] w-[760px] -translate-x-1/2 -translate-y-1/2 scale-[0.6] sm:scale-[0.82] lg:scale-[0.86] xl:scale-100">
                <motion.div
                  aria-hidden
                  style={{ opacity: glow }}
                  className="absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(99_91_255/0.35),transparent)]"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <PhoneFrame label={t.phoneLabel}>
                    <MobileDashboard t={phone} progress={progress} />
                  </PhoneFrame>
                </div>
                <HomeWidget t={t.widget} progress={progress} />
                {CARDS.map((spec) => (
                  <FloatingCard key={spec.key} spec={spec} label={t.cards[spec.key]} progress={progress} compact={compact} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
