import type { Workshop } from "./types";

const TZ = "Asia/Kolkata";

function asDate(ymd: string, hm = "12:00") {
  // Interpret as IST wall-clock time.
  return new Date(`${ymd}T${hm}:00+05:30`);
}

export function formatDate(ymd: string, opts: Intl.DateTimeFormatOptions = {}) {
  if (!ymd) return "";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: TZ,
    day: "numeric",
    month: "long",
    year: "numeric",
    ...opts,
  }).format(asDate(ymd));
}

export function formatTime(hm: string) {
  if (!hm) return "";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: TZ,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(asDate("2026-01-01", hm))
    .toUpperCase();
}

export function dateParts(ymd: string) {
  const d = asDate(ymd);
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-IN", { timeZone: TZ, ...o }).format(d);
  return { day: f({ day: "2-digit" }), month: f({ month: "short" }), weekday: f({ weekday: "short" }) };
}

export function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function seatsLeft(w: Pick<Workshop, "seatsTotal" | "seatsBooked">) {
  return Math.max(0, w.seatsTotal - w.seatsBooked);
}

export function seatLabel(w: Pick<Workshop, "seatsTotal" | "seatsBooked" | "registrationOpen">) {
  const left = seatsLeft(w);
  if (!w.registrationOpen) return "Registration closed";
  if (left === 0) return "Fully booked";
  if (left <= 5) return `Only ${left} seat${left === 1 ? "" : "s"} left`;
  return `${left} of ${w.seatsTotal} seats available`;
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .slice(0, 80);
}

export function newId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
