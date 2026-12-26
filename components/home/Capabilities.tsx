"use client";

import { useEffect, useState } from "react";
import { Frame, Tag } from "@/components/ui";
import Reveal from "@/components/ui/Reveal";
import Spinner from "@/components/loading/Spinner";
import useTicker from "@/components/ui/useTicker";

const events = [
  "SO-10483 weighed at 4.8t", "Batch #884 certificate matched", "SKU-4092-AL moved to Rack B-14", "SO-10486 sent to sales manager",
  "Invoice INV-5521 posted", "Truck 04 left dock 2", "SKU-7715-MS below reorder point", "SO-10485 pick list printed", "Gate pass GP-2290 closed",
];
const stamp = (n: number) => {
  const s = 9 * 3600 + 42 * 60 + n * 7;
  return [s / 3600, (s / 60) % 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, "0")).join(":");
};

function EventLog() {
  const { ref, tick, paused, toggle } = useTicker<HTMLDivElement>(2600);
  return (
    <div ref={ref}>
      <Frame title="Event log" aside={<button type="button" onClick={toggle} className="min-h-10 text-[13px] font-semibold underline underline-offset-4">{paused ? "Resume log" : "Pause log"}</button>}>
        <ol className="h-60 overflow-hidden px-4 py-2 sm:px-6">
          {Array.from({ length: 7 }, (_, i) => tick + 6 - i).map((n) => (
            <li key={n} className="data flex animate-enter gap-4 py-1"><span className="text-signal">{stamp(n)}</span><span className="min-w-0 sm:truncate">{events[n % events.length]}</span></li>
          ))}
        </ol>
      </Frame>
    </div>
  );
}

const feeds = [["Stock system", "2,418 items"], ["Accounting", "INV-5521"], ["Weighbridge", "14.2t"], ["Carrier bookings", "Timed out"]];

function SyncPanel() {
  const [state, setState] = useState<"failed" | "busy" | "ok">("failed");
  useEffect(() => {
    if (state !== "busy") return;
    const t = setTimeout(() => setState("ok"), 1100);
    return () => clearTimeout(t);
  }, [state]);
  return (
    <Frame title="Connections">
      <ul className="px-4 sm:px-6">
        {feeds.map(([name, last], i) => {
          const bad = i === 3 && state !== "ok";
          return (
            <li key={name} className="flex min-h-[60px] items-center justify-between gap-4 border-b border-frame-line last:border-b-0">
              <span className="min-w-0"><span className="block text-[15px] font-medium leading-6">{name}</span><span className="data block text-frame-muted">{i === 3 && state === "ok" ? "BK-0318" : last}</span></span>
              {bad ? <button type="button" disabled={state === "busy"} onClick={() => setState("busy")} className="btn btn-sm btn-primary">{state === "busy" ? <><Spinner className="size-4" />Retrying</> : "Retry"}</button> : <Tag tone="live">In sync</Tag>}
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

const from = ["Email order", "Counter sale", "Supplier file"];
const to = ["Stock", "Accounts", "Dispatch"];
const routes = [[0, 1, 2], [0, 1], [0]];

function Routing() {
  const [on, setOn] = useState(0);
  return (
    <div>
      <div className="relative grid grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)]">
        <div className="grid gap-4">
          {from.map((f, i) => (
            <button key={f} type="button" aria-pressed={on === i} onClick={() => setOn(i)} className={`h-12 rounded-control border px-2 text-[14px] font-semibold sm:px-4 sm:text-[15px] ${on === i ? "border-ink bg-ink text-canvas" : "border-line-strong hover:border-ink"}`}>{f}</button>
          ))}
        </div>
        <svg viewBox="0 0 120 176" preserveAspectRatio="none" className="h-44 w-full" fill="none" aria-hidden="true">
          {from.map((_, a) => routes[a].map((b) => (
            <path key={`${a}${b}`} d={`M0 ${24 + a * 64}H40L80 ${24 + b * 64}H120`} vectorEffect="non-scaling-stroke"
              stroke={a === on ? "var(--color-ink)" : "var(--color-line)"} strokeWidth={a === on ? 2 : 1} />
          )))}
        </svg>
        <div className="grid gap-4">
          {to.map((t, i) => {
            const hit = routes[on].includes(i);
            return <span key={t} className={`grid h-12 place-items-center rounded-control border text-[14px] font-semibold sm:text-[15px] ${hit ? "border-ink bg-signal-tint" : "border-line text-muted"}`}>{t}</span>;
          })}
        </div>
      </div>
      <p role="status" className="mt-4 text-[15px] leading-6 text-muted">{from[on]} updates {routes[on].map((r) => to[r].toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
    </div>
  );
}

const roles = ["Sales", "Warehouse", "Finance"];
const columns: [string, string, number[]][] = [["Customer", "Vertex Fabrication", [0, 1, 2]], ["Rack", "B-14", [1]], ["Discount", "2%", [0, 2]], ["Credit used", "₹8,60,000", [2]]];

function Access() {
  const [role, setRole] = useState(1);
  return (
    <div>
      <div role="group" aria-label="View as" className="flex flex-wrap gap-2">
        {roles.map((r, i) => <button key={r} type="button" aria-pressed={role === i} onClick={() => setRole(i)} className={`btn btn-sm ${role === i ? "btn-ink" : "btn-line"}`}>{r}</button>)}
      </div>
      <dl className="mt-4 border-t border-line">
        {columns.map(([k, v, who]) => {
          const see = who.includes(role);
          return <div key={k} className="flex min-h-10 items-center justify-between gap-4 border-b border-line text-[15px]"><dt>{k}</dt><dd key={String(see)} className={`animate-fade ${see ? "data" : "text-muted"}`}>{see ? v : "Hidden"}</dd></div>;
        })}
      </dl>
    </div>
  );
}

const cards = [
  { span: "lg:col-span-7", title: "Every change is on the record", text: "Who approved it, what moved and when, searchable by order, batch or SKU.", View: EventLog },
  { span: "lg:col-span-5", title: "Failed syncs are visible", text: "You see which connection stopped and can retry it without calling anyone.", View: SyncPanel },
  { span: "lg:col-span-5", title: "People see what their job needs", text: "Switch roles to see what each one can read on the same order.", View: Access },
  { span: "lg:col-span-7", title: "Enter it once, update it everywhere", text: "Pick a source to see which systems it writes to.", View: Routing },
];

export default function Capabilities() {
  return (
    <div className="mt-10 grid gap-4 sm:gap-6 lg:grid-cols-12">
      {cards.map(({ View, ...c }, i) => (
        <Reveal key={c.title} order={i % 2} className={`${c.span} min-w-0`}>
          <article className="card flex h-full flex-col justify-between gap-6 p-4 sm:p-6">
            <div><h3 className="text-xl">{c.title}</h3><p className="mt-2 max-w-[56ch] leading-7 text-muted">{c.text}</p></div>
            <View />
          </article>
        </Reveal>
      ))}
    </div>
  );
}
