# Architecture (v2.0)

```
Browser ──► Next.js 16 (App Router)
             ├── Static pages: /, /about, /services, /partnerships, /news, /news/[slug], /contact, legal pages
             ├── Client islands: Header (mobile menu), ThemeSelector, ContactForms/EnquiryForm
             └── Route handlers (Node): POST /api/contact, POST /api/partnership, GET /api/health
                       │
                       ▼
             lib/forms/handleSubmission.ts
               origin check → JSON only → rate limit → size cap → Zod validation
               → honeypot + minimum fill time → persist (PostgreSQL | dev file) and/or email
               → truthful response (201 only if stored or delivered)
```

## Information architecture
Six primary pages and one "Partner With Us" CTA. Retired v1 URLs return 308 redirects (`next.config.ts`), so old links keep working. Awards live in `config/recognition.ts` and render on Home (showcase), About (journey and institutional coverage) and in the newsroom.

## Content model
- `config/company.ts`: official messaging; unverified contact fields are `null` and hidden.
- `config/services.ts`: exactly three services (high-level; no implementation detail).
- `config/recognition.ts`: verified awards, recognition indicators, and institutions with relationship labels.
- `content/news/index.ts` + `*.mdx`: newsroom records (see `NEWSROOM_GUIDE.md`). Draft gating uses `features.showDraftContent` at build time; drafts get 404 in production.

## Forms
`ContactForms` offers three tabs: General (→ `contact_submissions`), Strategic partnership and Investment (→ `partnership_enquiries.enquiry_type`). `?enquiry=partnership|investment` selects a tab; `?topic=` pre-selects the general category.

## SEO
Per-page metadata and canonicals (`lib/utilities/seo.ts`); Organization, WebSite, Service, FAQPage, BreadcrumbList and NewsArticle (with `citation` of original sources) structured data; sitemap of the six pages, legal pages and published articles; robots opt-in via `ALLOW_INDEXING`.

## Unchanged from v1
Design tokens and theming, security headers and CSP, lead storage and email abstraction, rate limiting, migrations and CLI export (see `SECURITY.md`, `DEPLOYMENT.md`).
