import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { EVENTS, getReflections } from "@/lib/catalog";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core = ["", "/learning", "/consulting", "/events", "/magic-book-club", "/founders-desk", "/gallery", "/enquire"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );
  const legal = ["/privacy", "/legal"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.2,
  }));

  const events = EVENTS;
  const reflections = getReflections();
  return [
    ...core,
    ...events.map((e) => ({
      url: `${SITE_URL}/events/${e.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...reflections.map((r) => ({
      url: `${SITE_URL}/founders-desk/${r.slug}`,
      lastModified: new Date(r.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...legal,
  ];
}
