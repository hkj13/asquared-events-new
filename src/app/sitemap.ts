import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getReflections, getUpcomingWorkshops } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const core = ["", "/learning", "/consulting", "/events", "/founders-desk", "/workshops", "/enquire"].map(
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

  const [workshops, reflections] = await Promise.all([getUpcomingWorkshops(), getReflections()]);
  return [
    ...core,
    ...workshops.map((w) => ({
      url: `${SITE_URL}/workshops/${w.slug}`,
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
