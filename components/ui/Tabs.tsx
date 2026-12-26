"use client";

import { useEffect, useRef, useState } from "react";

type Props<T extends string> = {
  label: string;
  items: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  /** Set when each item shows its own panel; leave out for a filter. */
  panelId?: string;
  className?: string;
};

/** Row of options with one underline that slides to the active item. */
export default function Tabs<T extends string>({ label, items, value, onChange, panelId, className = "" }: Props<T>) {
  const row = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState<{ x: number; w: number } | null>(null);

  useEffect(() => {
    const el = row.current!;
    const place = () => {
      const on = el.querySelector<HTMLElement>("[data-on=true]");
      if (on) setBar({ x: on.offsetLeft, w: on.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    for (const c of el.querySelectorAll("button")) ro.observe(c);
    return () => ro.disconnect();
  }, [value]);

  function keys(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step || !panelId) return;
    e.preventDefault();
    const next = items[(items.findIndex((i) => i.id === value) + step + items.length) % items.length];
    onChange(next.id);
    row.current!.querySelector<HTMLElement>(`[data-id="${next.id}"]`)?.focus();
  }

  return (
    <div className={`overflow-x-auto overflow-y-hidden [scrollbar-width:none] ${className}`}>
      <div ref={row} role={panelId ? "tablist" : "group"} aria-label={label} onKeyDown={keys} className="relative flex w-max gap-6">
        {items.map((i) => {
          const on = i.id === value;
          const aria = panelId
            ? { role: "tab", id: `${panelId}-${i.id}`, "aria-selected": on, "aria-controls": panelId, tabIndex: on ? 0 : -1 }
            : { "aria-pressed": on };
          return (
            <button key={i.id} type="button" data-id={i.id} data-on={on} onClick={() => onChange(i.id)} {...aria}
              className={`min-h-12 whitespace-nowrap text-[15px] font-semibold -outline-offset-2 ${on ? "" : "opacity-75 hover:opacity-100"}`}>
              {i.label}
            </button>
          );
        })}
        {bar && <span aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-px origin-left bg-action transition-transform duration-300" style={{ transform: `translateX(${bar.x}px) scaleX(${bar.w})` }} />}
      </div>
    </div>
  );
}
