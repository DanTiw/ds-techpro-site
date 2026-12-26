"use client";

import { useEffect, useRef } from "react";

/** Fades content in once as it scrolls into view. Visible by default, so it is safe without JavaScript. */
export default function Reveal({ children, order = 0, className }: { children: React.ReactNode; order?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.reveal = "wait";
    const io = new IntersectionObserver(([e]) => {
      // Also reveal anything jumped past by an anchor link.
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      el.dataset.reveal = "in";
      io.disconnect();
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className} style={{ "--delay": `${order * 0.06}s` } as React.CSSProperties}>{children}</div>;
}
