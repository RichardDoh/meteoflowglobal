# Newsroom management guide

The newsroom is file-based: there is no admin panel to secure or maintain. Adding news means editing two files and redeploying.

## Article record (`content/news/index.ts`)
| Field | Purpose |
|---|---|
| `kind` | `"article"` (page on our site) or `"coverage"` (external link only) |
| `id` | Unique identifier, e.g. `2027-03-partnership-x` |
| `slug` | URL: `/news/<slug>` (lowercase, hyphens) |
| `title`, `excerpt` | Headline and 1–2 sentence summary |
| `category` | One of: Awards & Recognition, Media Coverage, Corporate Announcements, Partnerships, Events & Engagements, Innovation & Impact. Only categories with published content are shown |
| `author` | e.g. "MeteoFlow Newsroom" |
| `publishedAt` | Date MeteoFlow publishes the entry. **Never back-date** |
| `location` | Optional |
| `sourceType` | MeteoFlow announcement / Institutional publication / Government publication / Independent media / University publication |
| `originalSource` | `{ organisation, title, url, publishedAt?, type }`: the original publication and **its** date |
| `additionalSources` | Other authoritative coverage of the same milestone (consolidate, don't duplicate) |
| `image` | `{ src, alt, credit, width, height }`: featured image with alt text and credit |
| `featured` | Pins the story at the top of News and the homepage |
| `status` | `"draft"` or `"published"` |
| `seoTitle`, `seoDescription` | Search and social metadata |
| `readingMinutes` | Estimate |

The body goes in `content/news/<slug>.mdx` (Markdown: `##` headings, lists, **bold**, links). Register it in `loaders`:

```ts
"<slug>": () => import("./<slug>.mdx"),
```

## Workflow
1. Draft the record with `status: "draft"` and write the MDX body.
2. Preview locally with drafts visible: `SHOW_DRAFT_CONTENT=true npm run dev`, then open `/news/<slug>`.
3. Fact-check against the original source. Record the source in `MEDIA_SOURCE_REGISTRY.md` (and `AWARDS_REGISTRY.md` for awards).
4. Images: use only owned or permission-cleared images. Record them in `MEDIA_ASSET_REGISTRY.md`. Recommended size is 1600 × 900.
5. Set `status: "published"`, then `npm run build` and deploy. The article appears on `/news`, on the homepage (latest three), in the sitemap, and with NewsArticle structured data.

Drafts are never visible in production: their URLs return 404, and they are excluded from listings and the sitemap.

## Editorial rules
- Summarise in our own words. Never copy third-party articles or photos without permission.
- Always show the source organisation and link to the original. Keep their date separate from ours.
- One milestone = one article. Add extra coverage to `additionalSources`.
- Organisers, judges and publishers are not partners unless a formal agreement exists.
- No technical or prototype detail: describe purpose and impact, not implementation.
- Awards: exact official title, category, event, date and recipient (team vs. company).

## Adding coverage without an article
Add a `kind: "coverage"` entry (with `originalSource`, and `relatesTo` if it covers a milestone that already has an article). Coverage entries appear in the "In the media" list on `/news` and link to the publisher.
