"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { categoryLabel } from "@/lib/enquiry";
import { formatDate, formatINR, seatsLeft } from "@/lib/format";
import {
  WORKSHOP_FORMATS,
  WORKSHOP_MODES,
  type Enquiry,
  type Reflection,
  type Registration,
  type Workshop,
} from "@/lib/types";

type Status = { storage: "redis" | "file"; persistent: boolean; mail: boolean; payments: boolean };
type Tab = "workshops" | "reflections" | "enquiries" | "registrations";

export default function AdminDashboard({
  workshops,
  reflections,
  enquiries,
  registrations,
  status,
}: {
  workshops: Workshop[];
  reflections: Reflection[];
  enquiries: Enquiry[];
  registrations: Registration[];
  status: Status;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("workshops");
  const [editingW, setEditingW] = useState<Workshop | "new" | null>(null);
  const [editingR, setEditingR] = useState<Reflection | "new" | null>(null);
  const [toast, setToast] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  const notify = (tone: "ok" | "error", text: string) => {
    setToast({ tone, text });
    setTimeout(() => setToast(null), 5000);
  };

  async function save(kind: "workshops" | "reflections", item: Record<string, unknown>) {
    const res = await fetch(`/api/admin/${kind}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ item }),
    });
    const json = await res.json().catch(() => ({}));
    if (!json.ok) {
      notify("error", json.error || "Save failed.");
      return false;
    }
    notify("ok", "Saved. The live site is updated.");
    router.refresh();
    return true;
  }

  async function remove(kind: "workshops" | "reflections", id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/${kind}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const json = await res.json().catch(() => ({}));
    if (!json.ok) notify("error", json.error || "Delete failed.");
    else {
      notify("ok", "Deleted.");
      router.refresh();
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "workshops", label: "Workshops & Events", count: workshops.length },
    { key: "reflections", label: "Founder's Desk", count: reflections.length },
    { key: "enquiries", label: "Enquiries", count: enquiries.length },
    { key: "registrations", label: "Registrations", count: registrations.length },
  ];

  const sortedW = [...workshops].sort((a, b) => b.date.localeCompare(a.date));
  const sortedR = [...reflections].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="min-h-screen bg-canvas">
      <header className="border-b border-divider bg-card">
        <div className="mx-auto flex max-w-edge items-center justify-between px-5 py-4 md:px-10">
          <div className="flex items-center gap-3">
            <Image src="/images/logo-mark.png" alt="" width={568} height={437} className="h-8 w-auto" />
            <span className="font-serif text-xl font-semibold text-ink">Asquared &amp; Co. · Admin</span>
          </div>
          <div className="flex items-center gap-5 text-sm">
            <Link href="/" target="_blank" className="link-underline text-slate">
              View site
            </Link>
            <button onClick={logout} className="link-underline text-slate">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-edge px-5 py-10 md:px-10">
        <StatusBar status={status} />

        <nav className="mt-8 flex flex-wrap gap-2 border-b border-divider">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`-mb-px border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                tab === t.key ? "border-champagne text-ink" : "border-transparent text-slate hover:text-ink"
              }`}
            >
              {t.label} <span className="ml-1 text-xs text-slate/70">{t.count}</span>
            </button>
          ))}
        </nav>

        {tab === "workshops" && (
          <section className="mt-8">
            {editingW ? (
              <WorkshopEditor
                initial={editingW === "new" ? null : editingW}
                onCancel={() => setEditingW(null)}
                onSave={async (item) => {
                  if (await save("workshops", item)) setEditingW(null);
                }}
              />
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate">
                    Published programmes with a future date appear on the Home showcase and the Workshops page.
                  </p>
                  <button className="btn-primary !py-2.5" onClick={() => setEditingW("new")}>
                    + New programme
                  </button>
                </div>
                <Table
                  head={["Date", "Programme", "Seats", "Fee", "Status", ""]}
                  rows={sortedW.map((w) => [
                    formatDate(w.date, { month: "short" }),
                    <span key="t">
                      <span className="font-medium text-ink">{w.title}</span>
                      <span className="block text-xs text-slate">
                        {w.format} · {w.mode}
                      </span>
                    </span>,
                    `${seatsLeft(w)} left / ${w.seatsTotal}`,
                    w.price ? formatINR(w.price) : "Free",
                    <Badges key="b" items={[[w.published, "Published", "Draft"], [w.registrationOpen, "Open", "Closed"]]} />,
                    <RowActions
                      key="a"
                      onEdit={() => setEditingW(w)}
                      onDelete={() => remove("workshops", w.id, w.title)}
                      viewHref={w.published ? `/workshops/${w.slug}` : undefined}
                    />,
                  ])}
                  empty="No programmes yet."
                />
              </>
            )}
          </section>
        )}

        {tab === "reflections" && (
          <section className="mt-8">
            {editingR ? (
              <ReflectionEditor
                initial={editingR === "new" ? null : editingR}
                onCancel={() => setEditingR(null)}
                onSave={async (item) => {
                  if (await save("reflections", item)) setEditingR(null);
                }}
              />
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate">
                    The <em>featured</em> reflection&rsquo;s pull quote appears in the Founder&rsquo;s Desk preview on Home.
                  </p>
                  <button className="btn-primary !py-2.5" onClick={() => setEditingR("new")}>
                    + New reflection
                  </button>
                </div>
                <Table
                  head={["Date", "Title", "Theme", "Status", ""]}
                  rows={sortedR.map((r) => [
                    formatDate(r.date, { month: "short" }),
                    <span key="t" className="font-medium text-ink">
                      {r.title}
                    </span>,
                    r.theme,
                    <Badges key="b" items={[[r.published, "Published", "Draft"], ...(r.featured ? [[true, "Featured", ""] as [boolean, string, string]] : [])]} />,
                    <RowActions
                      key="a"
                      onEdit={() => setEditingR(r)}
                      onDelete={() => remove("reflections", r.id, r.title)}
                      viewHref={r.published ? `/founders-desk/${r.slug}` : undefined}
                    />,
                  ])}
                  empty="No reflections yet."
                />
              </>
            )}
          </section>
        )}

        {tab === "enquiries" && (
          <section className="mt-8">
            <ExportBar type="enquiries" note="Every enquiry is logged here and routed by email to its division desk." />
            <div className="mt-4 space-y-3">
              {enquiries.length === 0 && <p className="text-sm text-slate">No enquiries yet.</p>}
              {enquiries.map((e) => (
                <details key={e.id} className="border border-divider bg-card">
                  <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4 text-sm">
                    <span className="text-slate">{new Date(e.createdAt).toLocaleString("en-IN")}</span>
                    <span className="font-medium text-ink">{e.fullName}</span>
                    <span className="text-slate">{e.organization}</span>
                    <span className="border border-champagne/60 px-2 py-0.5 text-xs text-champagne-deep">
                      {categoryLabel(e.category)} → {e.desk}
                    </span>
                    {e.priority && <span className="bg-ink px-2 py-0.5 text-xs text-canvas">Priority</span>}
                    {!e.emailed && <span className="text-xs text-[#9B2C2C]">not emailed</span>}
                  </summary>
                  <dl className="grid gap-x-8 gap-y-2 border-t border-divider px-5 py-4 text-sm md:grid-cols-2">
                    {(
                      [
                        ["Requirement", e.requirement],
                        ["Email", e.email],
                        ["Phone", e.phone],
                        ["City", e.city],
                        ["Timeline", e.timeline],
                        ["Budget", e.budget],
                      ] as const
                    ).map(([k, v]) => (
                      <div key={k} className="flex gap-3">
                        <dt className="w-28 shrink-0 text-slate">{k}</dt>
                        <dd className="text-ink">{v || "-"}</dd>
                      </div>
                    ))}
                    <div className="md:col-span-2">
                      <dt className="text-slate">Message</dt>
                      <dd className="mt-1 whitespace-pre-wrap text-ink">{e.message}</dd>
                    </div>
                    <div className="md:col-span-2">
                      <a href={`mailto:${e.email}?subject=${encodeURIComponent("Re: your enquiry with Asquared & Co.")}`} className="btn-outline !px-4 !py-2 text-xs">
                        Reply by email
                      </a>
                    </div>
                  </dl>
                </details>
              ))}
            </div>
          </section>
        )}

        {tab === "registrations" && (
          <section className="mt-8">
            <ExportBar type="registrations" note="Free registrations, Razorpay payments and pre-activation seat reservations." />
            <Table
              head={["Received", "Programme", "Attendee", "Seats", "Amount", "Status"]}
              rows={registrations.map((r) => [
                new Date(r.createdAt).toLocaleDateString("en-IN"),
                r.workshopTitle,
                <span key="n">
                  <span className="text-ink">{r.name}</span>
                  <span className="block text-xs text-slate">
                    {r.email} · {r.phone}
                  </span>
                </span>,
                String(r.seats),
                r.amount ? formatINR(r.amount) : "Free",
                <span key="s" className={r.status === "reserved" ? "text-champagne-deep" : "text-ink"}>
                  {r.status}
                  {r.paymentId && <span className="block font-mono text-[0.65rem] text-slate">{r.paymentId}</span>}
                </span>,
              ])}
              empty="No registrations yet."
            />
          </section>
        )}
      </div>

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 max-w-sm px-5 py-3 text-sm shadow-lg ${
            toast.tone === "ok" ? "bg-ink text-canvas" : "bg-[#7A2121] text-white"
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}

/* ---------------- pieces ---------------- */

function StatusBar({ status }: { status: Status }) {
  const items = [
    {
      ok: status.persistent,
      label: status.storage === "redis" ? "Storage: Redis (KV)" : "Storage: local file",
      hint: status.persistent ? "" : "Read-only on this host. Connect Vercel KV / Upstash to enable saving.",
    },
    { ok: status.mail, label: "Email routing", hint: status.mail ? "" : "Set RESEND_API_KEY and MAIL_FROM." },
    {
      ok: status.payments,
      label: "Razorpay payments",
      hint: status.payments ? "" : "Pending merchant activation. Paid programmes accept reservations.",
    },
  ];
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map((i) => (
        <div key={i.label} className="border border-divider bg-card px-4 py-3 text-sm">
          <p className="flex items-center gap-2 font-medium text-ink">
            <span className={`h-2 w-2 rounded-full ${i.ok ? "bg-[#3C7A4A]" : "bg-champagne"}`} aria-hidden />
            {i.label}
            <span className="text-xs font-normal text-slate">{i.ok ? "· active" : "· not configured"}</span>
          </p>
          {i.hint && <p className="mt-1 text-xs text-slate">{i.hint}</p>}
        </div>
      ))}
    </div>
  );
}

function Table({ head, rows, empty }: { head: string[]; rows: React.ReactNode[][]; empty: string }) {
  return (
    <div className="mt-4 overflow-x-auto border border-divider bg-card">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-mist/60 text-xs uppercase tracking-[0.12em] text-slate">
          <tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-divider">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={head.length} className="px-4 py-8 text-center text-slate">{empty}</td>
            </tr>
          ) : (
            rows.map((r, i) => (
              <tr key={i} className="align-top">
                {r.map((c, j) => <td key={j} className="px-4 py-3 text-slate">{c}</td>)}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function Badges({ items }: { items: [boolean, string, string][] }) {
  return (
    <span className="flex flex-wrap gap-1">
      {items.map(([on, yes, no]) => (
        <span
          key={yes}
          className={`px-2 py-0.5 text-xs ${on ? "bg-champagne-soft text-ink" : "border border-divider text-slate"}`}
        >
          {on ? yes : no}
        </span>
      ))}
    </span>
  );
}

function RowActions({ onEdit, onDelete, viewHref }: { onEdit: () => void; onDelete: () => void; viewHref?: string }) {
  return (
    <span className="flex justify-end gap-3 whitespace-nowrap text-xs">
      {viewHref && (
        <Link href={viewHref} target="_blank" className="link-underline text-slate">View</Link>
      )}
      <button onClick={onEdit} className="link-underline font-medium text-ink">Edit</button>
      <button onClick={onDelete} className="link-underline text-[#9B2C2C]">Delete</button>
    </span>
  );
}

function ExportBar({ type, note }: { type: string; note: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-slate">{note}</p>
      <a href={`/api/admin/export?type=${type}`} className="btn-outline !px-4 !py-2 text-xs">
        Export CSV
      </a>
    </div>
  );
}

function F({ label, hint, children, wide }: { label: string; hint?: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <label className={`block ${wide ? "md:col-span-2" : ""}`}>
      <span className="label">
        {label}
        {hint && <span className="ml-2 font-normal normal-case tracking-normal text-slate/70">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#C5A059]" />
      {label}
    </label>
  );
}

const lines = (a: string[]) => a.join("\n");

function WorkshopEditor({
  initial,
  onSave,
  onCancel,
}: {
  initial: Workshop | null;
  onSave: (item: Record<string, unknown>) => Promise<void>;
  onCancel: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState(() => ({
    id: initial?.id ?? "",
    slug: initial?.slug ?? "",
    title: initial?.title ?? "",
    format: initial?.format ?? "Workshop",
    summary: initial?.summary ?? "",
    date: initial?.date ?? "",
    startTime: initial?.startTime ?? "10:00",
    endTime: initial?.endTime ?? "13:00",
    mode: initial?.mode ?? "In-person",
    location: initial?.location ?? "",
    price: String(initial?.price ?? 0),
    seatsTotal: String(initial?.seatsTotal ?? 30),
    seatsBooked: String(initial?.seatsBooked ?? 0),
    takeaways: lines(initial?.takeaways ?? []),
    audience: lines(initial?.audience ?? []),
    prerequisites: lines(initial?.prerequisites ?? []),
    curriculum: lines(initial?.curriculum ?? []),
    trainerName: initial?.trainerName ?? "Archana Chandrasekar",
    trainerBio: initial?.trainerBio ?? "",
    image: initial?.image ?? "",
    published: initial?.published ?? false,
    registrationOpen: initial?.registrationOpen ?? true,
  }));
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((x) => ({ ...x, [k]: e.target.value }));

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        await onSave(f);
        setBusy(false);
      }}
      className="border border-divider bg-card p-6 md:p-8"
    >
      <h2 className="font-serif text-3xl text-ink">{initial ? "Edit programme" : "New programme"}</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <F label="Title" wide><input required className="field" value={f.title} onChange={set("title")} /></F>
        <F label="Format">
          <select className="field" value={f.format} onChange={set("format")}>
            {WORKSHOP_FORMATS.map((x) => <option key={x}>{x}</option>)}
          </select>
        </F>
        <F label="URL slug" hint="optional, generated from title">
          <input className="field" value={f.slug} onChange={set("slug")} placeholder="executive-presence-masterclass" />
        </F>
        <F label="Summary" wide><textarea rows={3} className="field" value={f.summary} onChange={set("summary")} /></F>
        <F label="Date"><input required type="date" className="field" value={f.date} onChange={set("date")} /></F>
        <div className="grid grid-cols-2 gap-4">
          <F label="Start (IST)"><input type="time" className="field" value={f.startTime} onChange={set("startTime")} /></F>
          <F label="End (IST)"><input type="time" className="field" value={f.endTime} onChange={set("endTime")} /></F>
        </div>
        <F label="Mode">
          <select className="field" value={f.mode} onChange={set("mode")}>
            {WORKSHOP_MODES.map((x) => <option key={x}>{x}</option>)}
          </select>
        </F>
        <F label="Location"><input className="field" value={f.location} onChange={set("location")} placeholder="Chennai / Live online (Zoom)" /></F>
        <F label="Fee per seat (₹)" hint="0 = complimentary"><input type="number" min={0} className="field" value={f.price} onChange={set("price")} /></F>
        <div className="grid grid-cols-2 gap-4">
          <F label="Total seats"><input type="number" min={0} className="field" value={f.seatsTotal} onChange={set("seatsTotal")} /></F>
          <F label="Seats booked"><input type="number" min={0} className="field" value={f.seatsBooked} onChange={set("seatsBooked")} /></F>
        </div>
        <F label="Key takeaways" hint="one per line"><textarea rows={4} className="field" value={f.takeaways} onChange={set("takeaways")} /></F>
        <F label="Curriculum" hint='one module per line, "Title: detail"'><textarea rows={4} className="field" value={f.curriculum} onChange={set("curriculum")} /></F>
        <F label="Who it's for" hint="one per line"><textarea rows={3} className="field" value={f.audience} onChange={set("audience")} /></F>
        <F label="Prerequisites" hint="one per line"><textarea rows={3} className="field" value={f.prerequisites} onChange={set("prerequisites")} /></F>
        <F label="Facilitator name"><input className="field" value={f.trainerName} onChange={set("trainerName")} /></F>
        <F label="Image" hint="/images/… path or https:// URL; blank = placeholder">
          <input className="field" value={f.image} onChange={set("image")} />
        </F>
        <F label="Facilitator bio" wide><textarea rows={3} className="field" value={f.trainerBio} onChange={set("trainerBio")} /></F>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-divider pt-6">
        <Toggle checked={f.published} onChange={(v) => setF((x) => ({ ...x, published: v }))} label="Published on site" />
        <Toggle checked={f.registrationOpen} onChange={(v) => setF((x) => ({ ...x, registrationOpen: v }))} label="Registration open" />
        <div className="ml-auto flex gap-3">
          <button type="button" onClick={onCancel} className="btn-outline !py-2.5">Cancel</button>
          <button type="submit" disabled={busy} className="btn-primary !py-2.5">{busy ? "Saving…" : "Save programme"}</button>
        </div>
      </div>
    </form>
  );
}

function ReflectionEditor({
  initial,
  onSave,
  onCancel,
}: {
  initial: Reflection | null;
  onSave: (item: Record<string, unknown>) => Promise<void>;
  onCancel: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState(() => ({
    id: initial?.id ?? "",
    slug: initial?.slug ?? "",
    title: initial?.title ?? "",
    theme: initial?.theme ?? "",
    excerpt: initial?.excerpt ?? "",
    quote: initial?.quote ?? "",
    date: initial?.date ?? new Date().toISOString().slice(0, 10),
    readTime: initial?.readTime ?? "",
    body: (initial?.body ?? []).join("\n\n"),
    featured: initial?.featured ?? false,
    published: initial?.published ?? false,
  }));
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((x) => ({ ...x, [k]: e.target.value }));

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        await onSave(f);
        setBusy(false);
      }}
      className="border border-divider bg-card p-6 md:p-8"
    >
      <h2 className="font-serif text-3xl text-ink">{initial ? "Edit reflection" : "New reflection"}</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <F label="Title" wide><input required className="field" value={f.title} onChange={set("title")} /></F>
        <F label="Theme" hint="e.g. Leadership agility"><input className="field" value={f.theme} onChange={set("theme")} /></F>
        <F label="Date"><input type="date" className="field" value={f.date} onChange={set("date")} /></F>
        <F label="Excerpt" hint="1–2 sentences for listings" wide><textarea rows={2} className="field" value={f.excerpt} onChange={set("excerpt")} /></F>
        <F label="Pull quote" hint="shown on Home when featured" wide><textarea rows={2} className="field" value={f.quote} onChange={set("quote")} /></F>
        <F label="Essay" hint="separate paragraphs with a blank line" wide>
          <textarea required rows={14} className="field font-serif text-lg leading-relaxed" value={f.body} onChange={set("body")} />
        </F>
        <F label="URL slug" hint="optional"><input className="field" value={f.slug} onChange={set("slug")} /></F>
        <F label="Read time" hint="optional, auto-calculated"><input className="field" value={f.readTime} onChange={set("readTime")} placeholder="4 min" /></F>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-divider pt-6">
        <Toggle checked={f.published} onChange={(v) => setF((x) => ({ ...x, published: v }))} label="Published" />
        <Toggle checked={f.featured} onChange={(v) => setF((x) => ({ ...x, featured: v }))} label="Feature on Home" />
        <div className="ml-auto flex gap-3">
          <button type="button" onClick={onCancel} className="btn-outline !py-2.5">Cancel</button>
          <button type="submit" disabled={busy} className="btn-primary !py-2.5">{busy ? "Saving…" : "Save reflection"}</button>
        </div>
      </div>
    </form>
  );
}
