export const Arrow = () => (
  <svg className="arrow size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
  </svg>
);

export function Mark({ className = "h-6 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 24" className={className} fill="none" aria-hidden="true">
      <path d="M6 8v4a6 6 0 0 0 6 6h8a6 6 0 0 0 6-6V8" stroke="var(--color-action)" strokeWidth="3" />
      <rect x="1.5" y="2.5" width="9" height="9" rx="2" fill="var(--color-ink)" />
      <rect x="21.5" y="2.5" width="9" height="9" rx="2" fill="var(--color-ink)" />
    </svg>
  );
}

/** Dark window that holds every product demo. */
export function Frame({ title, aside, children, className = "" }: { title: string; aside?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`on-dark overflow-hidden rounded-container bg-ink text-canvas ${className}`}>
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 border-b border-frame-line px-4 py-2 sm:px-6">
        <p className="data font-medium">{title}</p>
        <div className="flex items-center gap-4">{aside ?? <span className="data text-frame-muted">Sample data</span>}</div>
      </div>
      {children}
    </div>
  );
}

export type Tone = "live" | "alert" | "quiet";
const tones: Record<Tone, string> = {
  live: "bg-signal text-ink",
  alert: "bg-action text-ink",
  quiet: "text-canvas shadow-[inset_0_0_0_1px_var(--color-frame-line)]",
};
/** Status label for use inside a Frame. */
export const Tag = ({ tone, children }: { tone: Tone; children: React.ReactNode }) => (
  <span className={`inline-block whitespace-nowrap rounded-control px-2 text-[13px] font-semibold leading-6 ${tones[tone]}`}>{children}</span>
);
