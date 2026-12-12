# Test report — Atmospheric Intelligence edition + event media (11 December 2026)

## Event media update: actual results
| Check | Result |
|---|---|
| Lint / strict type-check / unit (26) / build / `npm audit` | All pass; 0 vulnerabilities |
| E2E | **100 / 100 passed** (Chromium desktop + Pixel 7), including **30 axe WCAG 2.2 AA scans with 0 violations** |
| New media tests | No broken images on Home, About, News and both articles; videos load only on request, are muted and silent with controls, and all MP4s are served as `video/mp4`; gallery filters (11 items, 4 for GMet AGM); lightbox opens, steps with arrow keys, closes with Escape and returns focus; Accra story published with gallery, sources and the no-partnership statement; homepage journey and visible third-party credit |

### Lighthouse after media integration (local production build)
| Page | Mobile perf / a11y / BP / SEO | Mobile LCP | Desktop |
|---|---|---|---|
| Home | 91 / 100 / 100 / 100 | 3.4 s | 100 × 4 |
| About | 97 / 100 / 100 / 100 | 2.5 s | 100 × 4 |
| News & Media (with gallery) | 94 / 100 / 100 / 100 | 3.1 s | 100 × 4 |
| Copenhagen article | 99 / 100 / 100 / 100 | 2.2 s | 100 × 4 |
| Accra article | 98 / 100 / 100 / 100 | 2.4 s | 100 × 4 |
| Services / Partnerships / Contact | 95 / 92 / 95 | 3.0 / 3.2 / 2.8 s | 100 × 4 |

Measured regressions and fixes during integration:
- `<video poster>` loaded eagerly (Home 88 → 91 and About 89 → 97 after switching to click-to-play lazy thumbnails).
- Gallery hydration cost about 100 ms TBT (News 89 → 94 after mounting the gallery near the viewport).
- Axe found a label-in-name issue on gallery tiles; fixed.

**Not met:** mobile LCP ≤ 2.5 s on Home, News, Services, Partnerships and Contact (2.8–3.4 s under simulated slow 4G).

---


Date: 2 December 2026 · Node 22.23 · Chromium 1243 (Playwright 1.63). Raw outputs are in `docs/test-output/`.

| Check | Result |
|---|---|
| `npm run lint` | **Pass**, 0 problems |
| `npm run typecheck` (strict) | **Pass** |
| `npm run test` | **26 / 26 passed** |
| `npm run build` | **Pass**: all pages static; the Three.js chunk (552 KB, **137 KB gzipped**) loads only on the homepage, after idle |
| `npm audit` | **0 vulnerabilities** |
| `npm run test:e2e` | **88 / 88 passed** (Chromium desktop + Pixel 7) |

## New E2E coverage for the visual system
- The home hero poster is visible immediately; **Pause motion** toggles `aria-pressed` and pauses all motion.
- The "Illustrative" disclaimer is visible.
- Under `prefers-reduced-motion: reduce` the WebGL canvas never becomes visible (poster only).
- No `<canvas>` exists on About, Services, Partnerships, News or Contact (WebGL is Home-only).
- About and Partnerships each have their own hero visual.
- Over dark heroes the header uses the white wordmark; elsewhere the logo swaps with the theme.
- All earlier checks still pass: six-page navigation, prototype exclusion and redirects, awards and article attribution, newsroom, forms really persisted, security headers, sitemap, theme persistence, and **axe WCAG 2.2 AA: 0 violations on 28 scans** (seven pages × light/dark × desktop/mobile).

## Lighthouse 12.8 (local production build)
| Page | Mobile perf / a11y / BP / SEO | Mobile LCP | Desktop |
|---|---|---|---|
| Home | 93 / 100 / 100 / 100 | 3.2 s | 100 / 100 / 100 / 100 (LCP 0.7 s) |
| About | 95 / 100 / 100 / 100 | 2.8 s | 100 × 4 |
| Services | 97 / 100 / 100 / 100 | 2.5 s | 100 × 4 |
| Partnerships | 95 / 100 / 100 / 100 | 2.8 s | 100 × 4 |
| News & Media | 96 / 100 / 100 / 100 | 2.8 s | 100 × 4 |
| Contact | 96 / 100 / 100 / 100 | 2.8 s | 100 × 4 |

CLS ≤ 0.032 and TBT ≤ 70 ms everywhere.

### Performance work done during this phase (measured)
| Problem found | Fix | Effect |
|---|---|---|
| Home TBT **56 s** on mobile (WebGL running on Lighthouse's CPU renderer) | Engine skips software WebGL and low-memory devices; 30 fps cap on mobile | TBT 56 s → 60 ms |
| Both hero posters preloaded on mobile | Art-directed `<picture>` via `getImageProps` | One poster per device |
| Poster rendered `loading="lazy"` | Explicit eager + `fetchpriority=high` | LCP 4.7 s → 3.2 s |
| Inline SVG duplicated in HTML and RSC payload (211 KB HTML) | Artwork pre-rendered to cached SVG files | Services HTML 211 KB → 82 KB |
| CSS contour texture counted as LCP | Moved to a pseudo-element; SVG 89 KB → 27 KB | LCP moved to real content |

**Not met:** mobile LCP ≤ 2.5 s on five of six pages (2.8–3.2 s under simulated slow 4G). Real-world results depend on the CDN; re-measure after deployment.

## Not tested
Live WebGL rendering on real GPUs (automated environments use software GL, so the engine intentionally falls back to the poster; the engine was verified rendering in SwiftShader before the fallback was added); Firefox and WebKit; real database and email; screen readers.
