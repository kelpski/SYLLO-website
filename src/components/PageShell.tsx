import Link from "next/link";
import type { ReactNode } from "react";

/** Layout for secondary pages: a calm reading column under the floating nav. */
export function PageShell({
  title,
  lead,
  backHref,
  backLabel,
  children,
  aside,
}: {
  title: string;
  lead?: string;
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">
      <div className="atmosphere opacity-60" />
      <div className="container-page relative pt-36 pb-24 sm:pt-44 sm:pb-32">
        {backHref && backLabel && (
          <Link href={backHref} className="mb-8 inline-flex text-[0.875rem] text-ink-3 hover:text-ink">
            {backLabel}
          </Link>
        )}
        <h1 className="max-w-[20ch] text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] font-semibold tracking-[var(--text-h2--letter-spacing)] text-balance">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-[60ch] text-[length:var(--text-lead)] leading-[var(--text-lead--line-height)] text-ink-2">
            {lead}
          </p>
        )}
        <div className={aside ? "mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]" : "mt-14"}>
          <div className="min-w-0">{children}</div>
          {aside && <aside className="hidden lg:block">{aside}</aside>}
        </div>
      </div>
    </div>
  );
}
