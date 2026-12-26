"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { DashboardSkeleton, DispatchSkeleton } from "@/components/loading/Skeletons";
import { orders, startJobs, type Job } from "@/lib/demo-data";
import Workflow, { type Status } from "./Workflow";

// Loaded separately from the page; the skeletons hold their place until they arrive.
const Dashboard = dynamic(() => import("./Dashboard"), { ssr: false, loading: DashboardSkeleton });
const DispatchApp = dynamic(() => import("./DispatchApp"), { ssr: false, loading: DispatchSkeleton });

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="title">{children}</h2>
);

export default function Demo() {
  const [status, setStatus] = useState<Record<string, Status>>({});
  const [jobs, setJobs] = useState<Job[]>(startJobs);
  const [undo, setUndo] = useState<Job[][]>([]);
  const [limit, setLimit] = useState(500000);
  const [checkStock, setCheckStock] = useState(true);
  const [running, setRunning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => stop, []);

  // An invoiced order reaches the dashboard (through status) and the dispatch app (as a job).
  function settle(id: string, next: Status) {
    setStatus((s) => ({ ...s, [id]: next }));
    if (next !== "invoiced") return;
    const o = orders.find((x) => x.id === id)!;
    setUndo([]);
    setJobs((j) => j.some((x) => x.id === id) ? j : [{ id, customer: o.customer, sku: o.sku, stage: 0, fromOrder: true }, ...j]);
  }

  function run() {
    stop();
    setStatus({});
    setUndo([]);
    setJobs((j) => j.filter((x) => !x.fromOrder));
    setRunning(true);
    const gap = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450;
    orders.forEach((o, i) => {
      timers.current.push(setTimeout(() => {
        settle(o.id, checkStock && !o.inStock ? "held" : o.amount > limit ? "waiting" : "invoiced");
        if (i === orders.length - 1) setRunning(false);
      }, gap * (i + 1)));
    });
  }

  function reset() {
    stop();
    setRunning(false);
    setStatus({});
    setUndo([]);
    setJobs(startJobs);
    setLimit(500000);
    setCheckStock(true);
  }

  function changeJobs(next: Job[]) {
    setUndo((u) => [...u, jobs]);
    setJobs(next);
  }

  const invoiced = orders.filter((o) => status[o.id] === "invoiced");

  return (
    <>
      <section id="workflow" className="border-t border-line">
        <div className="gutter py-16 lg:py-24">
        <H>Set the rules, then run the orders</H>
        <p className="mt-4 max-w-[60ch] text-lg leading-8 text-muted">Five orders are waiting. Choose what needs a person and let the workflow handle the rest.</p>
        <Workflow {...{ status, limit, setLimit, checkStock, setCheckStock, running, run, reset, settle }} />
        </div>
      </section>

      <section id="dashboard" className="border-t border-line">
        <div className="gutter py-16 lg:py-24">
          <H>See the sales move</H>
          <p className="mt-4 max-w-[60ch] text-lg leading-8 text-muted">
            {invoiced.length
              ? `${invoiced.length} ${invoiced.length === 1 ? "order" : "orders"} from your workflow ${invoiced.length === 1 ? "is" : "are"} now part of December.`
              : "Orders you invoice in the workflow above are added to December."}
          </p>
          <Dashboard invoiced={invoiced} />
        </div>
      </section>

      <section id="app" className="border-t border-line">
        <div className="gutter py-16 lg:py-24">
        <H>Send the goods out</H>
        <p className="mt-4 max-w-[60ch] text-lg leading-8 text-muted">A small custom app for the warehouse. Invoiced orders arrive here ready to pack.</p>
        <DispatchApp jobs={jobs} change={changeJobs} canUndo={undo.length > 0}
          undo={() => { setJobs(undo[undo.length - 1]); setUndo(undo.slice(0, -1)); }} />
        </div>
      </section>
    </>
  );
}
