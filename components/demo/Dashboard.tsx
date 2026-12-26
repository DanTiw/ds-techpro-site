"use client";

import { useEffect, useState } from "react";
import { ChartSkeleton } from "@/components/loading/Skeletons";
import Spinner from "@/components/loading/Spinner";
import { Frame } from "@/components/ui";
import { months, products, regions, sales, type Order } from "@/lib/demo-data";
import { money, site } from "@/lib/site";

const short = (n: number) => new Intl.NumberFormat(site.locale, { notation: "compact", maximumFractionDigits: 2 }).format(n);
const sum = (a: { amount: number }[]) => a.reduce((t, x) => t + x.amount, 0);

export default function Dashboard({ invoiced }: { invoiced: Order[] }) {
  const [region, setRegion] = useState("All");
  const [span, setSpan] = useState(12);
  const [active, setActive] = useState<number | null>(null);
  // Sample data has nothing to fetch, so Refresh shows a short stand-in for a real request.
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, [loading]);

  const first = 12 - span;
  const base = sales.filter((s) => s.month >= first && (region === "All" || s.region === region));
  const extra = invoiced.filter((o) => region === "All" || o.region === region);
  const rows = months.slice(first).map((name, i) => ({
    name,
    base: sum(base.filter((s) => s.month === first + i)),
    extra: first + i === 11 ? sum(extra) : 0,
  }));
  const total = sum(base) + sum(extra);
  const step = 2500000;
  const top = Math.ceil(Math.max(...rows.map((r) => r.base + r.extra)) / step) * step;
  const best = rows.reduce((a, b) => (b.base + b.extra > a.base + a.extra ? b : a));
  const byProduct = products.map((p) => ({ name: p, amount: sum(base.filter((s) => s.product === p)) + sum(extra.filter((o) => o.product === p)) }));
  const maxProduct = Math.max(...byProduct.map((p) => p.amount));
  const grow = "absolute inset-0 origin-bottom transition-transform duration-500";

  return (
    <Frame title="Sales" className="mt-8">
      <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[15px] leading-6 text-frame-muted">Sales, {span === 12 ? "last 12 months" : "last 6 months"}</p>
            <p className="font-mono text-[clamp(1.75rem,4.5vw,2.75rem)] font-medium leading-[56px] tracking-tight">{money(total)}</p>
            <p className="text-[15px] leading-6">Best month was {best.name}, at {money(best.base + best.extra)}.</p>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <label className="grid gap-2 text-[13px] font-medium leading-4">Region
              <select id="region" value={region} onChange={(e) => setRegion(e.target.value)} className="field field-sm">
                <option value="All">All regions</option>
                {regions.map((r) => <option key={r}>{r}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-[13px] font-medium leading-4">Period
              <select id="period" value={span} onChange={(e) => { setSpan(Number(e.target.value)); setActive(null); }} className="field field-sm">
                <option value={12}>12 months</option>
                <option value={6}>6 months</option>
              </select>
            </label>
            <button type="button" onClick={() => { setActive(null); setLoading(true); }} disabled={loading} className="btn btn-sm btn-line">
              {loading && <Spinner className="size-4" />}{loading ? "Refreshing" : "Refresh"}
            </button>
          </div>
        </div>

        {loading ? <ChartSkeleton /> : <div className="mt-8 grid animate-fade gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <ul className="flex flex-wrap gap-x-6 text-[13px] leading-6">
              <li className="flex items-center gap-2"><span className="size-3 bg-signal" />Existing sales</li>
              <li className="flex items-center gap-2"><span className="size-3 bg-action" />Added by your workflow</li>
            </ul>
            <div className="relative mt-8 h-64 sm:mt-6 sm:pl-14" onMouseLeave={() => setActive(null)}>
              {[0, 0.5, 1].map((t) => (
                <div key={t} className="absolute left-0 right-0 border-t border-frame-line" style={{ bottom: `${t * 100}%` }}>
                  <span className={`data absolute -top-6 left-0 bg-ink pr-2 text-frame-muted sm:-top-3 ${t === 1 ? "" : "max-sm:hidden"}`}>{short(top * t)}</span>
                </div>
              ))}
              <div className="relative flex h-full">
                {rows.map((r, i) => (
                  <button key={r.name} type="button" className="relative flex h-full min-w-0 flex-1 justify-center px-0.5 sm:px-1"
                    onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} onClick={() => setActive(i)}
                    aria-label={`${r.name}: ${money(r.base + r.extra)}`}>
                    <span className={`relative h-full w-full max-w-9 transition-opacity duration-200 ${active === null || active === i ? "" : "opacity-50"}`}>
                      <span className={`${grow} bg-action`} style={{ transform: `scaleY(${r.extra ? (r.base + r.extra) / top : 0})` }} />
                      <span className={`${grow} border-t-[3px] border-ink bg-signal`} style={{ transform: `scaleY(${r.base / top})` }} />
                    </span>
                  </button>
                ))}
                {active !== null && rows[active] && (
                  <div className="data pointer-events-none absolute -top-4 z-10 w-48 rounded-control bg-canvas px-4 py-2 text-ink"
                    style={active < rows.length / 2 ? { left: `${((active + 1) / rows.length) * 100}%` } : { right: `${((rows.length - active) / rows.length) * 100}%` }}>
                    <b>{rows[active].name}</b> {money(rows[active].base + rows[active].extra)}
                    {rows[active].extra > 0 && <><br />{money(rows[active].extra)} added</>}
                  </div>
                )}
              </div>
            </div>
            <div className="data mt-2 flex sm:pl-14 text-frame-muted" aria-hidden="true">
              {rows.map((r) => <span key={r.name} className="min-w-0 flex-1 text-center"><span className={span === 12 ? "sm:hidden" : "hidden"}>{r.name[0]}</span><span className={span === 12 ? "hidden sm:inline" : ""}>{r.name}</span></span>)}
            </div>
          </div>
          <div>
            <h3>Sales by product</h3>
            <ul className="mt-4 border-t border-frame-line">
              {byProduct.map((p) => (
                <li key={p.name} className="border-b border-frame-line py-4">
                  <p className="flex justify-between gap-4 text-[15px] leading-6"><span>{p.name}</span><span className="data">{money(p.amount)}</span></p>
                  <div className="mt-2 h-2 origin-left bg-signal transition-transform duration-500" style={{ transform: `scaleX(${p.amount / maxProduct})` }} />
                </li>
              ))}
            </ul>
          </div>
        </div>}

        <details className="mt-8">
          <summary className="py-2 text-[15px] font-semibold leading-6">Show the monthly figures as a table</summary>
          <table className="data mt-2 w-full max-w-xl text-left">
            <thead><tr className="border-b border-canvas/50"><th className="py-2">Month</th><th className="text-right">Existing</th><th className="text-right">Added</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.name} className="border-b border-frame-line"><td className="py-2">{r.name}</td><td className="text-right">{money(r.base)}</td><td className="text-right">{money(r.extra)}</td></tr>)}</tbody>
          </table>
        </details>
      </div>
    </Frame>
  );
}
