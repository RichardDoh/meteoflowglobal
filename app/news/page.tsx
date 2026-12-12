import { EditorialHero } from "@/components/visuals/Heroes";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/ui/CtaBand";
import { NewsCard } from "@/components/sections/NewsCard";
import { SourceList } from "@/components/sections/SourceList";
import { activeCategories, visibleArticles, visibleNews, type SourceRef } from "@/content/news";
import { features } from "@/config/features";
import { pageMetadata } from "@/lib/utilities/seo";
import { DeferredGallery } from "@/components/media/DeferredGallery";
import { media } from "@/config/media";

export const metadata = pageMetadata({
  title: "News & Media",
  description: "MeteoFlow newsroom: international recognition, institutional coverage and milestones, including the Digital Tech Summit 2026 awards in Copenhagen.",
  path: "/news",
});

export default function NewsPage() {
  const articles = visibleArticles(features.showDraftContent);
  const [featured, ...recent] = articles;
  const categories = activeCategories(features.showDraftContent);

  // Every external publication referenced by the newsroom, de-duplicated by URL.
  const coverage = new Map<string, SourceRef>();
  for (const n of visibleNews(features.showDraftContent)) {
    const refs = n.kind === "article" ? [n.originalSource, ...(n.additionalSources ?? [])] : [n.originalSource];
    for (const r of refs) if (r && !coverage.has(r.url)) coverage.set(r.url, r);
  }

  return (
    <>
      <EditorialHero
        eyebrow="News & Media"
        title={<>News, Milestones &amp;<br />Global Recognition</>}
        lead="Developments, international recognition and institutional coverage shaping MeteoFlow's journey."
        crumbs={[{ label: "News & Media", href: "/news" }]}
        aside={
          categories.length ? (
            <div className="lg:text-right">
              <p className="data-label">Categories</p>
              <ul aria-label="Categories" className="mt-3 flex flex-wrap gap-2 lg:justify-end">
                {categories.map((c) => <li key={c} className="rounded-full border border-[color:var(--gold)]/50 px-3 py-1 text-sm font-medium text-gold-accent">{c}</li>)}
              </ul>
            </div>
          ) : null
        }
      />

      {featured ? (
        <Section labelledBy="featured-heading">
          <h2 id="featured-heading" className="eyebrow mb-8">Featured story</h2>
          <NewsCard article={featured} featured headingLevel={3} />
        </Section>
      ) : (
        <Section>
          <p className="t-lead">News will be published here as MeteoFlow reaches new milestones.</p>
        </Section>
      )}

      {recent.length ? (
        <Section tone="alt" labelledBy="recent-heading">
          <h2 id="recent-heading" className="t-h2 mb-10">Recent news</h2>
          {recent.length === 1 ? (
            <NewsCard article={recent[0]!} featured headingLevel={3} />
          ) : (
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{recent.map((a) => <NewsCard key={a.slug} article={a} />)}</div>
          )}
        </Section>
      ) : null}

      <Section labelledBy="gallery-heading" id="gallery">
        <div className="mb-10 grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-3">Media gallery</p>
            <h2 id="gallery-heading" className="t-h1">Moments from the journey.</h2>
          </div>
          <p className="text-muted lg:pb-2">Photographs and video from Next Generation Digital Action 2026 and Digital Tech Summit in Copenhagen, and GMet&apos;s 1st Annual General Meeting in Accra. Select any item to enlarge.</p>
        </div>
        <DeferredGallery items={media} />
      </Section>

      {coverage.size ? (
        <Section tone="alt" labelledBy="coverage-heading">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="eyebrow mb-3">Media coverage</p>
              <h2 id="coverage-heading" className="t-h2">In the media</h2>
              <p className="mt-4 text-muted">Original publications by institutions and independent media. Each opens on the publisher&apos;s own website.</p>
            </div>
            <SourceList sources={[...coverage.values()]} />
          </div>
        </Section>
      ) : null}

      <CtaBand title="Media and partnership enquiries" text="For interviews, information or collaboration, we would be glad to hear from you." primary={{ label: "Contact Us", href: "/contact?topic=media" }} secondary={{ label: "Partner With Us", href: "/partnerships" }} />
    </>
  );
}
