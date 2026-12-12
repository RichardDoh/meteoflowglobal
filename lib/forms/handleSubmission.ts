import { NextResponse } from "next/server";
import { fieldErrors, schemas, type FormKind } from "@/lib/validation/schemas";
import { getLeadStore, type LeadRecord, type LeadStore } from "@/lib/database/store";
import { emailConfigured, sendNotification } from "@/lib/email/notify";
import { formRateLimiter } from "@/lib/security/rateLimit";
import { MIN_FILL_MS, clientKey, isSameOrigin } from "@/lib/security/request";

export interface SubmissionDeps {
  store: LeadStore | null;
  emailEnabled: boolean;
  send: typeof sendNotification;
  now: () => number;
}

const defaultDeps = (): SubmissionDeps => ({ store: getLeadStore(), emailEnabled: emailConfigured(), send: sendNotification, now: Date.now });

function json(body: Record<string, unknown>, status: number, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

/**
 * One pipeline for every enquiry form:
 * origin check → content type → rate limit → size → validation → spam checks
 * → persist and/or notify → truthful response.
 * Success is only reported when the submission was stored or delivered.
 */
export async function handleSubmission(kind: FormKind, request: Request, deps: SubmissionDeps = defaultDeps()) {
  if (!isSameOrigin(request.headers, request.url)) return json({ ok: false, error: "This request was not accepted." }, 403);
  if (!(request.headers.get("content-type") || "").includes("application/json")) return json({ ok: false, error: "Unsupported request format." }, 415);

  const rl = formRateLimiter.check(`${kind}:${clientKey(request.headers)}`, deps.now());
  if (!rl.ok) return json({ ok: false, error: "Too many submissions from this connection. Please try again later." }, 429, { "Retry-After": String(rl.retryAfterSec) });

  const raw = await request.text();
  if (raw.length > 40_000) return json({ ok: false, error: "Your submission is too large." }, 413);
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return json({ ok: false, error: "Your submission could not be read." }, 400); }

  const parsed = schemas[kind].safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    // A filled honeypot is a bot: respond without detail and without storing.
    if (errors.website) return json({ ok: false, error: "Your submission could not be accepted." }, 400);
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors: errors }, 422);
  }
  if (deps.now() - parsed.data.startedAt < MIN_FILL_MS) return json({ ok: false, error: "That was very fast. Please review your details and submit again." }, 400);

  if (!deps.store && !deps.emailEnabled) {
    console.error(`[forms] ${kind} submission rejected: no lead store or email provider configured.`);
    return json({ ok: false, error: "Our enquiry service is not available at the moment, so your message was not sent. Please try again later." }, 503);
  }

  const record = { kind, data: parsed.data } as LeadRecord;
  let id: string | null = null;
  let stored = false;
  let emailed = false;

  if (deps.store) {
    try { id = (await deps.store.save(record, new Date(deps.now()))).id; stored = true; }
    catch (e) { console.error(`[forms] ${kind} persistence failed:`, e instanceof Error ? e.message : e); }
  }
  if (deps.emailEnabled) {
    try { await deps.send(record, id); emailed = true; }
    catch (e) { console.error(`[forms] ${kind} notification failed:`, e instanceof Error ? e.message : e); }
  }

  if (!stored && !emailed) return json({ ok: false, error: "We could not record your submission because of a technical problem. Nothing was sent. Please try again later." }, 502);
  return json({ ok: true, reference: id ? id.slice(0, 8).toUpperCase() : null, stored, emailed }, 201);
}
