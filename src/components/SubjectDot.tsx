import { subjectColors, type SubjectColorKey } from "@/design-tokens";

export function subjectColor(subject: string): string {
  return subjectColors[subject as SubjectColorKey] ?? subjectColors.math;
}

export function SubjectDot({ subject, className }: { subject: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-7 w-[3px] shrink-0 rounded-full ${className ?? ""}`}
      style={{ background: subjectColor(subject) }}
    />
  );
}
