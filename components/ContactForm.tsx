"use client";

import { useState } from "react";
import { Arrow } from "@/components/ui";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  // No backend on a static site: this opens the visitor's own email app.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${f.get("service")}: enquiry from ${f.get("name")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(String(f.get("message")))}`;
    setOpened(true);
  }

  return (
    <form onSubmit={submit} className="on-light grid gap-6 rounded-container bg-canvas p-4 text-ink sm:p-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-[15px] font-semibold">
          Your name
          <input id="name" name="name" required autoComplete="name" className="field" />
        </label>
        <label className="grid gap-2 text-[15px] font-semibold">
          What you need
          <select id="service" name="service" className="field">
            <option>Workflow automation</option>
            <option>Analytics dashboard</option>
            <option>Custom SaaS product</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-[15px] font-semibold">
        What takes too long today?
        <textarea id="message" name="message" required rows={4} className="field py-3" />
      </label>
      <button className="btn btn-primary justify-self-start">Write the email<Arrow /></button>
      <p role="status" className="text-[15px] leading-6 text-muted">
        {opened
          ? `Your email app should now be open with the message ready to send. If it isn't, write to ${site.email}.`
          : "This opens your email app with the message filled in."}
      </p>
    </form>
  );
}
