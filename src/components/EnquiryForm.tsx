"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  BUDGETS,
  EMPTY_ENQUIRY,
  REQUIREMENTS,
  ROUTING,
  SERVICE_CATEGORIES,
  TIMELINES,
  categoryLabel,
  isCategory,
  validateEnquiry,
  type EnquiryInput,
} from "@/lib/enquiry";
import { CONTACT, whatsappLink } from "@/lib/site";

type Errors = Partial<Record<keyof EnquiryInput, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; reference: string; desk: string; acknowledged: boolean }
  | { kind: "fallback"; message: string }
  | { kind: "error"; message: string };

function compose(d: EnquiryInput) {
  return [
    `Service: ${categoryLabel(d.category)}`,
    `Requirement: ${d.requirement}`,
    `Name: ${d.fullName}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || "-"}`,
    `Organization: ${d.organization || "-"}`,
    `City: ${d.city || "-"}`,
    `Timeline: ${d.timeline || "-"}`,
    `Budget: ${d.budget || "-"}`,
    "",
    d.message,
  ].join("\n");
}

export default function EnquiryForm({ service, need }: { service?: string; need?: string }) {
  const initialCategory = service && isCategory(service) ? service : "";
  const initialNeed =
    initialCategory && need && REQUIREMENTS[initialCategory].includes(need) ? need : "";

  const [data, setData] = useState<EnquiryInput>({
    ...EMPTY_ENQUIRY,
    category: initialCategory,
    requirement: initialNeed,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof EnquiryInput>(k: K, v: EnquiryInput[K]) => {
    setData((d) => {
      const next = { ...d, [k]: v };
      if (k === "category") next.requirement = "";
      if (touched[k]) setErrors(validateEnquiry(next));
      return next;
    });
  };

  const blur = (k: keyof EnquiryInput) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateEnquiry(data));
  };

  const err = (k: keyof EnquiryInput) => (touched[k] ? errors[k] : undefined);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = validateEnquiry(data);
    setErrors(v);
    setTouched(Object.fromEntries(Object.keys(EMPTY_ENQUIRY).map((k) => [k, true])));
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: honeypot, elapsed: Date.now() - startedAt.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus({ kind: "sent", reference: json.reference, desk: json.desk, acknowledged: !!json.acknowledged });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (json.fallback) {
        setStatus({ kind: "fallback", message: json.error });
      } else if (json.errors) {
        setErrors(json.errors);
        setStatus({ kind: "error", message: "Please review the highlighted fields." });
      } else {
        setStatus({ kind: "fallback", message: json.error || "Something went wrong." });
      }
    } catch {
      setStatus({ kind: "fallback", message: "We couldn't reach the server." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="border border-divider bg-card p-8 md:p-12" role="status">
        <p className="eyebrow">Enquiry received</p>
        <h2 className="mt-4 font-serif text-4xl font-medium text-ink">Thank you, {data.fullName.split(" ")[0]}.</h2>
        <p className="mt-5 max-w-lg leading-relaxed text-slate">
          Your enquiry has been routed to our <strong className="text-ink">{status.desk}</strong>. A member
          of the team will respond within two working days
          {status.acknowledged ? (
            <>
              . A confirmation has been sent to <span className="text-ink">{data.email}</span>.
            </>
          ) : (
            "."
          )}
        </p>
        <p className="mt-6 text-sm text-slate">
          Reference: <span className="font-mono text-ink">{status.reference}</span>
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/workshops" className="btn-outline">
            Browse Workshops
          </Link>
        </div>
      </div>
    );
  }

  const cat = isCategory(data.category) ? data.category : null;
  const routing = cat ? ROUTING[cat] : null;
  const summary = compose(data);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative border border-divider bg-card">
      <div className="border-b border-divider px-6 py-6 md:px-10">
        <h2 className="font-serif text-2xl font-medium tracking-wide text-ink">Work with Asquared &amp; Co.</h2>
        <p className="mt-1 text-sm text-slate">
          Fields marked <span className="text-champagne-deep">*</span> are required.
        </p>
      </div>

      <div className="grid gap-x-6 gap-y-7 px-6 py-8 md:grid-cols-2 md:px-10 md:py-10">
        <Field label="Full Name" required error={err("fullName")} id="fullName">
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            className="field"
            value={data.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            onBlur={blur("fullName")}
            aria-invalid={!!err("fullName")}
            aria-describedby={err("fullName") ? "fullName-error" : undefined}
          />
        </Field>
        <Field label="Email Address" required error={err("email")} id="email">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="field"
            value={data.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={blur("email")}
            aria-invalid={!!err("email")}
            aria-describedby={err("email") ? "email-error" : undefined}
          />
        </Field>

        <Field label="Phone Number" hint="Optional" error={err("phone")} id="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="field"
            value={data.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={blur("phone")}
            placeholder="+91"
            aria-invalid={!!err("phone")}
          />
        </Field>
        <Field label="Organization Name" hint="Optional" error={err("organization")} id="organization">
          <input
            id="organization"
            name="organization"
            autoComplete="organization"
            className="field"
            value={data.organization}
            onChange={(e) => set("organization", e.target.value)}
            onBlur={blur("organization")}
          />
        </Field>

        <Field label="City / Location" error={err("city")} id="city">
          <input
            id="city"
            name="city"
            autoComplete="address-level2"
            className="field"
            value={data.city}
            onChange={(e) => set("city", e.target.value)}
            onBlur={blur("city")}
          />
        </Field>
        <Field label="Primary Service Category" required error={err("category")} id="category">
          <Select
            id="category"
            name="category"
            value={data.category}
            onChange={(v) => set("category", v)}
            onBlur={blur("category")}
            placeholder="Select division"
            options={SERVICE_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
            invalid={!!err("category")}
          />
        </Field>

        <div className="md:col-span-2">
          <Field label="Nature of Requirement" required error={err("requirement")} id="requirement">
            <Select
              id="requirement"
              name="requirement"
              value={data.requirement}
              onChange={(v) => set("requirement", v)}
              onBlur={blur("requirement")}
              placeholder={cat ? "Select requirement type" : "Select a service category first"}
              options={(cat ? REQUIREMENTS[cat] : []).map((r) => ({ value: r, label: r }))}
              disabled={!cat}
              invalid={!!err("requirement")}
            />
          </Field>
          {routing && (
            <p className="mt-2 text-xs text-slate" aria-live="polite">
              Routed to: <span className="font-medium text-ink">{routing.desk}</span>
              {routing.priority ? " · reviewed personally by the founder" : ""}
            </p>
          )}
        </div>

        <Field label="Expected Timeline" error={err("timeline")} id="timeline">
          <Select
            id="timeline"
            name="timeline"
            value={data.timeline}
            onChange={(v) => set("timeline", v)}
            placeholder="Select timeline"
            options={TIMELINES.map((t) => ({ value: t, label: t }))}
          />
        </Field>
        <Field label="Estimated Budget Range" hint="Optional" error={err("budget")} id="budget">
          <Select
            id="budget"
            name="budget"
            value={data.budget}
            onChange={(v) => set("budget", v)}
            placeholder="Select budget range"
            options={BUDGETS.map((b) => ({ value: b, label: b }))}
          />
        </Field>

        <div className="md:col-span-2">
          <Field label="Project Details / Message" required error={err("message")} id="message">
            <textarea
              id="message"
              name="message"
              rows={5}
              className="field resize-y"
              value={data.message}
              onChange={(e) => set("message", e.target.value)}
              onBlur={blur("message")}
              placeholder="Audience, number of participants, objectives, preferred dates…"
              aria-invalid={!!err("message")}
              aria-describedby={err("message") ? "message-error" : undefined}
            />
          </Field>
        </div>

        {/* Honeypot: hidden from people, tempting to bots */}
        <div className="absolute -left-[9999px]" aria-hidden>
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </label>
        </div>

        <div className="md:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate">
            <input
              type="checkbox"
              name="consent"
              checked={data.consent}
              onChange={(e) => {
                set("consent", e.target.checked);
                setTouched((t) => ({ ...t, consent: true }));
              }}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#C5A059]"
              aria-invalid={!!err("consent")}
              aria-describedby={err("consent") ? "consent-error" : undefined}
            />
            <span>
              I agree to the{" "}
              <Link href="/privacy" target="_blank" className="link-underline text-ink">
                privacy policy
              </Link>{" "}
              and consent to being contacted. <span className="text-champagne-deep">*</span>
            </span>
          </label>
          {err("consent") && (
            <p id="consent-error" className="mt-2 text-xs text-[#9B2C2C]">
              {err("consent")}
            </p>
          )}
        </div>
      </div>

      {status.kind === "error" && (
        <p className="mx-6 mb-4 border-l-2 border-[#9B2C2C] bg-[#FBF1F1] px-4 py-3 text-sm text-[#7A2121] md:mx-10" role="alert">
          {status.message}
        </p>
      )}

      {status.kind === "fallback" && (
        <div className="mx-6 mb-6 border border-champagne/60 bg-champagne-soft/40 p-5 text-sm text-ink md:mx-10" role="alert">
          <p className="font-medium">Our online enquiry desk is temporarily unavailable.</p>
          <p className="mt-1 text-slate">
            Your details are ready to send. Choose an option below and nothing will be lost.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              className="btn-primary !py-2.5"
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                `Enquiry · ${categoryLabel(data.category)} · ${data.fullName}`
              )}&body=${encodeURIComponent(summary)}`}
            >
              Send by Email
            </a>
            <a className="btn-outline !py-2.5" href={whatsappLink(summary)} target="_blank" rel="noopener noreferrer">
              Send on WhatsApp
            </a>
          </div>
        </div>
      )}

      <div className="border-t border-divider px-6 py-6 md:px-10">
        <button type="submit" className="btn-primary w-full md:w-auto md:min-w-[260px]" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Submitting…" : "Submit Enquiry"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  required,
  hint,
  error,
  id,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
        {required && <span className="ml-0.5 text-champagne-deep">*</span>}
        {hint && <span className="ml-2 font-normal normal-case tracking-normal text-slate/70">({hint})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-[#9B2C2C]">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  name,
  value,
  onChange,
  onBlur,
  options,
  placeholder,
  disabled,
  invalid,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  options: { value: string; label: string }[];
  placeholder: string;
  disabled?: boolean;
  invalid?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        disabled={disabled}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className={`field cursor-pointer appearance-none pr-10 disabled:cursor-not-allowed disabled:bg-mist/60 ${
          value ? "" : "text-slate/60"
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-ink">
            {o.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-champagne-deep" aria-hidden>
        ▼
      </span>
    </div>
  );
}
