# MeteoFlow — Corporate Website

**Empowering Weather. Connecting the World.** · *Digitalize. Communicate. Innovate.*

The official corporate website of MeteoFlow, an internationally recognized weather and climate technology initiative. Version 2.0 has six pages (Home, About Us, Services, Partnerships, News & Media, Contact), a file-based newsroom, verified international recognition (Digital Tech Summit 2026, Copenhagen), and partnership, investment and general enquiry forms backed by a real submission pipeline.

**Atmospheric Intelligence edition:** a live Three.js Earth hero (Natural Earth coastlines, clouds, atmospheric scattering, wind streamlines), page-specific atmospheric visuals and an editorial design system. See [docs/VISUAL_TRANSFORMATION_REPORT.md](docs/VISUAL_TRANSFORMATION_REPORT.md).

The site deliberately contains **no prototype material**: no screenshots, demos, technical architecture or demo requests. It reuses only the authentic MeteoFlow brand assets (logo files, colour tokens, self-hosted fonts).

## Quick start

```bash
npm install
cp .env.example .env.local     # optional for development
npm run dev                    # http://localhost:3000
```

In development, form submissions are written to `.data/leads.ndjson` (gitignored) so the forms work end to end without a database. Preview draft news with `SHOW_DRAFT_CONTENT=true npm run dev`.

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript strict type-check |
| `npm run test` | Unit and integration tests (Vitest) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run test:e2e` | End-to-end and accessibility tests (Playwright + axe; run `npm run build` first) |
| `npm run visuals` | Regenerate the Earth texture, engine posters and SVG artwork (`public/visuals/`) |
| `npm run db:migrate` | Apply SQL migrations to `DATABASE_URL` |
| `npm run leads:export -- <table>` | Authorised CSV export of enquiries (no public admin UI exists) |

Node.js ≥ 20.9 is required. `.npmrc` sets `legacy-peer-deps=true` to work around an npm optional-peer resolution bug with the test tooling.

## Stack

Next.js 16 (App Router, static rendering) · React 19 · Three.js 0.186 (home hero only, lazy-loaded) · TypeScript (strict) · Tailwind CSS 4 with the original MeteoFlow CSS custom properties · Zod 4 · MDX newsroom · PostgreSQL via `postgres` · Resend-compatible email over HTTPS · Lucide icons · Vitest · Playwright · axe-core.

## Project structure

```
app/                 Routes (pages, API route handlers, sitemap, robots, icons)
components/          brand, layout, visuals (EarthCanvas, heroes, atmosphere), sections, forms, ui
lib/visuals/         Earth engine + shaders, generative geometry
scripts/visuals/     asset generator (npm run visuals)
config/              brand messaging, navigation, the three services, verified recognition, feature flags
content/news/        newsroom (metadata registry + MDX article bodies)
lib/                 validation, database, email, security, audio, voice, analytics, utilities, forms
database/migrations  SQL schema
scripts/             migrate and export scripts
public/              brand, fonts, icons, media (event photos & videos), visuals (textures, posters, SVG artwork), og image
tests/               unit, integration, e2e
docs/                architecture, brand, deployment, security, content, tests, audits, previews
```

## Documentation

Strategy and verification:
[International brand positioning](docs/INTERNATIONAL_BRAND_POSITIONING.md) ·
[Awards registry](docs/AWARDS_REGISTRY.md) ·
[Official media source registry](docs/MEDIA_SOURCE_REGISTRY.md) ·
[Factual verification report](docs/FACTUAL_VERIFICATION.md) ·
[News content package](docs/NEWS_CONTENT_PACKAGE.md) ·
[Media asset registry](docs/MEDIA_ASSET_REGISTRY.md) ·
[Newsroom guide](docs/NEWSROOM_GUIDE.md)

Engineering:
[Architecture](docs/ARCHITECTURE.md) ·
[Brand guidelines](docs/BRAND_GUIDELINES.md) ·
[Deployment](docs/DEPLOYMENT.md) ·
[Security](docs/SECURITY.md) ·
[Test report](docs/TEST_REPORT.md) ·
[Launch checklist](docs/LAUNCH_CHECKLIST.md) ·
[Final audit](docs/FINAL_AUDIT.md) ·
[Source audit (internal)](docs/SOURCE_AUDIT.md) ·
[Visual transformation report](docs/VISUAL_TRANSFORMATION_REPORT.md) · [Media selection report](docs/MEDIA_SELECTION_REPORT.md) · before/after screenshots in `docs/screenshots/`

## Status

Deployment-ready but **not deployed**: no hosting, domain, database or email credentials were available. See [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md) for the remaining steps, including content that requires company confirmation before launch.
