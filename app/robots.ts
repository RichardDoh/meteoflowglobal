import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/company";

/** Production indexing is opt-in (ALLOW_INDEXING=true) so previews are never indexed by accident. */
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.ALLOW_INDEXING === "true";
  return {
    rules: allow ? [{ userAgent: "*", allow: "/", disallow: ["/api/"] }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
