/** On/off control for use inside a Frame. */
export default function Switch({ on, onChange, children, disabled }: { on: boolean; onChange: (on: boolean) => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={on} disabled={disabled} onClick={() => onChange(!on)}
      className="flex min-h-12 w-full items-center justify-between gap-4 text-left text-[15px] font-medium leading-6 disabled:opacity-60">
      {children}
      <span aria-hidden="true" className={`relative h-6 w-11 shrink-0 rounded-control border ${on ? "border-signal bg-signal" : "border-canvas/60"}`}>
        <span className={`absolute left-[3px] top-[3px] size-4 rounded-[3px] transition-transform duration-200 ${on ? "translate-x-5 bg-ink" : "bg-canvas"}`} />
      </span>
    </button>
  );
}
