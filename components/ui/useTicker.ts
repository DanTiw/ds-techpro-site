"use client";

import { useEffect, useRef, useState } from "react";

/** Counter for live-looking panels. Stops when paused, off screen, or if the visitor prefers reduced motion. */
export default function useTicker<T extends HTMLElement>(ms: number) {
  const ref = useRef<T>(null);
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(ref.current!);
    const t = setInterval(() => { if (seen && !document.hidden) setTick((n) => n + 1); }, ms);
    return () => { clearInterval(t); io.disconnect(); };
  }, [paused, ms]);

  return { ref, tick, paused, toggle: () => setPaused((p) => !p) };
}
