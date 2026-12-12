import Image from "next/image";
import Link from "next/link";
import { formatDate, type NewsArticle } from "@/content/news";

/** Editorial news card: dominant image, gold category, data-label date and source. */
export function NewsCard({ article, featured = false, headingLevel = 3 }: { article: NewsArticle; featured?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={`group relative grid gap-7 ${featured ? "lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14" : ""}`}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-panel-2">
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
          style={{ objectPosition: article.imageFocus ?? "50% 50%" }}
        />
      </div>
      <div className={featured ? "lg:pb-4" : ""}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-sm font-semibold text-gold-accent">{article.category}</span>
          <span aria-hidden="true" className="text-muted">·</span>
          <time dateTime={article.publishedAt} className="data-label">{formatDate(article.publishedAt)}</time>
          {article.status === "draft" ? <span className="rounded-full border border-[color:var(--warn-text)]/50 px-2 py-0.5 text-xs font-semibold text-warn">Draft</span> : null}
        </p>
        <H className={`mt-4 ${featured ? "font-heading text-[clamp(1.6rem,1.2rem+1.5vw,2.6rem)] font-semibold leading-[1.12] tracking-tight text-ink" : "t-h3"}`}>
          <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-link">{article.title}</Link>
        </H>
        <p className="mt-4 text-muted">{article.excerpt}</p>
        {article.originalSource ? <p className="data-label mt-5">Source · {article.originalSource.organisation}</p> : null}
      </div>
    </article>
  );
}
