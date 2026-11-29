import { NextResponse } from "next/server";
import { isAuthed } from "./auth";
import { slugify } from "./format";
import { StoreUnavailableError } from "./store";
import { WORKSHOP_FORMATS, WORKSHOP_MODES, type Reflection, type Workshop } from "./types";

export function requireAdmin() {
  if (!isAuthed()) return NextResponse.json({ ok: false, error: "Not signed in." }, { status: 401 });
  return null;
}

export function storeError(err: unknown) {
  const msg = err instanceof StoreUnavailableError ? err.message : "Save failed. Please try again.";
  console.error("[admin]", err);
  return NextResponse.json({ ok: false, error: msg }, { status: 503 });
}

const s = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const list = (v: unknown, max = 30) =>
  (Array.isArray(v) ? v : typeof v === "string" ? v.split("\n") : [])
    .map((x) => s(x, 600))
    .filter(Boolean)
    .slice(0, max);
const int = (v: unknown, min = 0, max = 100000) => Math.min(max, Math.max(min, Math.floor(Number(v) || 0)));
const ymd = (v: unknown) => (/^\d{4}-\d{2}-\d{2}$/.test(s(v)) ? s(v) : "");
const hm = (v: unknown) => (/^\d{2}:\d{2}$/.test(s(v)) ? s(v) : "");

export function cleanWorkshop(raw: Record<string, unknown>, existing: Workshop[]): Workshop | string {
  const title = s(raw.title, 160);
  if (!title) return "Title is required.";
  const date = ymd(raw.date);
  if (!date) return "A valid date is required.";
  const startTime = hm(raw.startTime) || "10:00";
  const endTime = hm(raw.endTime) || "12:00";
  const id = s(raw.id, 60) || `ws_${Date.now().toString(36)}`;
  let slug = slugify(s(raw.slug, 100) || title) || id;
  if (existing.some((w) => w.slug === slug && w.id !== id)) slug = `${slug}-${date}`;
  const format = WORKSHOP_FORMATS.find((f) => f === raw.format) ?? "Workshop";
  const mode = WORKSHOP_MODES.find((m) => m === raw.mode) ?? "In-person";
  const seatsTotal = int(raw.seatsTotal, 0, 10000);
  const image = s(raw.image, 500);
  if (image && !image.startsWith("/") && !image.startsWith("https://")) return "Image must be a /images/… path or an https:// URL.";
  return {
    id,
    slug,
    title,
    format,
    summary: s(raw.summary, 1200),
    date,
    startTime,
    endTime,
    mode,
    location: s(raw.location, 200),
    price: int(raw.price, 0, 10000000),
    seatsTotal,
    seatsBooked: Math.min(int(raw.seatsBooked, 0, 10000), seatsTotal),
    takeaways: list(raw.takeaways),
    audience: list(raw.audience),
    prerequisites: list(raw.prerequisites),
    curriculum: list(raw.curriculum),
    trainerName: s(raw.trainerName, 120) || "Archana Chandrasekar",
    trainerBio: s(raw.trainerBio, 2000),
    image,
    published: raw.published === true,
    registrationOpen: raw.registrationOpen === true,
  };
}

export function cleanReflection(raw: Record<string, unknown>, existing: Reflection[]): Reflection | string {
  const title = s(raw.title, 200);
  if (!title) return "Title is required.";
  const id = s(raw.id, 60) || `rf_${Date.now().toString(36)}`;
  let slug = slugify(s(raw.slug, 120) || title) || id;
  if (existing.some((r) => r.slug === slug && r.id !== id)) slug = `${slug}-${id.slice(-4)}`;
  const body =
    typeof raw.body === "string"
      ? raw.body.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean)
      : list(raw.body, 60);
  if (!body.length) return "The essay body is empty.";
  const words = body.join(" ").split(/\s+/).length;
  return {
    id,
    slug,
    title,
    theme: s(raw.theme, 80) || "Leadership",
    excerpt: s(raw.excerpt, 600) || body[0].slice(0, 220),
    quote: s(raw.quote, 400),
    date: ymd(raw.date) || new Date().toISOString().slice(0, 10),
    readTime: s(raw.readTime, 20) || `${Math.max(1, Math.round(words / 200))} min`,
    body: body.map((p) => p.slice(0, 5000)),
    featured: raw.featured === true,
    published: raw.published === true,
  };
}
