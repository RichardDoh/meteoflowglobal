# Brand guidelines (website)

Source of truth: the MeteoFlow v2.3 application (`src/index.css`, `src/views/Brand.tsx`, `src/assets/`).

## Logo

- Files: `public/brand/meteoflow-logo.png` (black wordmark, light theme), `meteoflow-logo-dark.png` (white wordmark, dark theme and deep sections), `meteoflow-mark.png` (mark only).
- Natural sizes 560 × 95 and 161 × 95. Always scale proportionally; `<Logo height={n} />` computes width from the artwork.
- Never stretch, recolour, redraw, add effects or place it in a box. The transparent background is preserved.
- The theme chooses the file through CSS; deep (navy) sections always use the white wordmark.
- Compact placements (favicon, app icons, diagrams) use the mark.

## Colour

Tokens are copied verbatim from the application. Key brand values:

| Token | Light | Dark |
|---|---|---|
| `--brand-1` | #6ba4f8 | #7db2ff |
| `--brand-2` | #2b44e8 | #5568ff |
| `--accent` (fills, buttons) | #0071e3 | #66a0ff |
| `--accent-ink` (text on accent) | #ffffff | #0b1220 |
| `--bg` / `--panel` / `--panel-2` | #fbfbfd / #ffffff / #f5f5f7 | #0b1220 / #111a2c / #162238 |
| `--text` / `--ink-strong` | #1d1d1f / #0b1220 | #e6edf6 / #f1f5f9 |

Brand gradient: `linear-gradient(135deg, var(--brand-1), var(--brand-2))` — used sparingly (icons, signature cards, emphasis words).

Website-only accessible text tokens (not brand colours): `--text-muted` (#55627a light / #a3b3c6 dark) and `--accent-text` (#0062c4 light / #66a0ff dark). Use `text-link` / `text-muted` utilities for text; `bg-accent` for fills. Contrast is enforced by `tests/unit/contrast.test.ts`.

Signature sections use a deep navy surface (`.deep-section`) in both themes.

## Typography

- **Poppins** 500/600/700 — headings, navigation, card titles, statements.
- **DM Sans** 400–700 — body, buttons, forms, labels, tables.
- Self-hosted from `public/fonts/`; no font CDN. Fallbacks include system UI fonts and Noto Sans so Ghanaian characters (ɛ ɔ ŋ ʋ) render when DM Sans lacks a glyph.
- Fluid scale: `.t-display`, `.t-h1`, `.t-h2`, `.t-h3`, `.t-lead`; `.eyebrow` for overlines.

## Messaging framework (v2)

| Element | Text |
|---|---|
| Recognition statement | Internationally Award-Winning Weather & Climate Innovation |
| Primary headline | Empowering Weather. Connecting the World. |
| Philosophy | Digitalize. Communicate. Innovate. |
| Supporting statement | Global Vision. Collaborative Innovation. Lasting Impact. |
| Description | MeteoFlow is an internationally recognized weather and climate technology initiative… (see `config/company.ts`) |

## Voice and tone

Global, confident, collaborative and precise. Lead with shared global challenges and verified recognition, not with country of origin. MeteoFlow complements weather services; never position it as a forecaster, warning authority or competitor. Name awards exactly, and attribute them to the team behind the innovation. Do not use superlatives, unverifiable numbers, partner names without an agreement, or origin-led taglines such as "Founded in Ghana".

## Imagery

Use authentic, authorised award and event photography first. Then use abstract atmospheric visuals: the neutral globe (graticules and weather flow only, with **no countries or highlighted regions**), isobar contours and the brand gradient. Never fabricate trophy, certificate or ceremony images. Never show prototype screenshots. Record every image in `MEDIA_ASSET_REGISTRY.md`.

## Atmospheric Intelligence design system (v3)
See `VISUAL_TRANSFORMATION_REPORT.md` §3 for the full system. In short:
- Supplementary palette: `--atmo-deep`, `--atmo-ocean`, `--atmo-teal`, `--atmo-cyan`, `--atmo-cloud`, `--gold`. It extends the brand blues and never replaces them. Gold is for recognition only.
- Surfaces: `.deep-section` (atmospheric) and `.section-cloud` (cloud/ocean by theme). Use `.contour-texture` sparingly.
- Typography: `.data-label` for coordinates, dates and sources.
- Motion: only the home Earth moves continuously, and it has a pause control. All other visuals are static. Respect reduced motion.
- Imagery: authorised photography first; otherwise MeteoFlow's own Earth renders and generative artwork, labelled as illustrative. Never show product screenshots.
