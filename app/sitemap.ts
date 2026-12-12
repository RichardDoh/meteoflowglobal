import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/company";
import { news } from "@/content/news";

const PAGES: [string, number][] = [
  ["/", 1], ["/about", 0.9], ["/services", 0.9], ["/partnerships", 0.9], ["/news", 0.8], ["/contact", 0.7],
  ["/privacy", 0.2], ["/terms", 0.2], ["/accessibility", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();
  return [
    ...PAGES.map(([p, priority]) => ({ url: `${base}${p === "/" ? "" : p}`, lastModified: now, changeFrequency: "monthly" as const, priority })),
    // Only published MeteoFlow articles; drafts and external coverage are never listed.
    ...news
      .filter((n) => n.kind === "article" && n.status === "published")
      .map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: new Date(n.publishedAt), changeFrequency: "yearly" as const, priority: 0.8 })),
  ];
}
