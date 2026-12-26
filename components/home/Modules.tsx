"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow, Frame, Tag } from "@/components/ui";
import Switch from "@/components/ui/Switch";
import Tabs from "@/components/ui/Tabs";
import { opsOrders, tonnes } from "@/lib/ops-data";

function Approvals() {
  const [credit, setCredit] = useState(true);
  const [cert, setCert] = useState(true);
  const [limit, setLimit] = useState(5);

  const routed = opsOrders.map((o) => ({
    ...o,
    to: cert && !o.certificate ? "Quality" : credit && o.overCredit ? "Finance" : o.discount > limit ? "Sales manager" : null,
  }));
  const auto = routed.filter((o) => !o.to).length;

  return (
    <Frame title="Approval rules">
      <div className="grid md:grid-cols-2">
        <div className="border-b border-frame-line p-4 sm:p-6 md:border-b-0 md:border-r">
          <Switch on={credit} onChange={setCredit}>Send over-limit accounts to finance</Switch>
          <Switch on={cert} onChange={setCert}>Hold batches without a certificate</Switch>
          <label className="mt-4 grid gap-2 border-t border-frame-line pt-4 text-[15px] font-medium">
            <span className="flex justify-between gap-4">Discount allowed without approval <output htmlFor="discount" className="data text-signal">{limit}%</output></span>
            <input id="discount" type="range" min={0} max={10} value={limit} onChange={(e) => setLimit(Number(e.target.value))} className="h-10 w-full accent-signal" />
          </label>
        </div>
        <div className="p-4 sm:p-6">
          <p role="status" className="pb-2 text-[15px]"><span className="data text-signal">{auto} of {routed.length}</span> orders go through without a person.</p>
          <ul>
            {routed.map((o) => (
              <li key={o.id} className="flex min-h-10 items-center justify-between gap-4 border-t border-frame-line">
                <span className="data">{o.id}</span>
                <span key={o.to ?? "auto"} className="animate-fade"><Tag tone={o.to === "Quality" ? "alert" : o.to ? "quiet" : "live"}>{o.to ?? "Automatic"}</Tag></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

const items = [
  { sku: "SKU-4092-AL", unit: "sheets", stock: 640, daily: 16 },
  { sku: "SKU-2210-SS", unit: "bars", stock: 410, daily: 9 },
  { sku: "SKU-7715-MS", unit: "plates", stock: 180, daily: 7 },
];
const DAYS = 56;

function Forecast() {
  const [sku, setSku] = useState(0);
  const [lead, setLead] = useState(12);
  const [safety, setSafety] = useState(5);
  const [run, setRun] = useState({ sku: 0, lead: 12, safety: 5, n: 0 });

  const it = items[run.sku];
  const point = it.daily * (run.lead + run.safety);
  const day = Math.max(0, Math.floor((it.stock - point) / it.daily));
  const out = Math.floor(it.stock / it.daily);
  const stale = run.sku !== sku || run.lead !== lead || run.safety !== safety;
  const X = (d: number) => (d / DAYS) * 100;
  const Y = (s: number) => 100 - (s / it.stock) * 100;

  return (
    <Frame title="Reorder forecast">
      <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <form onSubmit={(e) => { e.preventDefault(); setRun({ sku, lead, safety, n: run.n + 1 }); }} className="grid content-start gap-4 border-b border-frame-line p-4 sm:p-6 md:border-b-0 md:border-r">
          <label className="grid gap-2 text-[15px] font-medium">Stock item
            <select id="forecast-sku" value={sku} onChange={(e) => setSku(Number(e.target.value))} className="field field-sm font-mono">
              {items.map((i, n) => <option key={i.sku} value={n}>{i.sku}</option>)}
            </select>
          </label>
          {([["lead", "Supplier lead time", lead, setLead, 30], ["safety", "Safety cover", safety, setSafety, 15]] as const).map(([id, text, v, set, max]) => (
            <label key={id} className="grid text-[15px] font-medium">
              <span className="flex justify-between gap-4">{text}<output htmlFor={id} className="data text-signal">{v} days</output></span>
              <input id={id} type="range" min={1} max={max} value={v} onChange={(e) => set(Number(e.target.value))} className="h-10 w-full accent-signal" />
            </label>
          ))}
          <button className="btn btn-sm bg-canvas text-ink">Run forecast</button>
          <p className="min-h-6 text-[13px] leading-6 text-frame-muted">{stale ? "Inputs changed. Run it again to update." : ""}</p>
        </form>
        <div className="p-4 sm:p-6">
          <div role="status" key={run.n} className="animate-fade">
            <p className="font-mono text-2xl font-medium tracking-tight sm:text-3xl">{day === 0 ? "Order today" : `Order by day ${day}`}</p>
            <p className="mt-2 text-[15px] leading-6 text-frame-muted">{it.sku} sells {it.daily} {it.unit} a day. At {point} {it.unit} left, a new order still arrives before the {run.safety}-day cover is used.</p>
          </div>
          <div className="relative mt-6 h-48 border-b border-l border-frame-line" role="img" aria-label={`Stock falls from ${it.stock} to zero by day ${out}. Reorder point is ${point}.`}>
            <svg key={run.n} viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full animate-fade overflow-visible" fill="none">
              <path d={`M0 ${Y(0)}V0L${X(out)} 100Z`} fill="var(--color-signal)" fillOpacity=".08" />
              <path d={`M0 0L${X(out)} 100`} stroke="var(--color-signal)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d={`M0 ${Math.max(0, Y(point))}H100`} stroke="var(--color-action)" strokeWidth="1.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="data absolute right-0 -translate-y-full bg-ink pl-2" style={{ top: `${Math.max(14, Y(point))}%` }}>Reorder at {point}</span>
            <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-action" style={{ left: `${X(day)}%`, top: `${Math.max(0, Y(it.stock - day * it.daily))}%` }} />
          </div>
          <div className="data flex justify-between text-frame-muted" aria-hidden="true"><span>Day 0</span><span>Day 28</span><span>Day 56</span></div>
        </div>
      </div>
    </Frame>
  );
}

const CAP = 16;
const loads = opsOrders.filter((o) => o.status !== "sent");

function Dispatch() {
  const [picked, setPicked] = useState<string[]>(["SO-10483", "SO-10485"]);
  const [pass, setPass] = useState(false);
  const total = loads.filter((o) => picked.includes(o.id)).reduce((t, o) => t + o.tonnes, 0);
  const over = total > CAP;

  return (
    <Frame title="Truck 07, dock 3">
      <div className="grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <fieldset disabled={pass} className="border-b border-frame-line md:border-b-0 md:border-r">
          <legend className="sr-only">Orders to load</legend>
          {loads.map((o) => (
            <label key={o.id} className={`flex min-h-14 items-center gap-4 border-b border-frame-line px-4 last:border-b-0 sm:px-6 ${pass ? "opacity-60" : "cursor-pointer hover:bg-raised"}`}>
              <input type="checkbox" checked={picked.includes(o.id)} onChange={(e) => setPicked(e.target.checked ? [...picked, o.id] : picked.filter((x) => x !== o.id))} className="size-5 shrink-0 accent-signal" />
              <span className="min-w-0 flex-1 truncate text-[15px] font-medium">{o.customer}</span>
              <span className="data hidden text-frame-muted sm:inline">Rack {o.rack}</span>
              <span className="data w-12 text-right">{tonnes(o.tonnes)}</span>
            </label>
          ))}
        </fieldset>
        <div className="grid content-start gap-4 p-4 sm:p-6">
          <p className="font-mono text-3xl font-medium tracking-tight">{tonnes(total)} <span className="text-base text-frame-muted">of {tonnes(CAP)}</span></p>
          <div className="h-2 overflow-hidden bg-frame-line"><div className={`h-full origin-left transition-transform duration-300 ${over ? "bg-action" : "bg-signal"}`} style={{ transform: `scaleX(${Math.min(1, total / CAP)})` }} /></div>
          <p role="status" className="min-h-[72px] text-[15px] leading-6">
            {pass ? "Gate pass GP-2291 issued. The driver and the customers have been notified."
              : over ? `Over capacity by ${tonnes(total - CAP)}. Remove an order to release this truck.`
              : total ? `Room for another ${tonnes(CAP - total)}.` : "Choose at least one order."}
          </p>
          {pass
            ? <button type="button" onClick={() => setPass(false)} className="btn btn-sm btn-line">Recall truck</button>
            : <button type="button" disabled={over || !total} onClick={() => setPass(true)} className="btn btn-sm bg-canvas text-ink">Release truck</button>}
        </div>
      </div>
    </Frame>
  );
}

const modules = {
  approvals: { View: Approvals, service: "Workflow automation", text: "Your rules decide which orders need a person. Everything else moves on by itself, with a record of why.", gets: ["Rules your own team can change", "Links to email, accounting and stock systems", "A log entry for every decision"], href: "/demo/#workflow", link: "Run a full order workflow" },
  forecast: { View: Forecast, service: "Analytics dashboards", text: "Stock, sales and supplier times on one screen, so a buyer sees what to order and by when.", gets: ["One agreed definition for each figure", "Filters by region, product and period", "Access limited to the right people"], href: "/demo/#dashboard", link: "Explore a sales dashboard" },
  dispatch: { View: Dispatch, service: "Custom SaaS development", text: "When no packaged product fits how your yard works, we design and build one, for your staff or for you to sell.", gets: ["Design, build and launch", "User accounts, roles and billing", "Upkeep after release"], href: "/demo/#app", link: "Use a dispatch app" },
};
type Id = keyof typeof modules;

export default function Modules() {
  const [id, setId] = useState<Id>("approvals");
  const m = modules[id];
  return (
    <>
      <Tabs label="Services" panelId="module" value={id} onChange={setId} className="mt-8 border-b border-line"
        items={(Object.keys(modules) as Id[]).map((k) => ({ id: k, label: modules[k].service }))} />
      <div id="module" role="tabpanel" aria-labelledby={`module-${id}`} className="pt-8">
        <div key={id} className="grid animate-fade gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-10">
          <div>
            <h3 className="text-xl">{m.service}</h3>
            <p className="mt-2 max-w-[60ch] leading-7 text-muted">{m.text}</p>
            <ul className="mt-6 border-t border-line text-[15px]">
              {m.gets.map((g) => <li key={g} className="border-b border-line py-2 leading-6">{g}</li>)}
            </ul>
            <Link href={m.href} className="mt-4 inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-line-strong underline-offset-8 hover:decoration-ink">{m.link}<Arrow /></Link>
          </div>
          <m.View />
        </div>
      </div>
    </>
  );
}
