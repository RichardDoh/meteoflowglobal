# Security

## Controls implemented

| Area | Control | Where |
|---|---|---|
| Input validation | Zod schemas on client and **authoritatively on server**; length caps; enum allow-lists; 40 KB body cap | `lib/validation/schemas.ts`, `lib/forms/handleSubmission.ts` |
| Injection | Parameterised SQL (tagged templates in `postgres`); no string-built queries; CSV export neutralises spreadsheet formulas | `lib/database/store.ts`, `scripts/export-leads.mjs` |
| XSS | React escaping; no user content rendered as HTML; email notifications HTML-escape every value; JSON-LD serialised with `<` escaped | `lib/email/notify.ts`, `components/ui/JsonLd.tsx` |
| Email header injection | Subject stripped of CR/LF and capped | `lib/email/notify.ts` |
| CSRF | JSON-only endpoints (`415` otherwise) + Origin / `Sec-Fetch-Site` check (`403` cross-origin); no cookies or sessions exist | `lib/security/request.ts` |
| Spam | Hidden honeypot, minimum fill time (2.5 s), rate limiting | `EnquiryForm.tsx`, `handleSubmission.ts` |
| Rate limiting | Fixed window per hashed client IP and form (default 5 / 10 min) | `lib/security/rateLimit.ts` |
| Headers | CSP, `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, HSTS on HTTPS; `X-Powered-By` removed; `Cache-Control: no-store` on APIs | `next.config.ts` |
| Secrets | Server-only env vars; only `NEXT_PUBLIC_*` reach the browser; `.env*` gitignored; no credentials copied from the source app | `.env.example`, `.gitignore` |
| Data exposure | No GET endpoint returns submissions; no admin UI; RLS on tables; `/api/health` reveals only "configured / not-configured"; draft news returns 404 in production | `app/api/*`, migration |
| Truthful failure | Missing configuration → `503`; storage + email failure → `502`; success only when stored or delivered | `handleSubmission.ts` |
| Privacy | IP addresses hashed and never stored; analytics optional and cookieless | — |
| Dependencies | `npm audit`: 0 vulnerabilities (production and dev) at time of delivery | `TEST_REPORT.md` |

## Content Security Policy

```
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'self' blob:;
object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
(+ upgrade-insecure-requests on HTTPS; + analytics host when enabled)
```

`'unsafe-inline'` for scripts is required by Next.js's inline bootstrap scripts and the pre-paint theme script when pages are statically rendered. The stricter alternative is a nonce-based CSP via `proxy.ts` (middleware), which forces dynamic rendering of every page; we chose static rendering for performance on slow networks. `'unsafe-eval'` is **not** allowed in production; Zod runs in `jitless` mode for this reason.

## Known limitations and recommendations

- **Rate limiting is per server instance.** On serverless hosting, enable the platform firewall / bot protection, or replace the limiter with a shared store (e.g. Redis/Upstash) using the same interface.
- Consider adding a privacy-respecting CAPTCHA (e.g. Cloudflare Turnstile) if spam appears; it would need a CSP update.
- Use a least-privilege, insert-only database role for the website and a separate read-only role for exports.
- Rotate `EMAIL_API_KEY` and database credentials periodically; store them only in the hosting provider's secret store.
- Have the privacy policy and data-retention practice reviewed under Ghana's Data Protection Act, 2012 (Act 843), and register with the Data Protection Commission if required.
- Commission an independent penetration test before handling significant volumes of personal data.

## Reporting a vulnerability
Until a security contact is confirmed, use the contact form with the category "Other". Add a `/.well-known/security.txt` once a dedicated address exists.
