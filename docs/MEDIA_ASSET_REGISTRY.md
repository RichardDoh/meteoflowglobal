# Media asset registry

| Asset | Path | Origin | Owner | Attribution / licence | Permission status |
|---|---|---|---|---|---|
| MeteoFlow logo (light wordmark) | `public/brand/meteoflow-logo.png` | MeteoFlow v2.3 `src/assets/` (unaltered, SHA-256 712d6d02…1ae) | MeteoFlow | — | Owned |
| MeteoFlow logo (dark wordmark) | `public/brand/meteoflow-logo-dark.png` | MeteoFlow v2.3 (SHA-256 046a65f3…bd4) | MeteoFlow | — | Owned |
| MeteoFlow mark | `public/brand/meteoflow-mark.png` | MeteoFlow v2.3 (SHA-256 93bc2c3d…8f8) | MeteoFlow | — | Owned |
| Favicons / app icons | `app/icon.png`, `app/apple-icon.png`, `public/icons/` | MeteoFlow v2.3 | MeteoFlow | — | Owned |
| Site sharing image | `public/og/meteoflow-og.png` | Composed for this site (logo + typography + neutral globe) | MeteoFlow | — | Owned |
| News cover "Dual recognition at Digital Tech Summit 2026" | `public/news/dts-2026-recognition.png` | Composed for this site (typographic; **not** a photo, certificate or trophy) | MeteoFlow | Caption "Graphic: MeteoFlow" | Owned |
| Poppins, DM Sans fonts | `public/fonts/` | Self-hosted | Respective authors | SIL OFL 1.1 (licence files included) | Licensed |
| Globe, contour, award-card graphics | Components (SVG/CSS) | Original | MeteoFlow | — | Owned |
| Icons | `lucide-react` | Lucide | Lucide contributors | ISC | Licensed |


## Atmospheric Intelligence visual assets (all original)
| Asset | Path | How it was made | Data / code sources | Licence / attribution |
|---|---|---|---|---|
| Earth surface texture (2k, 1k) | `public/visuals/earth-surface-*.webp` | Rendered by `npm run visuals` from coastline geometry with a custom palette | Natural Earth 1:50m land via `world-atlas` (ISC); projection via `d3-geo` (ISC) | Natural Earth is **public domain**; attribution "Natural Earth" shown on the hero caption |
| Land mask | `public/visuals/earth-landmask.png` | Same | Same | Same |
| Hero posters (desktop/mobile), About Earthrise, Partnerships network, Copenhagen globe | `public/visuals/*.webp` | Frames rendered from MeteoFlow's own Three.js engine | Three.js (MIT); simplex noise GLSL by Ashima Arts / Stefan Gustavson (MIT) | Owned by MeteoFlow; clouds and wind are procedural and illustrative |
| Topographic contours (light/dark) | `public/visuals/contours-*.svg` | Generative (noise + marching squares) | `lib/visuals/generative.ts` | Owned |
| Streamline fields | `public/visuals/streamlines*.svg` | Generative idealised flow | Same | Owned |
| Service artworks (3) | `public/visuals/service-*.svg` | Hand-built SVG + generative terrain | Same | Owned |

No third-party photographs, satellite images, logos or stock imagery are used. NASA, NOAA, ESA and Copernicus imagery was not added: the build environment could not reach those libraries, and each item's terms would need to be checked individually.

## Event photographs and video (supplied by MeteoFlow, Dec 2026)
| Asset | Path | Origin | Owner / credit | Permission status |
|---|---|---|---|---|
| NGDA showcase, certificate, Team Ghana stage | `public/media/ngda-*.jpg` | Team iPhone photos (IMG_8093, 8087, 8090) | MeteoFlow team | Supplied by MeteoFlow for publication |
| National Winner stage | `public/media/ngda-national-winner-stage.jpg` | WhatsApp image (photographer unknown) | Credit as "MeteoFlow" | **Confirm photographer consent** |
| Digital Tech Summit entrance | `public/media/dts-entrance-meteoflow-team.jpg` | Team iPhone photo (IMG_7919) | MeteoFlow team | Supplied |
| Digital Tech Summit participants group | `public/media/dts-participants-group.jpg` | `group_pic_denmark.jpg` (likely an organiser's photo) | Unknown | **Confirm source and permission (possibly NGDA / Digital Tech Summit)** |
| Summit visitor engagement | `public/media/dts-visitor-engagement.jpg` | WhatsApp image | Unknown photographer | Confirm consent of the visitor shown |
| AGM stage photo | `public/media/gmet-agm-stage.jpg` | WhatsApp image | MeteoFlow | Supplied |
| AGM videos (Ambassador, group) + posters | `public/media/gmet-agm-*.mp4/jpg` | WhatsApp videos, audio removed | MeteoFlow | Supplied; consider informing the Embassy as a courtesy |
| AGM feature triptych | `public/media/gmet-agm-feature.jpg` | Composed from the two video stills + AGM photo | MeteoFlow | Supplied |
| **Minister visit excerpt** + poster | `public/media/gmet-agm-minister-visit.mp4/-poster.jpg` | **Tina News GH** TikTok video 7712186947006958869 (25 Nov 2026), 1:57.5–2:13.3, audio removed, watermark kept | **© Tina News GH** — credited and linked | **Written permission from Tina News GH required before public launch** |

People in photos are not identified by name except: team members publicly named in media coverage, the Ambassador of Denmark (role supplied by MeteoFlow, name not stated) and Hon. Samuel Nartey George (named in the Tina News GH caption).

## Requested but not available
| Asset | Likely owner | Status | Next step |
|---|---|---|---|
| Award ceremony photographs (Copenhagen) | GMet / NGDA / event organisers / team | **Not used: no authorised copy** | Ask GMet or NGDA for permission and credit lines, or use team-owned photos. Add to `public/news/` and set `image` in `content/news/index.ts` |
| Award certificates | Team | Not supplied | Supply scans; publish only with consent |
| GMet, DMI, Embassy of Denmark, NGDA, Digital Tech Summit logos | Respective institutions | **Not used**, rights unconfirmed | Request written permission; the institutional coverage section is text-only until then |
| Photos embedded in GMet / media articles | Publishers | Not reproduced | Link to the originals only |

## Removed in v2
All application screenshots, the audio manifest, the v1 previews and the v2 globe SVG, under the prototype exclusion and the visual redesign.
