"use client";

import Link from "next/link";
import { useState } from "react";
import { EMAIL_RE } from "@/lib/enquiry";
import { formatINR } from "@/lib/format";
import type { Receipt } from "@/lib/registrations";
import { CONTACT, whatsappLink } from "@/lib/site";

type Props = {
  slug: string;
  title: string;
  price: number;
  seatsLeft: number;
  open: boolean;
  paymentsLive: boolean;
};

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void };
  }
}

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export default function RegisterPanel({ slug, title, price, seatsLeft, open, paymentsLive }: Props) {
  const [f, setF] = useState({ name: "", email: "", phone: "", organization: "", seats: 1, consent: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "error" | "info"; text: string } | null>(null);
  const [fallback, setFallback] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const maxSeats = Math.max(1, Math.min(5, seatsLeft));
  const total = price * f.seats;
  const paid = price > 0;

  if (!open || seatsLeft === 0) {
    return (
      <div className="border border-divider bg-card p-7">
        <p className="font-serif text-2xl text-ink">{seatsLeft === 0 ? "Fully booked" : "Registration closed"}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate">
          Join the waitlist and we&rsquo;ll let you know if a seat opens or when the next cohort is scheduled.
        </p>
        <Link
          href={`/enquire?service=learning&need=${encodeURIComponent("Public Workshop / Masterclass Seat")}`}
          className="btn-outline mt-6 w-full"
        >
          Join the Waitlist
        </Link>
      </div>
    );
  }

  if (receipt) return <ReceiptCard r={receipt} />;

  function validate() {
    const e: Record<string, string> = {};
    if (!f.name.trim()) e.name = "Required";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter a valid email";
    if (!/^[+\d][\d\s()-]{6,19}$/.test(f.phone.trim())) e.phone = "Enter a valid phone number";
    if (!f.consent) e.consent = "Please accept to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setFallback(false);
    if (!validate()) return;
    setBusy(true);
    try {
      const res = await fetch("/api/workshops/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, ...f }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        if (json.fallback) setFallback(true);
        setMessage({ tone: "error", text: json.error || "Please review the form." });
        return;
      }
      if (json.mode === "razorpay") {
        await pay(json);
        return;
      }
      setReceipt(json.receipt);
    } catch {
      setFallback(true);
      setMessage({ tone: "error", text: "We couldn't reach the server." });
    } finally {
      setBusy(false);
    }
  }

  async function pay(order: {
    keyId: string;
    orderId: string;
    amount: number;
    currency: string;
    name: string;
    description: string;
    prefill: Record<string, string>;
  }) {
    const ok = await loadRazorpay();
    if (!ok || !window.Razorpay) {
      setMessage({ tone: "error", text: "The payment window could not be loaded. Please check your connection." });
      return;
    }
    await new Promise<void>((resolve) => {
      const rzp = new window.Razorpay!({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: order.name,
        description: order.description,
        image: `${window.location.origin}/icon.png`,
        prefill: order.prefill,
        theme: { color: "#1A1A1A" },
        handler: async (r: RazorpayResponse) => {
          setBusy(true);
          setMessage({ tone: "info", text: "Confirming your payment…" });
          try {
            const res = await fetch("/api/workshops/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(r),
            });
            const json = await res.json();
            if (json.ok) {
              setMessage(null);
              setReceipt(json.receipt);
            } else {
              setMessage({
                tone: "error",
                text: `${json.error || "Verification failed."} Payment reference: ${r.razorpay_payment_id}`,
              });
            }
          } finally {
            setBusy(false);
            resolve();
          }
        },
        modal: { ondismiss: () => resolve() },
      });
      rzp.on("payment.failed", () => {
        setMessage({ tone: "error", text: "The payment did not go through. No amount has been charged; please try again." });
      });
      rzp.open();
    });
  }

  const summary = `Workshop registration: ${title}\nName: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\nOrganization: ${f.organization || "-"}\nSeats: ${f.seats}`;

  return (
    <form onSubmit={submit} noValidate className="border border-divider bg-card">
      <div className="border-b border-divider p-6 md:p-7">
        <p className="eyebrow">Reserve your seat</p>
        <p className="mt-3 font-serif text-3xl text-ink">{paid ? formatINR(price) : "Complimentary"}</p>
        {paid && <p className="text-xs text-slate">per seat, inclusive of applicable taxes</p>}
      </div>

      <div className="space-y-5 p-6 md:p-7">
        <Input label="Full name" id="r-name" value={f.name} error={errors.name} autoComplete="name"
          onChange={(v) => setF({ ...f, name: v })} />
        <Input label="Email" id="r-email" type="email" value={f.email} error={errors.email} autoComplete="email"
          onChange={(v) => setF({ ...f, email: v })} />
        <Input label="Phone" id="r-phone" type="tel" value={f.phone} error={errors.phone} autoComplete="tel"
          onChange={(v) => setF({ ...f, phone: v })} />
        <Input label="Organization (optional)" id="r-org" value={f.organization} autoComplete="organization"
          onChange={(v) => setF({ ...f, organization: v })} />

        <div>
          <label htmlFor="r-seats" className="label">Seats</label>
          <select
            id="r-seats"
            className="field cursor-pointer"
            value={f.seats}
            onChange={(e) => setF({ ...f, seats: Number(e.target.value) })}
          >
            {Array.from({ length: maxSeats }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>

        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-slate">
          <input
            type="checkbox"
            checked={f.consent}
            onChange={(e) => setF({ ...f, consent: e.target.checked })}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#C5A059]"
          />
          <span>
            I agree to the <Link href="/privacy" target="_blank" className="link-underline text-ink">privacy policy</Link>{" "}
            and <Link href="/legal#registrations" target="_blank" className="link-underline text-ink">registration terms</Link>.
          </span>
        </label>
        {errors.consent && <p className="-mt-3 text-xs text-[#9B2C2C]">{errors.consent}</p>}

        {paid && (
          <div className="flex items-baseline justify-between border-t border-divider pt-5">
            <span className="text-sm text-slate">Total</span>
            <span className="font-serif text-2xl text-ink">{formatINR(total)}</span>
          </div>
        )}

        {message && (
          <p
            role={message.tone === "error" ? "alert" : "status"}
            className={`border-l-2 px-3 py-2 text-sm ${
              message.tone === "error" ? "border-[#9B2C2C] bg-[#FBF1F1] text-[#7A2121]" : "border-champagne bg-champagne-soft/40 text-ink"
            }`}
          >
            {message.text}
          </p>
        )}

        {fallback && (
          <div className="flex flex-col gap-2 text-sm">
            <a className="btn-outline !py-2.5" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Registration: " + title)}&body=${encodeURIComponent(summary)}`}>
              Register by Email
            </a>
            <a className="btn-outline !py-2.5" href={whatsappLink(summary)} target="_blank" rel="noopener noreferrer">
              Register on WhatsApp
            </a>
          </div>
        )}

        <button type="submit" disabled={busy} className="btn-primary w-full">
          {busy ? "Please wait…" : !paid ? "Confirm Registration" : paymentsLive ? `Proceed to Pay ${formatINR(total)}` : "Request Seat Reservation"}
        </button>

        {paid && !paymentsLive && (
          <p className="text-xs leading-relaxed text-slate">
            Secure online payments are being activated. Submit a reservation now and our team will confirm your seat
            with a payment link.
          </p>
        )}
        {paid && paymentsLive && (
          <p className="text-center text-xs text-slate">Secure checkout by Razorpay · UPI, cards, net banking & wallets</p>
        )}
      </div>
    </form>
  );
}

function Input({
  label, id, value, onChange, error, type = "text", autoComplete,
}: {
  label: string; id: string; value: string; onChange: (v: string) => void; error?: string; type?: string; autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        className="field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-[#9B2C2C]">{error}</p>}
    </div>
  );
}

function ReceiptCard({ r }: { r: Receipt }) {
  const reserved = r.status === "reserved";
  const rows: [string, string][] = [
    ["Receipt no.", r.receiptNo],
    ["Programme", r.workshop.title],
    ["Date", r.workshop.date],
    ["Time", r.workshop.time],
    ["Format", `${r.workshop.mode} · ${r.workshop.location}`],
    ["Attendee", r.name],
    ["Email", r.email],
    ["Seats", String(r.seats)],
    ["Amount", r.amount > 0 ? formatINR(r.amount) : "Complimentary"],
    ["Status", reserved ? "Reserved · payment pending" : r.status === "paid" ? "Paid & confirmed" : "Confirmed"],
  ];
  if (r.paymentId) rows.push(["Payment ID", r.paymentId]);

  return (
    <div className="border border-champagne bg-card" role="status">
      <div className="border-b border-divider p-6 md:p-7">
        <p className="eyebrow">{reserved ? "Reservation received" : "Registration confirmed"}</p>
        <p className="mt-3 font-serif text-2xl leading-snug text-ink">
          {reserved ? "Your seat request is in." : "You're registered. We look forward to seeing you."}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate">
          {reserved
            ? "Our team will contact you shortly with a payment link to confirm your seat."
            : "Joining details will be shared before the session."}
          {r.emailed ? ` A copy has been emailed to ${r.email}.` : ""}
        </p>
      </div>
      <dl className="divide-y divide-divider px-6 text-sm md:px-7">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2.5">
            <dt className="text-slate">{k}</dt>
            <dd className="text-right text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="p-6 md:p-7">
        <button type="button" onClick={() => window.print()} className="btn-outline no-print w-full">
          Print / Save Receipt
        </button>
      </div>
    </div>
  );
}
