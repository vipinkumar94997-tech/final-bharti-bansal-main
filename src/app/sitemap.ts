import type { MetadataRoute } from "next";

import { createDataServerClient } from "@/lib/server-data";
import { absoluteUrl, LOCAL_AREAS } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dataClient = await createDataServerClient();
  const [blogs, treatments, cities, areas] = await Promise.all([
    dataClient.from("blogs").select("slug, updated_at").eq("is_published", true),
    dataClient.from("treatments").select("slug, updated_at").eq("is_active", true),
    dataClient.from("seo_cities").select("slug, updated_at").eq("is_active", true),
    dataClient.from("seo_area_pages").select("slug, updated_at, seo_cities!inner(slug)").eq("is_active", true),
  ]);

  const staticRoutes = [
    ["/", 1, "weekly"],
    ["/about", 0.8, "monthly"],
    ["/treatments", 0.9, "weekly"],
    ["/blogs", 0.8, "weekly"],
    ["/gallery", 0.6, "monthly"],
    ["/before-after", 0.7, "monthly"],
    ["/reviews", 0.7, "weekly"],
    ["/contact", 0.8, "monthly"],
    ["/privacy-policy", 0.2, "yearly"],
    ["/terms", 0.2, "yearly"],
  ] as const;

  const entries: MetadataRoute.Sitemap = staticRoutes.map(([path, priority, changeFrequency]) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));

  for (const row of blogs.data ?? []) entries.push({ url: absoluteUrl(`/blogs/${row.slug}`), lastModified: row.updated_at, changeFrequency: "monthly", priority: 0.7 });
  for (const row of treatments.data ?? []) entries.push({ url: absoluteUrl(`/treatments/${row.slug}`), lastModified: row.updated_at, changeFrequency: "monthly", priority: 0.8 });
  for (const row of cities.data ?? []) entries.push({ url: absoluteUrl(`/locations/${row.slug}`), lastModified: row.updated_at, changeFrequency: "monthly", priority: 0.8 });
  for (const row of areas.data ?? []) {
    const city = Array.isArray(row.seo_cities) ? row.seo_cities[0] : row.seo_cities;
    if (city?.slug) entries.push({ url: absoluteUrl(`/locations/${city.slug}/${row.slug}`), lastModified: row.updated_at, changeFrequency: "monthly", priority: 0.7 });
  }
  for (const slug of Object.keys(LOCAL_AREAS)) entries.push({ url: absoluteUrl(`/neurologist-in/${slug}`), changeFrequency: "monthly", priority: 0.7 });

  return entries;
}

