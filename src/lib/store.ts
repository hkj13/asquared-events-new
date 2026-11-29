/* Persistence for admin-managed content, enquiries and registrations.
 *
 * Backends, picked automatically:
 *  1. Redis over REST (Vercel KV / Upstash): set KV_REST_API_URL and
 *     KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / _TOKEN). Recommended
 *     for production on Vercel.
 *  2. Local JSON file (.data/store.json): used automatically when no Redis
 *     is configured. Works for `npm run dev` and self-hosted servers; on
 *     read-only hosts (e.g. Vercel without KV) writes fail with a clear
 *     StoreUnavailableError and reads fall back to the seed content. */

import { promises as fs } from "fs";
import path from "path";
import { SEED_REFLECTIONS, SEED_WORKSHOPS } from "./seed";
import type { Enquiry, Reflection, Registration, Workshop } from "./types";

type Collections = {
  workshops: Workshop[];
  reflections: Reflection[];
  enquiries: Enquiry[];
  registrations: Registration[];
};
type Name = keyof Collections;

const SEEDS: { [K in Name]: () => Collections[K] } = {
  workshops: () => structuredClone(SEED_WORKSHOPS),
  reflections: () => structuredClone(SEED_REFLECTIONS),
  enquiries: () => [],
  registrations: () => [],
};

export class StoreUnavailableError extends Error {
  constructor(detail: string) {
    super(
      `Storage is not writable (${detail}). Configure KV_REST_API_URL and KV_REST_API_TOKEN to enable saving.`
    );
  }
}

const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PREFIX = "asq:";
const FILE = path.join(process.cwd(), ".data", "store.json");

export function storageBackend(): "redis" | "file" {
  return KV_URL && KV_TOKEN ? "redis" : "file";
}

async function redis(cmd: (string | number)[]) {
  const res = await fetch(KV_URL!, {
    method: "POST",
    headers: { Authorization: `Bearer ${KV_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new StoreUnavailableError(`redis responded ${res.status}`);
  const json = (await res.json()) as { result?: unknown; error?: string };
  if (json.error) throw new StoreUnavailableError(json.error);
  return json.result;
}

async function readFileStore(): Promise<Partial<Collections>> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return {};
  }
}

export async function read<K extends Name>(name: K): Promise<Collections[K]> {
  try {
    if (storageBackend() === "redis") {
      const raw = await redis(["GET", PREFIX + name]);
      if (typeof raw === "string") return JSON.parse(raw);
    } else {
      const data = await readFileStore();
      if (data[name]) return data[name] as Collections[K];
    }
  } catch (err) {
    console.error(`[store] read ${name} failed, using seed`, err);
  }
  return SEEDS[name]();
}

export async function write<K extends Name>(name: K, value: Collections[K]) {
  if (storageBackend() === "redis") {
    await redis(["SET", PREFIX + name, JSON.stringify(value)]);
    return;
  }
  try {
    const data = await readFileStore();
    data[name] = value;
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    throw new StoreUnavailableError((err as NodeJS.ErrnoException).code || "file write failed");
  }
}

/* Read-modify-write helper. Low write volume makes this adequate; swap for
 * per-record keys if traffic ever grows. */
export async function update<K extends Name>(
  name: K,
  fn: (current: Collections[K]) => Collections[K]
) {
  const next = fn(await read(name));
  await write(name, next);
  return next;
}

/* ---------- Domain helpers ---------- */

export function todayIST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export async function getUpcomingWorkshops(limit?: number) {
  const today = todayIST();
  const list = (await read("workshops"))
    .filter((w) => w.published && w.date >= today)
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));
  return limit ? list.slice(0, limit) : list;
}

export async function getPastWorkshops() {
  const today = todayIST();
  return (await read("workshops"))
    .filter((w) => w.published && w.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getWorkshop(slug: string) {
  return (await read("workshops")).find((w) => w.slug === slug && w.published) ?? null;
}

export async function getReflections() {
  return (await read("reflections"))
    .filter((r) => r.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getReflection(slug: string) {
  return (await read("reflections")).find((r) => r.slug === slug && r.published) ?? null;
}

export async function getFeaturedReflection() {
  const list = await getReflections();
  return list.find((r) => r.featured) ?? list[0] ?? null;
}
