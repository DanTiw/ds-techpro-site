import Spinner from "@/components/loading/Spinner";
import { Frame, Tag, type Tone } from "@/components/ui";
import Switch from "@/components/ui/Switch";
import { orders } from "@/lib/demo-data";
import { money } from "@/lib/site";

export type Status = "held" | "waiting" | "invoiced" | "declined";

const label: Record<Status, { text: string; tone: Tone }> = {
  held: { text: "Held, out of stock", tone: "alert" },
  waiting: { text: "Needs approval", tone: "alert" },
  invoiced: { text: "Invoiced", tone: "live" },
  declined: { text: "Declined", tone: "quiet" },
};

type Props = {
  status: Record<string, Status>;
  limit: number; setLimit: (n: number) => void;
  checkStock: boolean; setCheckStock: (b: boolean) => void;
  running: boolean; run: () => void; reset: () => void;
  settle: (id: string, s: Status) => void;
};

export default function Workflow({ status, limit, setLimit, checkStock, setCheckStock, running, run, reset, settle }: Props) {
  const done = Object.keys(status).length;
  const waiting = Object.values(status).filter((s) => s === "waiting").length;

  return (
    <Frame title="Order workflow" className="mt-8">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="grid content-start gap-6 border-b border-frame-line p-4 sm:p-6 lg:border-b-0 lg:border-r">
          <Switch on={checkStock} onChange={setCheckStock} disabled={running}>Hold orders that are out of stock</Switch>
          <label className="grid gap-2 text-[15px] font-medium">
            Ask a manager above
            <output htmlFor="limit" className="font-mono text-3xl font-medium tracking-tight">{money(limit)}</output>
            <input id="limit" type="range" min={100000} max={1500000} step={50000} value={limit} disabled={running}
              aria-valuetext={money(limit)} onChange={(e) => setLimit(Number(e.target.value))} className="h-10 w-full accent-signal" />
          </label>
          <div className="flex flex-wrap gap-4">
            <button type="button" onClick={run} disabled={running} className="btn btn-primary">
              {running ? <><Spinner className="size-4" />Running</> : done ? "Run again" : "Run workflow"}
            </button>
            <button type="button" onClick={reset} className="btn btn-line">Reset demo</button>
          </div>
          <p role="status" className="min-h-12 text-[15px] leading-6 text-frame-muted">
            {running ? `Checking orders: ${done} of ${orders.length}`
              : !done ? "Nothing has run yet."
              : waiting ? `${waiting} ${waiting === 1 ? "order needs" : "orders need"} your decision.`
              : "All orders are dealt with. Changed a rule? Run it again."}
          </p>
        </div>
        <ul>
          {orders.map((o, i) => {
            const s = status[o.id];
            return (
              <li key={o.id} className="grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 border-b border-frame-line px-4 py-2 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_96px_200px] sm:px-6">
                <div>
                  <p className="font-semibold leading-6">{o.customer}</p>
                  <p className="data text-frame-muted">{o.id}<span className="hidden sm:inline">, {o.sku}</span>{o.inStock ? "" : ", none in stock"}</p>
                </div>
                <p className="data text-right">{money(o.amount)}</p>
                <div className="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 sm:justify-end">
                  {s === "waiting" ? (
                    <>
                      <span className="mr-auto sm:sr-only"><Tag tone="alert">{label.waiting.text}</Tag></span>
                      <button type="button" className="btn btn-sm bg-canvas text-ink max-sm:px-3" onClick={() => settle(o.id, "invoiced")} aria-label={`Approve ${o.customer}`}>Approve</button>
                      <button type="button" className="btn btn-sm btn-line max-sm:px-3" onClick={() => settle(o.id, "declined")} aria-label={`Decline ${o.customer}`}>Decline</button>
                    </>
                  ) : running && !s && i === done ? (
                    <span className="flex items-center gap-2 text-[13px] font-semibold leading-6"><Spinner className="size-4" />Checking</span>
                  ) : s ? <span className="animate-fade"><Tag tone={label[s].tone}>{label[s].text}</Tag></span> : <span className="text-[13px] leading-6 text-frame-muted">New</span>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Frame>
  );
}
