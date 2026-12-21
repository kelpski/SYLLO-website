import type { ReactNode } from "react";

/**
 * A device frame drawn in CSS (no images). Width/height are the screen's design size;
 * scale the whole frame from the outside when you need it smaller.
 */
export function PhoneFrame({
  children,
  className,
  width = 300,
  height = 620,
  tone = "dark",
  label,
}: {
  children: ReactNode;
  className?: string;
  width?: number;
  height?: number;
  tone?: "dark" | "light";
  label?: string;
}) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={`relative shrink-0 rounded-[52px] bg-[#05070f] p-[9px] shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_40px_80px_-30px_rgb(0_0_0/0.9),0_24px_70px_-20px_rgb(99_91_255/0.35)] ${className ?? ""}`}
      style={{ width: width + 18, height: height + 18 }}
    >
      <div
        className={`relative h-full w-full overflow-hidden rounded-[43px] ${
          tone === "light" ? "bg-paper text-paper-ink" : "bg-bg text-ink"
        }`}
      >
        {children}
        <div
          aria-hidden
          className="absolute top-[10px] left-1/2 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[52px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]"
      />
    </div>
  );
}

export function StatusBar({ time, tone = "dark" }: { time: string; tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-paper-ink" : "text-ink";
  return (
    <div className={`flex h-[46px] items-center justify-between px-7 pt-1 text-[13px] font-semibold ${color}`}>
      <span>{time}</span>
      <span aria-hidden className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
          <rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="14" height="7" rx="1.8" fill="currentColor" />
          <rect x="21.5" y="3.5" width="1.5" height="4" rx="0.75" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}
