export default function Spinner({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 animate-spin ${className}`} fill="none" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity=".25" />
      <path d="M12 2.5A9.5 9.5 0 0 1 21.5 12" stroke="currentColor" />
    </svg>
  );
}
