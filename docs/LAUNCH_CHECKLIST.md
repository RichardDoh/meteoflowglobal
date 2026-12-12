# Production launch checklist (v2.0)

## Verification (do first)
- [ ] Open each URL in `MEDIA_SOURCE_REGISTRY.md` and confirm the facts marked ◐ in `FACTUAL_VERIFICATION.md`, especially the GMet publication date, the judge's title and the competing countries.
- [ ] Confirm the MeteoFlow ↔ award link with the award certificates or the competition submission. Keep copies on file.
- [ ] Confirm all three named team members agree to be named in the article.
- [ ] Request permission (and credit lines) for ceremony photographs from GMet / NGDA, or supply team-owned photos.
- [ ] Optional: request logo-usage permission from the institutions; until then the coverage section stays text-only.

## Event media permissions (added Dec 2026)
- [ ] **Tina News GH:** written permission to use the 16-second excerpt of their TikTok video. Ask for the original **unwatermarked** file; replace `public/media/gmet-agm-minister-visit.mp4` with it and keep the credit. The watermark must not be removed from their footage.
- [ ] Confirm the source of `group_pic_denmark.jpg` (likely NGDA / Digital Tech Summit) and permission to publish.
- [ ] Confirm consent of identifiable people in WhatsApp photos (photographers and visitors).
- [ ] Courtesy notice to the Embassy of Denmark and the Ministry that their visits are featured.

## Content and legal
- [ ] Fill `config/company.ts` (email, phone, address, social profiles, legal entity) once confirmed.
- [ ] Confirm domain ownership; set `NEXT_PUBLIC_SITE_URL`.
- [ ] Legal review of Privacy, Terms and Accessibility; remove the draft banners.
- [ ] Data-protection assessment (e.g. Ghana Act 843 registration if applicable; wherever the entity is registered).
- [ ] Decide on leadership profiles (consent and verified roles) for About Us.

## Infrastructure
- [ ] PostgreSQL: `npm run db:migrate` (schema now includes `enquiry_type`; `demo_requests` removed); least-privilege roles.
- [ ] Email provider (verified domain) and env vars.
- [ ] `ALLOW_INDEXING=true` on production only; never set `SHOW_DRAFT_CONTENT` in production.
- [ ] Deploy; check `/api/health`; enable backups and uptime monitoring.

## After deployment
- [ ] Submit each of the three enquiry types; confirm the database row and the email.
- [ ] Lighthouse on the live URL; E2E in Firefox and WebKit; screen-reader pass.
- [ ] Check social previews (homepage and article OG images); submit the sitemap to search consoles.
