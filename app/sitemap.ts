import type { MetadataRoute } from "next"
import { profile } from "@/content/profile"
import { getAllPosts } from "@/lib/journal"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl
  const pages: MetadataRoute.Sitemap = ["fr", "en"].flatMap((l) => [
    { url: `${base}/${l}`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/${l}/journal`, changeFrequency: "weekly", priority: 0.7 },
  ])
  const posts = getAllPosts().map((p) => ({ url: `${base}/${p.lang}/journal/${p.slug}`, lastModified: p.date, priority: 0.6 }))
  return [...pages, ...posts]
}
