import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { NewsCard } from "@/components/sections/NewsCard";
import { ShareLinks } from "@/components/sections/ShareLinks";
import { SourceList } from "@/components/sections/SourceList";
import { formatDate, loaders, news, visibleArticles, type NewsArticle } from "@/content/news";
import { features } from "@/config/features";
import { company, siteUrl } from "@/config/company";
import { pageMetadata } from "@/lib/utilities/seo";
import { MediaGallery } from "@/components/media/MediaGallery";
import { getMedia } from "@/config/media";

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleArticles(features.showDraftContent).map((a) => ({ slug: a.slug }));
}

function find(slug: string): NewsArticle | null {
  const a = news.find((n): n is NewsArticle => n.kind === "article" && n.slug === slug);
  if (!a || (a.status === "draft" && !features.showDraftContent)) return null;
  return a;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = find(slug);
  if (!a) return {};
  const base = pageMetadata({ title: a.seoTitle, description: a.seoDescription, path: `/news/${a.slug}`, type: "article", noindex: a.status === "draft" });
  const image = { url: a.image.src, width: a.image.width, height: a.image.height, alt: a.image.alt };
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: a.publishedAt, authors: [a.author], section: a.category, images: [image] },
    twitter: { ...base.twitter, images: [a.image.src] },
  };
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = find(slug);
  const load = loaders[slug];
  if (!a || !load) notFound();
  const { default: Body } = await load();
  const url = `${siteUrl()}/news/${a.slug}`;
  const related = visibleArticles(features.showDraftContent)
    .filter((r) => r.slug !== a.slug)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category))
    .slice(0, 3);
  const sources = [a.originalSource, ...(a.additionalSources ?? [])].filter((s): s is NonNullable<typeof s> => !!s);

  return (
    <>
      <article aria-labelledby="article-title" className="pb-16 pt-10">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs items={[{ label: "News & Media", href: "/news" }, { label: a.title, href: `/news/${a.slug}` }]} />
            {a.status === "draft" ? (
              <p role="note" className="mb-8 rounded-xl border border-[color:var(--warn-text)]/40 bg-[color:var(--warn-text)]/8 p-4 text-sm font-medium text-ink">
                Draft — not yet approved for publication. Not visible in production and not indexed.
              </p>
            ) : null}
            <p className="eyebrow">{a.category}</p>
            <h1 id="article-title" className="t-h1 mt-4">{a.title}</h1>
            <p className="t-lead mt-5">{a.excerpt}</p>
            <dl className="mt-7 grid gap-x-8 gap-y-3 border-y border-hairline py-5 text-sm sm:grid-cols-2">
              <div><dt className="text-muted">Published by</dt><dd className="font-medium text-ink">{a.author} · {a.sourceType}</dd></div>
              <div><dt className="text-muted">Published on MeteoFlow</dt><dd className="font-medium text-ink"><time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time></dd></div>
              {a.originalSource ? (
                <div>
                  <dt className="text-muted">Original publication</dt>
                  <dd className="font-medium text-ink">
                    {a.originalSource.organisation}
                    {a.originalSource.publishedAt ? <>, <time dateTime={a.originalSource.publishedAt}>{formatDate(a.originalSource.publishedAt)}</time></> : null}
                  </dd>
                </div>
              ) : null}
              {a.location ? <div><dt className="text-muted">Location</dt><dd className="font-medium text-ink">{a.location}</dd></div> : null}
            </dl>
          </div>

          <figure className="mx-auto mt-10 max-w-5xl">
            <Image src={a.image.src} alt={a.image.alt} width={a.image.width} height={a.image.height} priority sizes="(min-width: 1100px) 1024px, 100vw" className="h-auto w-full rounded-[var(--radius-lg)] border border-hairline" />
            <figcaption className="mt-3 text-sm text-muted">{a.image.credit}</figcaption>
          </figure>

          <div className="article-body mx-auto mt-12 max-w-3xl"><Body /></div>

          {a.gallery?.length ? (
            <section aria-labelledby="gallery-heading" className="mx-auto mt-16 max-w-5xl">
              <p className="data-label">Photographs & video · MeteoFlow</p>
              <h2 id="gallery-heading" className="t-h3 mt-2 mb-6">In pictures</h2>
              <MediaGallery items={a.gallery.map(getMedia)} filters={false} />
            </section>
          ) : null}

          <div className="mx-auto mt-12 max-w-3xl space-y-10">
            {a.originalSource ? (
              <aside aria-labelledby="source-heading" className="rounded-[var(--radius-lg)] border-l-4 border-l-[color:var(--brand-2)] bg-panel-2 p-6 md:p-8">
                <h2 id="source-heading" className="text-lg">Source: {a.originalSource.organisation}</h2>
                <p className="mt-2 text-muted">
                  This article is MeteoFlow&apos;s own summary of {a.originalSource.organisation}&apos;s publication
                  {a.originalSource.publishedAt ? <> of {formatDate(a.originalSource.publishedAt)}</> : null}. Please refer to the original for the full official report.
                </p>
                <a href={a.originalSource.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-accent-ink">
                  Read the Official {a.originalSource.organisation.includes("GMet") ? "GMet" : a.originalSource.organisation} Publication <ExternalLink aria-hidden="true" size={17} /><span className="sr-only"> (opens in a new tab)</span>
                </a>
              </aside>
            ) : null}

            {sources.length > 1 ? (
              <section aria-labelledby="refs-heading">
                <h2 id="refs-heading" className="text-lg">Original sources and coverage</h2>
                <div className="mt-4"><SourceList sources={sources} /></div>
              </section>
            ) : null}

            <ShareLinks url={url} title={a.title} />
            <Link href="/news" className="inline-flex min-h-11 items-center gap-2 font-semibold text-link"><ArrowLeft aria-hidden="true" size={18} />Back to News &amp; Media</Link>
          </div>
        </div>
      </article>

      {related.length ? (
        <section aria-labelledby="related-heading" className="section-tight bg-panel-2/60">
          <div className="container-site">
            <h2 id="related-heading" className="t-h2 mb-10">Related news</h2>
            <div className="grid gap-8 md:grid-cols-3">{related.map((r) => <NewsCard key={r.slug} article={r} />)}</div>
          </div>
        </section>
      ) : null}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: a.title,
          description: a.seoDescription,
          image: [`${siteUrl()}${a.image.src}`],
          datePublished: a.publishedAt,
          dateModified: a.publishedAt,
          articleSection: a.category,
          ...(a.location ? { contentLocation: { "@type": "Place", name: a.location } } : {}),
          author: { "@type": "Organization", name: company.name, url: siteUrl() },
          publisher: { "@type": "Organization", name: company.name, logo: { "@type": "ImageObject", url: `${siteUrl()}/brand/meteoflow-logo.png` } },
          mainEntityOfPage: url,
          ...(sources.length ? { citation: sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, publisher: { "@type": "Organization", name: s.organisation }, ...(s.publishedAt ? { datePublished: s.publishedAt } : {}) })) } : {}),
        }}
      />
    </>
  );
}
