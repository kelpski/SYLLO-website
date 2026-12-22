import { MousePointerClick } from "lucide-react";

export function DemoBadge({ label }: { label: string }) {
  return (
    <span className="demo-badge">
      <MousePointerClick size={13} aria-hidden />
      {label}
    </span>
  );
}
