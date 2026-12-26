"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const clean = (p: string) => p.replace(/\/+$/, "") || "/";

// Thin progress bar for moving between pages. Same-page anchors don't trigger it.
export default function TopBar() {
  const path = usePathname();
  const [from, setFrom] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "going" | "done">("idle");

  useEffect(() => {
    function click(e: MouseEvent) {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target || a.origin !== location.origin || clean(a.pathname) === clean(location.pathname)) return;
      setFrom(location.pathname);
      setState("going");
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);

  const arrived = state === "going" && from !== null && clean(path) !== clean(from);
  useEffect(() => {
    if (!arrived) return;
    // Brief hold so an instant page change still reads as movement.
    const t = setTimeout(() => setState("done"), 200);
    return () => clearTimeout(t);
  }, [arrived]);
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), state === "done" ? 450 : 10000);
    return () => clearTimeout(t);
  }, [state]);

  return <div className="topbar" data-state={state} aria-hidden="true" />;
}
