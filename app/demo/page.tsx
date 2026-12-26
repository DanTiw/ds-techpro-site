import type { Metadata } from "next";
import Link from "next/link";
import Demo from "@/components/demo/Demo";
import { Arrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Demo",
  description: "Run an order workflow, watch the sales dashboard update and dispatch the goods, all with sample data.",
};

export default function DemoPage() {
  return (
    <>
      <section className="gutter grid gap-x-10 gap-y-6 pb-12 pt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:pb-16 lg:pt-16">
        <h1 className="text-[clamp(2.25rem,5vw,3.75rem)]">Follow one order from approval to delivery</h1>
        <div>
          <p className="max-w-[56ch] text-lg leading-8 text-muted">Approve an order and it shows up in the sales dashboard and the dispatch app. The companies and figures are made up, and nothing you enter leaves this page.</p>
          <nav aria-label="Demo sections" className="mt-2 flex flex-wrap gap-x-6 text-[15px] font-semibold">
            {[["#workflow", "Workflow"], ["#dashboard", "Dashboard"], ["#app", "Custom app"]].map(([h, t]) => (
              <a key={h} href={h} className="py-3 underline decoration-line-strong underline-offset-8 hover:decoration-ink">{t}</a>
            ))}
          </nav>
        </div>
      </section>
      <Demo />
      <section className="on-dark bg-ink text-canvas">
        <div className="gutter flex flex-wrap items-center justify-between gap-6 py-16">
          <h2 className="title max-w-[24ch]">See this built around your own orders</h2>
          <Link href="/#contact" className="btn btn-primary">Talk to us<Arrow /></Link>
        </div>
      </section>
    </>
  );
}
