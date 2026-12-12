# Phase 1 — Source audit of the supplied archives (internal)

> **v2.0 note:** this internal record describes the prototype as audited for v1. Under the v2 prototype-exclusion requirement, none of the prototype material described here (screenshots, demos, capability labels) is published on the website. The source code is used only as evidence linking MeteoFlow to the NGDA 2026 challenge (see `AWARDS_REGISTRY.md`).

Archives reviewed (extracted to a separate working folder; neither was modified):

1. `MeteoFlow_source_v2.3 (3).zip` → `meteoflow/` — React 19 + Vite + Tailwind 4 source, tests, tools, docs.
2. `MeteoFlow_Vercel_v2.3.zip` → `meteoflow-site/` — the flat, prebuilt static deployment (25 files).

## Authentic brand assets reused

| Asset | Source | Notes |
|---|---|---|
| `meteoflow-logo.png` | `src/assets/` | 560 × 95, RGBA, black wordmark (light theme) |
| `meteoflow-logo-dark.png` | `src/assets/` | 560 × 95, RGBA, white wordmark (dark theme) |
| `meteoflow-mark.png` | `src/assets/` | 161 × 95, RGBA, blue mark |
| `favicon.png`, `apple-touch-icon.png`, `icon-192/512.png` | `public/` | made from the mark by the original team |
| Poppins 500/600/700, DM Sans variable (`.woff2`) + OFL licences | `public/` | self-hosted, ~68 KB |

Files were copied byte-for-byte (SHA-256 recorded in `ASSET_LICENCES.md`).

## Design tokens

`src/index.css` defines light and dark token sets selected by `data-theme` on `<html>`. All brand, surface, semantic, radius, shadow, hairline and vibrancy tokens were copied verbatim into `app/globals.css`. `src/lib/theme.ts` (light / dark / system, persisted, live OS tracking, no flash) was adapted. The application's global `overflow: hidden` was deliberately **not** inherited.

Accessibility additions (no brand change): `--text-muted` and `--accent-text`. The original `--accent` (#0071e3) measures 4.31:1 on `--panel-2` (#f5f5f7), below WCAG AA for text, so accent-coloured text uses `--accent-text` (#0062c4, 5.3:1); buttons and fills keep the original `--accent`.

## Capabilities found, and how the website classifies them

| Capability | Evidence | Website label |
|---|---|---|
| Time-driven observation capture with validation | `views/CaptureView.tsx`, `lib/readingValidation.ts`, tests | Working prototype |
| Offline queue, JSON batch upload, Pending/Sending/Submitted/Failed | `lib/syncEngine.ts`, `CHANGES-2026-11.md` (3.5 KB/5 req → 1.3 KB/1 req) | Working prototype |
| HMAC-SHA256 signed records, hub refuses altered/unsigned | `lib/integrity.ts`, `lib/hub/` | Working prototype |
| Hub ingestion (tablet, ODK, TAHMO, Veriground, ADCON, SMS, scans) | `lib/hub/connectors.ts` (payload shapes "assumed", demo stations) | Prototype logic; live feeds require integration |
| Production hub server | `hub-server/README.md` — "in the prototype the hub runs inside the app" | Proposed architecture |
| Bluetooth station sync / gateway election | `lib/syncEngine.ts` honesty note; architecture PDF | Proposed (simulated in prototype) |
| QC console with explained checks; CLIDATA export | `views/QcConsoleView.tsx`, `lib/clidata.ts` | Working prototype |
| Paper form scanning with reconciliation | `lib/scan.ts`, `views/ScanView.tsx`; extractor is a stand-in | Prototype; AI vision requires integration |
| Model guidance, blending, forecast table, warning drafts | "Model guidance values … are simulated" | Simulated |
| Multilingual templates (en, tw, ee, gaa, dag, ha) | `lib/languages.ts` — "NOT been reviewed by native speakers" | Planned (only English demonstrated) |
| Robocalls / SMS / WhatsApp / social sending | `lib/robocall.ts` — "NOTHING IS DIALLED" | Simulated |
| Voice preview audio | `VoiceCallPreview.tsx` — recording → relay TTS → device voice → captions | Pattern adapted; no recordings exist |
| Sign-language bulletins | CHANGES 2a | Working prototype |
| AI relay (Claude) | `hub-server/llm-relay.mjs` — key held server-side | Requires integration |
| Ghana region maps (OCHA COD-AB 2021, CC BY 3.0 IGO) | `tools/map/` | Working prototype |

No physical Bluetooth implementation, no recorded native-speaker audio, no deployed production backend, and no evidence of partnerships, awards, team members, customers or deployments were found.

## Screenshots

Captured from the supplied **prebuilt** v2.3 site served locally, signing in with the built-in demo accounts listed in its README (forecaster, QC, climatological observer), in light and dark themes at 1280 × 800 @2×. Used: capture, scan, guidance, forecast, warnings. Not used: the "Map View" (its layer controls closely resemble a third-party product's UI), empty QC/Release screens, and `src/imports/image*.png` (screenshots of a third-party website). The paper form visible in the scan screenshot is the sample GMet form bundled with the prototype; it contains no personal data. Warning choices in the screenshot were set by us for demonstration and are labelled as demo data on the site.

## Items requiring verification
See `CONTENT_VERIFICATION.md`.
