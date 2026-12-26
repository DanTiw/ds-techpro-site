"use client";

import { useState } from "react";
import { Frame, Tag, type Tone } from "@/components/ui";
import Tabs from "@/components/ui/Tabs";
import useTicker from "@/components/ui/useTicker";
import { opsOrders, tonnes, type OpsStatus } from "@/lib/ops-data";
import { money } from "@/lib/site";

const status: Record<OpsStatus, { label: string; tone: Tone }> = {
  approval: { label: "Needs approval", tone: "alert" },
  hold: { label: "On hold", tone: "alert" },
  ready: { label: "Ready", tone: "live" },
  sent: { label: "Dispatched", tone: "quiet" },
};
const action: Partial<Record<OpsStatus, { label: string; next: OpsStatus; log: string }>> = {
  approval: { label: "Approve order", next: "ready", log: "Approved by you. Pick list sent to the warehouse." },
  hold: { label: "Attach certificate", next: "ready", log: "Certificate attached by you. Hold released." },
  ready: { label: "Dispatch", next: "sent", log: "Dispatched by you from dock 3." },
};
type Filter = "all" | OpsStatus;
const weights = [14.2, 14.3, 14.2, 14.1, 14.2, 14.4, 14.3];

export default function OpsConsole() {
  const [orders, setOrders] = useState(opsOrders);
  const [log, setLog] = useState<Record<string, string[]>>({});
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState("SO-10482");
  const { ref, tick, paused, toggle } = useTicker<HTMLDivElement>(2000);

  const count = (s: OpsStatus) => orders.filter((o) => o.status === s).length;
  const q = query.trim().toLowerCase();
  const rows = orders.filter((o) => (filter === "all" || o.status === filter) && `${o.id} ${o.customer} ${o.sku} ${o.item}`.toLowerCase().includes(q));
  const sel = orders.find((o) => o.id === open)!;
  const act = action[sel.status];
  const changed = Object.keys(log).length > 0;

  function apply() {
    if (!act) return;
    setOrders(orders.map((o) => (o.id === sel.id ? { ...o, status: act.next } : o)));
    setLog({ ...log, [sel.id]: [...(log[sel.id] ?? []), act.log] });
  }
  function reset() { setOrders(opsOrders); setLog({}); setFilter("all"); setQuery(""); setOpen("SO-10482"); }

  const facts = [["SKU", sel.sku], ["Quantity", sel.qty], ["Weight", tonnes(sel.tonnes)], ["Location", `Rack ${sel.rack}`], ["Batch", `Batch ${sel.batch}`], ["Value", money(sel.value)]];

  return (
    <div ref={ref} id="console">
      <Frame title="Order desk" aside={<>
        <span className="data text-frame-muted">Sample data</span>
        {changed && <button type="button" onClick={reset} className="btn btn-sm btn-line">Reset</button>}
      </>}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 border-b border-frame-line px-4 sm:px-6">
          <Tabs label="Filter orders" value={filter} onChange={setFilter} className="max-w-full"
            items={[{ id: "all", label: `All ${orders.length}` }, { id: "approval", label: `Needs approval ${count("approval")}` }, { id: "hold", label: `On hold ${count("hold")}` }, { id: "ready", label: `Ready ${count("ready")}` }]} />
          <input id="order-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search orders" placeholder="Search SKU or customer"
            className="field field-sm my-2 w-full placeholder:text-frame-muted sm:w-64" />
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_360px]">
          <ul className="min-h-[432px]" aria-label="Orders">
            {rows.map((o) => (
              <li key={o.id} className="border-b border-frame-line">
                <button type="button" aria-pressed={o.id === open} aria-controls="inspector" onClick={() => setOpen(o.id)}
                  className={`relative grid min-h-[72px] w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 px-4 py-2 text-left -outline-offset-2 hover:bg-raised sm:grid-cols-[minmax(0,1fr)_128px_56px_128px] sm:px-6 ${o.id === open ? "bg-raised" : ""}`}>
                  {o.id === open && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-action" />}
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{o.customer}</span>
                    <span className="data block text-frame-muted">{o.id}</span>
                  </span>
                  <span className="data hidden sm:block">{o.sku}</span>
                  <span className="data hidden text-right sm:block">{tonnes(o.tonnes)}</span>
                  <span className="text-right"><Tag tone={status[o.status].tone}>{status[o.status].label}</Tag></span>
                </button>
              </li>
            ))}
            {!rows.length && <li className="px-6 py-8 text-frame-muted">No orders match. Clear the search or choose another filter.</li>}
          </ul>

          <section id="inspector" aria-label="Order details" className="border-frame-line p-4 sm:p-6 lg:border-l">
            <div key={sel.id} className="animate-fade">
              <p className="data text-frame-muted">{sel.id}</p>
              <h3 className="text-xl">{sel.customer}</h3>
              <p className="text-[15px] text-frame-muted">{sel.item}</p>
              <dl className="mt-4 grid grid-cols-2 gap-x-6">
                {facts.map(([k, v]) => (
                  <div key={k} className="border-t border-frame-line py-2">
                    <dt className="text-[13px] leading-4 text-frame-muted">{k}</dt>
                    <dd className="data">{v}</dd>
                  </div>
                ))}
              </dl>
              <div aria-live="polite" className="min-h-[72px] border-t border-frame-line pt-4 text-[15px] leading-6">
                {(log[sel.id] ?? [sel.note]).slice(-1).map((l) => <p key={l} className="animate-fade">{l}</p>)}
              </div>
              {act
                ? <button type="button" onClick={apply} className="btn btn-sm mt-4 w-full bg-canvas text-ink">{act.label}</button>
                : <p className="mt-4 flex min-h-10 items-center text-[15px] text-frame-muted">No action needed.</p>}
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-frame-line px-4 py-2 sm:px-6">
          <p className="data flex items-center gap-2"><span className={`size-2 rounded-full bg-signal ${paused ? "" : "animate-pulse-dot"}`} />Weighbridge 2 <span className="text-signal">{tonnes(weights[tick % weights.length])}</span></p>
          <p className="data">Dock 3 <span className="text-signal">{Math.min(98, 62 + (tick % 19) * 2)}% loaded</span></p>
          <p className="data">Stock sync <span className="text-signal">{(tick % 15) * 2 + 2}s ago</span></p>
          <button type="button" onClick={toggle} className="ml-auto min-h-10 text-[13px] font-semibold underline underline-offset-4">{paused ? "Resume feed" : "Pause feed"}</button>
        </div>
      </Frame>
    </div>
  );
}
