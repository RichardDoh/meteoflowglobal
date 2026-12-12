# Deployment

The site deploys independently of the MeteoFlow operational application. **It has not been deployed**: no hosting, domain, database or email credentials were provided.

## 1. Vercel (recommended)

1. Push this folder to its own Git repository.
2. Vercel → Add New → Project → import the repository. Framework: **Next.js** (auto-detected). Install command `npm install`, build `npm run build`. Node 20.9+ (22 recommended).
3. Set environment variables (Project → Settings → Environment Variables), see `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` = the approved production URL (https).
   - `ALLOW_INDEXING=true` **only** for Production on the approved domain.
   - `DATABASE_URL` (and/or the email variables below). Without either, forms honestly report that the service is unavailable.
   - `EMAIL_API_KEY`, `EMAIL_FROM_ADDRESS`, `CONTACT_RECIPIENT_EMAIL`.
   - Do **not** set `LEAD_STORE=file` or `SHOW_DRAFT_CONTENT` on Vercel production.
4. Deploy, then check `https://<domain>/api/health` reports `leadStore: "postgres"` and `email: "configured"`.

## 2. Database (PostgreSQL / Supabase)

1. Create a project (choose a region close to your users and compatible with your data-protection assessment).
2. Copy the pooled connection string into `DATABASE_URL`.
3. Run migrations from a trusted machine:
   ```bash
   DATABASE_URL="postgres://..." npm run db:migrate
   ```
4. Recommended: create an insert-only role for the website (`database/migrations/002_least_privilege_role.sql.example`) and a separate read-only role for exports.
5. Tables have Row Level Security enabled with no public policies, so Supabase's anon/public API cannot read submissions.

## 3. Email (Resend or compatible)

1. Verify the sending domain (SPF/DKIM) with the provider.
2. Set `EMAIL_API_KEY`, `EMAIL_FROM_ADDRESS` (on the verified domain) and `CONTACT_RECIPIENT_EMAIL`.
3. Another provider with the same JSON API shape can be used via `EMAIL_API_URL`; otherwise adapt `lib/email/notify.ts`.

## 4. Domain

1. Confirm ownership of the domain before use (none is assumed in this project).
2. Vercel → Settings → Domains → add the domain; follow the DNS instructions.
3. Update `NEXT_PUBLIC_SITE_URL` and redeploy. HTTPS URLs enable HSTS and `upgrade-insecure-requests` automatically.

## 5. Analytics (optional)

Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (and `NEXT_PUBLIC_PLAUSIBLE_HOST` if self-hosted). The CSP is extended automatically. This provider is cookieless; if you choose a cookie-based provider you must add a consent mechanism first.

## 6. Other hosts

Any Node.js 20.9+ host: `npm ci && npm run build && npm run start` (port via `-p` or `PORT`). Put it behind HTTPS. A Docker image can be produced with Next.js `output: "standalone"` if required.

## Visual assets
The generated files in `public/visuals/` are committed, so deployment does not need to run the generator. Run `npm run visuals` (it uses Playwright's Chromium) only after changing the engine or the artwork, then commit the results. `/visuals/*` is served with a 30-day cache header.

## Backups and monitoring

- Enable automated daily database backups with point-in-time recovery; test a restore before launch.
- Monitor `/api/health` with an uptime service; alert on non-200.
- Review server logs for `[forms]` errors (persistence or email failures are logged without personal data beyond the error message).
- Consider an error-monitoring service (e.g. Sentry) once a data-processing agreement is in place.
- Run `npm audit` and update dependencies monthly.
