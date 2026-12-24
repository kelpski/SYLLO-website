import { useId } from "react";
import { brand } from "@/brand";

/**
 * Brand mark: a rounded "Z" made of two strokes. The indigo lower stroke finishes in a check —
 * zero missed homework. Source artwork: SYLLO-app/packages/design-tokens/brand/zerrlo-mark.svg.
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
        <linearGradient id={`${id}-b`} x1="8" y1="16" x2="24" y2="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7A73FF" />
          <stop offset="1" stopColor="#5148E5" />
        </linearGradient>
      </defs>
      <path d="M8.5 8H23.5L15.5 16" stroke="#B8A5FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.5 16L8.5 24H19.5L24 19.5" stroke={`url(#${id}-b)`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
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
