"use client";

import { useState } from "react";
import { CONTACT, whatsappLink } from "@/lib/site";

const services = [
  "Corporate event / offsite",
  "Training & development",
  "Virtual / hybrid event",
  "Workshop / team building",
  "Social / celebration",
  "Expo / activation",
  "Not sure yet",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    org: "",
    service: services[0],
    when: "",
    message: "",
  });

  const composed = `Hi Asquared — I'd like to talk about an event.
Name: ${form.name || "—"}
Organisation: ${form.org || "—"}
Interested in: ${form.service}
Timing: ${form.when || "—"}
Details: ${form.message || "—"}`;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const field =
    "w-full border-b border-ink/25 bg-transparent py-3 text-lg text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold";

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-8"
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-ink/50">Your name</span>
          <input className={field} value={form.name} onChange={set("name")} placeholder="Jane Doe" />
        </label>
        <label className="block">
          <span className="eyebrow text-ink/50">Organisation</span>
          <input className={field} value={form.org} onChange={set("org")} placeholder="Company / personal" />
        </label>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-ink/50">What do you need?</span>
          <select className={`${field} cursor-pointer`} value={form.service} onChange={set("service")}>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="eyebrow text-ink/50">Rough timing</span>
          <input className={field} value={form.when} onChange={set("when")} placeholder="e.g. Q3, or 12 March" />
        </label>
      </div>

      <label className="block">
        <span className="eyebrow text-ink/50">Tell us a little more</span>
        <textarea
          className={`${field} resize-none`}
          rows={3}
          value={form.message}
          onChange={set("message")}
          placeholder="Audience size, city, the outcome you're after…"
        />
      </label>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row">
        <a
          href={whatsappLink(composed)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full bg-ink px-8 py-4 text-center text-cream transition-colors duration-300 hover:bg-gold-deep"
        >
          Send via WhatsApp
        </a>
        <a
          href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
            "Event enquiry — " + (form.name || "Website")
          )}&body=${encodeURIComponent(composed)}`}
          className="flex-1 rounded-full border border-ink px-8 py-4 text-center text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
        >
          Send via Email
        </a>
      </div>
      <p className="text-xs text-ink/45">
        Both buttons open a pre-filled message — nothing is sent until you hit send in your own app.
      </p>
    </form>
  );
}
