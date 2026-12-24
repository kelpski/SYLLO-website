import { useId } from "react";
import { brand } from "@/brand";

/**
 * Brand mark: an "S" made of two rounded strokes that read as two stacked plan blocks —
 * the lavender one (what's coming) resting on the indigo one (what's done next).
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
      <path d="M24 7.5H12.5a4.5 4.5 0 0 0 0 9h1" stroke="#B8A5FF" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M18.5 15.5h1a4.5 4.5 0 0 1 0 9H8" stroke={`url(#${id}-b)`} strokeWidth="4.5" strokeLinecap="round" />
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
