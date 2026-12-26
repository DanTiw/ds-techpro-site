"use client";

import { useRef, useState } from "react";
import { Frame, Tag } from "@/components/ui";
import { skus, stages, type Job, type Stage } from "@/lib/demo-data";

type Props = { jobs: Job[]; change: (j: Job[]) => void; undo: () => void; canUndo: boolean };

export default function DispatchApp({ jobs, change, undo, canUndo }: Props) {
  const [query, setQuery] = useState("");
  const [customer, setCustomer] = useState("");
  const [sku, setSku] = useState(skus[0]);
  const nextId = useRef(10501);

  const q = query.trim().toLowerCase();
  const shown = jobs.filter((j) => `${j.id} ${j.customer} ${j.sku}`.toLowerCase().includes(q));
  const move = (id: string, by: 1 | -1) => change(jobs.map((j) => (j.id === id ? { ...j, stage: (j.stage + by) as Stage } : j)));

  function add(e: React.FormEvent) {
    e.preventDefault();
    if (!customer.trim()) return;
    change([{ id: `SO-${nextId.current++}`, customer: customer.trim(), sku, stage: 0 }, ...jobs]);
    setCustomer("");
    setQuery("");
  }

  return (
    <Frame title="Dispatch" className="mt-8" aside={<>
      <span className="data text-frame-muted">Sample data</span>
      <button type="button" onClick={undo} disabled={!canUndo} className="btn btn-sm btn-line">Undo</button>
    </>}>
      <form onSubmit={add} className="flex flex-wrap gap-4 border-b border-frame-line p-4 sm:px-6">
        <input id="customer" required maxLength={40} aria-label="Customer" placeholder="New delivery for" value={customer} onChange={(e) => setCustomer(e.target.value)} className="field field-sm flex-[1_1_180px] placeholder:text-frame-muted" />
        <select id="item" aria-label="SKU" value={sku} onChange={(e) => setSku(e.target.value)} className="field field-sm flex-[1_1_140px] font-mono sm:flex-none">
          {skus.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-sm bg-canvas text-ink">Add delivery</button>
        <input id="search" type="search" aria-label="Search deliveries" placeholder="Search deliveries" value={query} onChange={(e) => setQuery(e.target.value)} className="field field-sm flex-[1_1_180px] placeholder:text-frame-muted lg:ml-16" />
      </form>
      <div className="grid md:grid-cols-3">
        {stages.map((name, s) => {
          const list = shown.filter((j) => j.stage === s);
          return (
            <section key={name} aria-label={name} className="border-b border-frame-line p-4 last:border-0 sm:p-6 md:border-b-0 md:border-r">
              <h4 className="flex justify-between text-[15px] font-semibold leading-6"><span>{name}</span><span className="data text-signal">{list.length}</span></h4>
              <ul className="mt-4 grid gap-4">
                {list.map((j) => (
                  <li key={j.id} data-job className="animate-enter rounded-control border border-frame-line bg-raised p-4">
                    <p className="break-words font-semibold leading-6">{j.customer}</p>
                    <p className="data text-frame-muted">{j.id} {j.sku}</p>
                    {j.fromOrder && <p className="mt-2"><Tag tone="live">From your workflow</Tag></p>}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s < 2 && <button type="button" onClick={() => move(j.id, 1)} className="btn btn-sm bg-canvas text-ink" aria-label={`${s === 0 ? "Send out" : "Mark delivered"}: ${j.customer}`}>{s === 0 ? "Send out" : "Mark delivered"}</button>}
                      {s > 0 && <button type="button" onClick={() => move(j.id, -1)} className="btn btn-sm btn-line" aria-label={`Move back: ${j.customer}`}>Move back</button>}
                    </div>
                  </li>
                ))}
                {!list.length && <li className="text-[15px] text-frame-muted">{q ? "No matches here." : "Nothing here yet."}</li>}
              </ul>
            </section>
          );
        })}
      </div>
    </Frame>
  );
}
