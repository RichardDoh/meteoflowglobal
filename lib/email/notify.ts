import type { LeadRecord } from "@/lib/database/store";

const LABELS: Record<LeadRecord["kind"], string> = {
  contact: "General enquiry",
  partnership: "Partnership / investment enquiry",
};

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

export function emailConfigured(): boolean {
  return Boolean(process.env.EMAIL_API_KEY && process.env.CONTACT_RECIPIENT_EMAIL && process.env.EMAIL_FROM_ADDRESS);
}

/** Builds the staff notification. Every value is escaped; nothing from the form becomes markup. */
export function buildNotification(record: LeadRecord, id: string | null) {
  const { website: _w, startedAt: _s, consent: _c, ...fields } = record.data as Record<string, unknown>;
  void _w; void _s; void _c;
  const rows = Object.entries(fields)
    .filter(([, v]) => v !== "" && v !== undefined)
    .map(([k, v]) => `<tr><th align="left" style="padding:4px 12px 4px 0;vertical-align:top">${escapeHtml(k)}</th><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(String(v))}</td></tr>`)
    .join("");
  const name = String(fields.name ?? "");
  const label = record.kind === "partnership" ? `${String(fields.enquiryType ?? "Partnership")} enquiry` : LABELS[record.kind];
  const subject = `[MeteoFlow website] ${label} from ${name}`.replace(/[\r\n]+/g, " ").slice(0, 200);
  const html = `<h2 style="font-family:sans-serif">${escapeHtml(label)}</h2>${id ? `<p style="font-family:sans-serif">Reference: ${escapeHtml(id)}</p>` : ""}<table style="font-family:sans-serif;font-size:14px">${rows}</table>`;
  return { subject, html, replyTo: String(fields.email ?? "") };
}

/** Sends a staff notification through Resend's HTTP API. Server-side only. */
export async function sendNotification(record: LeadRecord, id: string | null): Promise<void> {
  const { subject, html, replyTo } = buildNotification(record, id);
  const res = await fetch(process.env.EMAIL_API_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.EMAIL_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM_ADDRESS,
      to: (process.env.CONTACT_RECIPIENT_EMAIL as string).split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: replyTo || undefined,
      subject,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}
