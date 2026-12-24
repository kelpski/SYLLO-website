/** Left-aligned section heading. `split` puts the supporting text beside the title on wide screens. */
export function SectionHeader({
  id,
  title,
  body,
  split = false,
  children,
}: {
  id: string;
  title: string;
  body?: string;
  split?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={split ? "grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-end lg:gap-10" : "max-w-[720px]"}>
      <h2
        id={id}
        className="max-w-[18ch] text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] font-semibold tracking-[var(--text-h2--letter-spacing)] text-balance"
      >
        {title}
      </h2>
      {(body || children) && (
        <div className={split ? "" : "mt-5"}>
          {body && (
            <p className="max-w-[54ch] text-[length:var(--text-lead)] leading-[var(--text-lead--line-height)] text-pretty text-ink-2">
              {body}
            </p>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
