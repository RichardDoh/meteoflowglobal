# Visual transformation report — Atmospheric Intelligence edition

## 1. Audit of the previous version (v2.0)
Before-screenshots: `docs/screenshots/before/`. Weaknesses found:
- **No meteorological signature.** The hero was a faint wireframe sphere on white. Nothing said "weather" without the text.
- **Template patterns.** Repeated three-column rounded cards, icon tiles and card grids on every page; identical hero layouts throughout.
- **Weak awards presentation.** Trophy icons inside dark cards.
- **One visual register.** Every page used the same light hero with contour lines.

## 2. Creative direction: Atmospheric Intelligence
| Dimension | Expression on the site |
|---|---|
| Atmospheric science | Live 3D Earth with clouds, atmospheric scattering rim, wind streamlines; Earthrise horizon; streamline fields |
| Digital intelligence | Graticule, topographic contours, digital terrain ridgelines, data-label typography (coordinates, dates, sources) |
| Global connectivity | Atlantic-centred globe showing several continents; Partnerships "blue hour" globe with great-circle arcs |
| Human impact | Communication illustration: information radiating to communities across an agricultural landscape |
| Corporate excellence | Restrained motion, editorial layouts, gold reserved for recognition, generous negative space |

## 3. Design system
- **Colour:** the official brand tokens are unchanged. Supplementary atmospheric palette: Deep Atmosphere `#061622`, Midnight Ocean `#0C2538`, Meteorological Teal `#168C81`, Atmospheric Cyan `#62DCD4`, Cloud White `#F2F7FA`, Recognition Gold `#C9A66B` (text variants `#8A6A2F` light / `#D9BB85` dark, both AA). Justification: brand blues alone could not express ocean, atmosphere and recognition; the extensions stay in the same cool hue family, and gold is used only for awards.
- **Typography:** Poppins and DM Sans unchanged. Added a display scale for heroes (up to 5.6 rem) and a scientific `data-label` style (uppercase, tracked, tabular numerals).
- **Surfaces:** `deep-section` (atmospheric gradient: deep → ocean, with blue/teal light pools) and `section-cloud` (light: soft cloud gradients; dark: ocean night). The two themes are art-directed separately; the cinematic heroes stay dark in both themes by design, like a planetarium.
- **Texture:** generated topographic contours (`contour-texture`, painted on a pseudo-element so it never becomes the LCP).
- **Layout patterns:** asymmetric editorial splits, full-bleed visual bands, rule-separated editorial lists instead of cards, a horizontal timeline, alternating image/text service narratives.
- **Motion:** slow Earth rotation (~1°/s), advected wind trails, cloud drift and gentle pointer parallax, all in the home hero with a visible **Pause motion** control. Scroll reveals use CSS scroll-driven animations only (progressive enhancement, disabled under reduced motion). Everything else is static. No scroll hijacking, loaders or cursor effects.
- **Buttons:** a light pill on dark surfaces, the brand-blue pill on light; ghost variants outlined in white/hairline.

## 4. Page-specific atmospheres
| Page | Hero visual | Character |
|---|---|---|
| Home | **Live WebGL Earth** (poster first, engine after idle) | Cinematic, planetary |
| About Us | "Earthrise" horizon over the North Atlantic | Planetary scale, reflective |
| Services | Wind streamline field | Atmospheric flow; three distinct service artworks |
| Partnerships | "Blue hour" globe with great-circle arcs | Global connectivity |
| News & Media | Light editorial hero with contours and gold categories | Newsroom |
| Contact | Light editorial hero with contours | Calm, professional |

## 5. Components
- `components/visuals/EarthCanvas.tsx`: progressive WebGL island (idle boot, IntersectionObserver and visibility pausing, software-GL and Save-Data and reduced-motion bypass, pause control).
- `lib/visuals/earth/engine.ts` + `shaders.ts`: the Three.js engine (views: hero, limb, network, copenhagen).
- `components/visuals/Heroes.tsx`: `AtmosphericHero` (art-directed `<picture>` poster), `ImmersiveHero`, `EditorialHero`.
- `components/visuals/Atmosphere.tsx`: `ServiceVisual` (source artwork), `ServiceArt` (cached file), `StreamlineField`, `StreamlineBackdrop`, `ContourLayer`.
- `lib/visuals/generative.ts`: deterministic noise, contours (marching squares), ridgelines, streamlines.
- `components/sections/Recognition.tsx`: `EditorialAwardShowcase`, `InstitutionalCoverage` (editorial list).
- `scripts/visuals/generate.mjs` (`npm run visuals`): regenerates the Earth texture, land mask, all posters and all SVG artwork.

## 6. Mandatory acceptance tests (qualitative self-assessment)
| Test | Result |
|---|---|
| 1. Brand recognition without logo/text | **Pass.** A rotating Earth with clouds, wind streamlines and graticule reads unambiguously as weather, atmosphere, technology and global scale. |
| 2. International credibility | **Pass.** Editorial layouts, restrained palette and an awards showcase with precise event data. |
| 3. Differentiation | **Pass.** The live atmospheric Earth, wind fields, terrain model and observation-mast artwork cannot be reused for a generic consultancy. |
| 4. Visual memorability | **Pass.** Signature: the Atlantic-facing Earth with cyan wind trails, plus the gold Copenhagen marker. |
| 5. Prototype exclusion | **Pass.** No screenshots, dashboards, demos, product previews or architecture diagrams. Artwork is abstract and illustrative. E2E tests assert the absence of prototype routes and language. |
| 6. Content simplicity | **Pass.** Copy was shortened (hero line, section leads); no sections were added. Homepage copy is below its previous length. |
| 7. Mobile excellence | **Pass, with the LCP caveat below.** Dedicated mobile poster composition, 30 fps cap, fewer particles, smaller textures, no overflow. |
| 8. Factual integrity | **Pass.** Awards attributed to the KNUST team; institutions shown with documented roles; visuals labelled "Illustrative atmospheric visualization · not live weather data". The Copenhagen marker shows the verified event location, not a market. |

## 7. Limitations
- **No photography.** No authorised award-ceremony, event, team or community photographs were available, and the environment could not reach NASA, NOAA or ESA image libraries. Every visual is therefore original generated artwork or a render of the Earth engine. The editorial layouts accommodate photos when supplied.
- **Stylised Earth.** The Earth is stylised, not photorealistic. Coastlines are accurate (Natural Earth 1:50m), but there is no satellite imagery, relief or night lights.
- **Clouds and wind are procedural** and illustrative. This is stated on the page.
- **Software WebGL is skipped.** On devices without hardware-accelerated WebGL (and in Lighthouse and automated tests) the engine deliberately does not start; visitors see the identical poster frame.
- **Mobile LCP is 2.5–3.2 s** under simulated slow 4G (target 2.5 s). The LCP element is the hero image or heading.
- **Browsers:** visual QA and tests ran in Chromium only.
