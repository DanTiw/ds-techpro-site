import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Capabilities from "@/components/home/Capabilities";
import Modules from "@/components/home/Modules";
import OpsConsole from "@/components/home/OpsConsole";
import { Arrow } from "@/components/ui";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site";

const work = [
  { name: "Invoice sign-off for a parts wholesaler", kind: "Workflow automation", before: "Supplier invoices wait in one person's inbox until they are checked against the order by hand.", after: "Each invoice is matched to its purchase order. A manager is asked only when the amounts differ." },
  { name: "Branch stock for a steel distributor", kind: "Analytics dashboard", before: "Every branch sends its own spreadsheet at closing time, with different names for the same item.", after: "One nightly stock position by SKU, showing which branch can cover a shortage." },
  { name: "Service bookings for a pump repair shop", kind: "Custom SaaS product", before: "Customers phone to book, then phone again to ask how the repair is going.", after: "They book a slot online and follow the job from intake to collection." },
];

const steps = [
  ["Talk", "You show us the slow part of the week. We ask who touches it and what goes wrong."],
  ["Map", "We draw the process as it runs today and agree with you what should change."],
  ["Build", "You try working software early and often, using your own orders and part numbers."],
  ["Hand over", "We train your team, document the setup and stay available for changes."],
];

export default function Home() {
  return (
    <>
      <section className="gutter pb-16 pt-10 lg:pb-24 lg:pt-16">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)]">Order approvals, stock and dispatch in one working system</h1>
          <div>
            <p className="max-w-[52ch] text-lg leading-8 text-muted">DS Techpro builds workflow automation, dashboards and custom software for distributors, workshops and plants.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/demo/" className="btn btn-primary">Try the full demo<Arrow /></Link>
              <Link href="/#contact" className="btn btn-line">Talk to us</Link>
            </div>
          </div>
        </div>
        <div className="mt-10 lg:mt-14"><OpsConsole /></div>
      </section>

      <section id="services" className="border-t border-line">
        <div className="gutter py-16 lg:py-24">
          <h2 className="title max-w-[22ch]">Three services, shown as working software</h2>
          <Modules />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="gutter py-16 lg:py-24">
          <Reveal className="grid gap-x-10 gap-y-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <h2 className="title">Built in from the first release</h2>
            <p className="max-w-[52ch] leading-7 text-muted">These parts sit under every system we build, whichever service you start with.</p>
          </Reveal>
          <Capabilities />
        </div>
      </section>

      <section id="work" className="border-t border-line">
        <div className="gutter py-16 lg:py-24">
          <Reveal className="grid gap-x-10 gap-y-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <h2 className="title">The kind of work we take on</h2>
            <p className="max-w-[52ch] leading-7 text-muted">Sample projects, written to show typical problems. They are not real clients.</p>
          </Reveal>
          <div className="mt-10 border-t border-ink">
            {work.map((w, i) => (
              <Reveal key={w.name} order={i}>
                <article className="grid gap-x-10 gap-y-4 border-b border-line py-8 lg:grid-cols-3">
                  <div><h3 className="text-xl">{w.name}</h3><p className="mt-2 text-[15px] text-muted">{w.kind}</p></div>
                  <div><p className="text-[15px] font-semibold">Today</p><p className="mt-2 max-w-[52ch] leading-7 text-muted">{w.before}</p></div>
                  <div><p className="text-[15px] font-semibold">With the system</p><p className="mt-2 max-w-[52ch] leading-7">{w.after}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="gutter grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-24">
          <Reveal><h2 className="title">How a project runs</h2></Reveal>
          <Reveal order={1}>
            <ol className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
              {steps.map(([t, d]) => <li key={t} className="border-b border-line py-6"><h3 className="text-lg">{t}</h3><p className="mt-2 leading-7 text-muted">{d}</p></li>)}
            </ol>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="on-dark bg-ink text-canvas">
        <div className="gutter grid gap-10 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 lg:py-24">
          <div>
            <h2 className="title">Tell us which process slows you down</h2>
            <p className="mt-4 max-w-[44ch] text-lg leading-8 text-frame-muted">A few plain sentences are enough. You don&apos;t need a specification.</p>
            <a href={`mailto:${site.email}`} className="mt-4 inline-flex min-h-12 items-center font-mono underline decoration-signal underline-offset-8">{site.email}</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
