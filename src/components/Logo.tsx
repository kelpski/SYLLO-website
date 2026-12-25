import { useId } from "react";
import { brand } from "@/brand";

/**
 * Brand mark: a rounded "W" made of two overlapping check strokes (lavender + indigo) —
 * everything in your week coming together. Source artwork: SYLLO-app/packages/design-tokens/brand/werloo-mark.svg.
 */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`${id}-b`} x1="16" y1="9" x2="26" y2="23" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7A73FF" />
          <stop offset="1" stopColor="#5148E5" />
        </linearGradient>
      </defs>
      <path d="M5.5 10.5 10.5 22.5 16 9.5" stroke="#B8A5FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 9.5 21.5 22.5 26.5 10.5" stroke={`url(#${id}-b)`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className, label = brand.name }: { className?: string; label?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <LogoMark size={26} />
      <span className="text-[1.1875rem] font-semibold tracking-[-0.03em] text-ink" aria-label={label}>
        {brand.name}
      </span>
    </span>
  );
}
