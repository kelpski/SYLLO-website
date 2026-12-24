import type { KeyboardEvent } from "react";

/**
 * Arrow-key handling for a radio group (WAI-ARIA pattern): arrows move and select,
 * and only the checked radio is in the Tab order.
 */
export function radioKeyDown<V>(e: KeyboardEvent<HTMLElement>, values: readonly V[], current: V, select: (v: V) => void) {
  const i = values.indexOf(current);
  const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
  if (!step) return;
  e.preventDefault();
  const next = values[(i + step + values.length) % values.length]!;
  select(next);
  const group = e.currentTarget.closest('[role="radiogroup"]');
  requestAnimationFrame(() => group?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus());
}
