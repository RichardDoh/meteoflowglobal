"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";
import { track, type AnalyticsEvent } from "@/lib/analytics/track";
import { fieldErrors, schemas, type FormKind } from "@/lib/validation/schemas";

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "email" | "select" | "textarea";
  required?: boolean;
  options?: readonly string[];
  autoComplete?: string;
  hint?: string;
  half?: boolean;
}

const ENDPOINTS: Record<FormKind, string> = { contact: "/api/contact", partnership: "/api/partnership" };

type Status = { state: "idle" } | { state: "submitting" } | { state: "success"; reference: string | null } | { state: "error"; message: string };

/** Query-string prefill: ?topic=… or ?interest=… maps to a select option. */
export interface Prefill { param: string; field: string; map: Record<string, string> }

export function EnquiryForm({
  kind,
  fields,
  submitLabel,
  prefill,
  fixed,
  event,
}: {
  kind: FormKind;
  fields: FieldDef[];
  submitLabel: string;
  prefill?: Prefill[];
  /** Values submitted with every request, e.g. { enquiryType: "Investment" }. */
  fixed?: Record<string, string>;
  event: AnalyticsEvent;
}) {
  const formId = useId();
  const startedAt = useRef<number>(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [defaults, setDefaults] = useState<Record<string, string>>({});

  useEffect(() => {
    startedAt.current = Date.now();
    if (!prefill?.length) return;
    const params = new URLSearchParams(window.location.search);
    const next: Record<string, string> = {};
    for (const p of prefill) {
      const v = params.get(p.param);
      if (v && p.map[v]) next[p.field] = p.map[v];
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL after hydration
    if (Object.keys(next).length) setDefaults(next);
  }, [prefill]);

  useEffect(() => {
    if (status.state === "success") successRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "submitting") return; // prevent duplicate submissions
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = { ...fixed, startedAt: startedAt.current, website: String(fd.get("website") ?? "") };
    for (const f of fields) payload[f.name] = String(fd.get(f.name) ?? "");
    payload.consent = fd.get("consent") === "on";

    const result = schemas[kind].safeParse(payload);
    if (!result.success) {
      const errs = fieldErrors(result.error);
      setErrors(errs);
      setStatus({ state: "idle" });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    setStatus({ state: "submitting" });
    try {
      const res = await fetch(ENDPOINTS[kind], { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; reference?: string | null; fieldErrors?: Record<string, string> };
      if (res.ok && data.ok) {
        setStatus({ state: "success", reference: data.reference ?? null });
        track(event);
        return;
      }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setStatus({ state: "error", message: data.error || "Something went wrong and your submission was not sent. Please try again." });
      requestAnimationFrame(() => summaryRef.current?.focus());
    } catch {
      setStatus({ state: "error", message: "We could not reach our server, so your submission was not sent. Please check your connection and try again." });
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  }

  if (status.state === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="surface p-8 outline-none md:p-10">
        <CircleCheck aria-hidden="true" size={40} className="text-ok" />
        <h2 className="mt-5 t-h3">Thank you — your submission has been received.</h2>
        <p className="mt-3 text-muted">
          Our team will review it and respond using the details you provided.
          {status.reference ? <> Your reference is <strong className="text-ink">{status.reference}</strong>.</> : null}
        </p>
        <p className="mt-6"><Link href="/" className="font-semibold text-link underline-offset-4 hover:underline">Return to the homepage</Link></p>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;
  const submitting = status.state === "submitting";

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${formId}-req`} className="surface p-6 md:p-10">
      <p id={`${formId}-req`} className="mb-6 text-sm text-muted">Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>

      <div ref={summaryRef} tabIndex={-1} className="outline-none" aria-live="assertive">
        {errorCount > 0 || status.state === "error" ? (
          <div role="alert" className="mb-8 rounded-xl border border-[color:var(--danger)] bg-[color:var(--danger)]/5 p-5">
            <p className="flex items-center gap-2 font-semibold text-ink"><CircleAlert aria-hidden="true" size={20} className="text-[color:var(--danger)]" />
              {status.state === "error" ? status.message : `Please correct ${errorCount === 1 ? "1 field" : `${errorCount} fields`} below.`}
            </p>
            {errorCount > 0 ? (
              <ul className="mt-3 list-disc space-y-1 pl-6 text-sm">
                {Object.entries(errors).map(([k, msg]) => (
                  <li key={k}><a href={`#${formId}-${k}`} className="underline underline-offset-2">{msg}</a></li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {fields.map((f) => {
          const id = `${formId}-${f.name}`;
          const err = errors[f.name];
          const describedBy = [f.hint ? `${id}-hint` : null, err ? `${id}-err` : null].filter(Boolean).join(" ") || undefined;
          const common = {
            id,
            name: f.name,
            required: f.required,
            "aria-required": f.required || undefined,
            "aria-invalid": err ? true : undefined,
            "aria-describedby": describedBy,
            autoComplete: f.autoComplete,
            className: "field-input",
          } as const;
          return (
            <div key={`${f.name}-${defaults[f.name] ?? ""}`} className={f.type === "textarea" || !f.half ? "md:col-span-2" : ""}>
              <label htmlFor={id} className="mb-2 block font-semibold text-ink">
                {f.label}
                {f.required ? <span aria-hidden="true" className="text-[color:var(--danger)]"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
              </label>
              {f.hint ? <p id={`${id}-hint`} className="-mt-1 mb-2 text-sm text-muted">{f.hint}</p> : null}
              {f.type === "select" ? (
                <select {...common} defaultValue={defaults[f.name] ?? ""}>
                  <option value="" disabled>Select…</option>
                  {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : f.type === "textarea" ? (
                <textarea {...common} maxLength={5000} rows={5} />
              ) : (
                <input {...common} type={f.type} maxLength={f.type === "email" ? 254 : 160} />
              )}
              {err ? <p id={`${id}-err`} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[color:var(--danger)]"><CircleAlert aria-hidden="true" size={15} />{err}</p> : null}
            </div>
          );
        })}

        {/* Honeypot: hidden from people and assistive technology; bots fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${formId}-website`}>Leave this field empty</label>
          <input id={`${formId}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="md:col-span-2">
          <div className="flex gap-3">
            <input
              id={`${formId}-consent`}
              name="consent"
              type="checkbox"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? `${formId}-consent-err` : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-[color:var(--accent)]"
            />
            <label htmlFor={`${formId}-consent`} className="text-[0.95rem]">
              I agree that MeteoFlow may store and process the information in this form to respond to my enquiry, as described in the{" "}
              <Link href="/privacy" className="font-semibold text-link underline underline-offset-2">privacy policy</Link>.
              <span aria-hidden="true" className="text-[color:var(--danger)]"> *</span>
            </label>
          </div>
          {errors.consent ? <p id={`${formId}-consent-err`} className="mt-2 pl-8 text-sm font-medium text-[color:var(--danger)]">{errors.consent}</p> : null}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={submitting} aria-disabled={submitting} className={buttonClass("primary")}>
          {submitting ? <LoaderCircle aria-hidden="true" size={18} className="animate-spin" /> : <Send aria-hidden="true" size={18} />}
          {submitting ? "Sending…" : submitLabel}
        </button>
        <p className="text-sm text-muted" aria-live="polite">{submitting ? "Sending your submission securely…" : "We never share your details with third parties for marketing."}</p>
      </div>
    </form>
  );
}
