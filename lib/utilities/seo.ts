import type { Metadata } from "next";
import { company, siteUrl } from "@/config/company";

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  const url = `${siteUrl()}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url,
      siteName: company.name,
      type,
      locale: "en_GB",
      images: [{ url: "/og/meteoflow-og.png", width: 1200, height: 630, alt: `${company.name} — ${company.headline}` }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description, images: ["/og/meteoflow-og.png"] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
