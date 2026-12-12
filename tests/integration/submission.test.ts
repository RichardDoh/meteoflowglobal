import { mkdtemp, readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { handleSubmission, type SubmissionDeps } from "@/lib/forms/handleSubmission";
import { fileStore, type LeadStore } from "@/lib/database/store";

const NOW = 1_800_000_000_000;
let ipCounter = 1;

function req(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "http://localhost:3000", host: "localhost:3000", "x-forwarded-for": `198.51.100.${ipCounter++}`, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const valid = { name: "Kwame Asante", email: "kwame@example.org", organisation: "Example Org", country: "Ghana", category: "Partnerships", subject: "Collaboration", message: "We would like to discuss a pilot.", consent: true, website: "", startedAt: NOW - 60_000 };

function deps(over: Partial<SubmissionDeps> = {}): SubmissionDeps {
  return { store: null, emailEnabled: false, send: vi.fn(async () => undefined), now: () => NOW, ...over };
}

describe("form submission pipeline", () => {
  it("persists a valid submission to the local file store and returns a reference", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "mf-leads-"));
    const file = path.join(dir, "leads.ndjson");
    const res = await handleSubmission("contact", req(valid), deps({ store: fileStore(file) }));
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.stored).toBe(true);
    expect(body.reference).toMatch(/^[A-F0-9-]{8}$/);
    const line = JSON.parse((await readFile(file, "utf8")).trim());
    expect(line).toMatchObject({ table: "contact_submissions", name: "Kwame Asante", status: "new" });
    expect(line.website).toBeUndefined();
    expect(line.consentAt).toBeTruthy();
  });

  it("reports failure honestly when nothing is configured", async () => {
    const res = await handleSubmission("contact", req(valid), deps());
    expect(res.status).toBe(503);
    expect((await res.json()).ok).toBe(false);
  });

  it("reports failure when storage fails and email is not configured", async () => {
    const broken: LeadStore = { name: "postgres", save: async () => { throw new Error("db down"); } };
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await handleSubmission("contact", req(valid), deps({ store: broken }));
    expect(res.status).toBe(502);
  });

  it("succeeds through email alone when storage fails but email is delivered", async () => {
    const broken: LeadStore = { name: "postgres", save: async () => { throw new Error("db down"); } };
    const send = vi.fn(async () => undefined);
    const res = await handleSubmission("contact", req(valid), deps({ store: broken, emailEnabled: true, send }));
    expect(res.status).toBe(201);
    expect(send).toHaveBeenCalledOnce();
    expect(await res.json()).toMatchObject({ stored: false, emailed: true });
  });

  it("rejects cross-origin requests", async () => {
    const res = await handleSubmission("contact", req(valid, { origin: "https://evil.example" }), deps({ store: fileStore(path.join(os.tmpdir(), "x.ndjson")) }));
    expect(res.status).toBe(403);
  });

  it("rejects non-JSON bodies", async () => {
    const res = await handleSubmission("contact", req("a=b", { "content-type": "application/x-www-form-urlencoded" }), deps());
    expect(res.status).toBe(415);
  });

  it("returns field errors for invalid input", async () => {
    const res = await handleSubmission("contact", req({ ...valid, email: "nope" }), deps());
    expect(res.status).toBe(422);
    expect((await res.json()).fieldErrors.email).toBeDefined();
  });

  it("silently rejects honeypot and too-fast submissions without storing", async () => {
    const save = vi.fn();
    const store: LeadStore = { name: "file", save };
    expect((await handleSubmission("contact", req({ ...valid, website: "x" }), deps({ store }))).status).toBe(400);
    expect((await handleSubmission("contact", req({ ...valid, startedAt: NOW - 500 }), deps({ store }))).status).toBe(400);
    expect(save).not.toHaveBeenCalled();
  });

  it("rate limits repeated submissions from one client", async () => {
    const save = vi.fn(async () => ({ id: "00000000-0000-0000-0000-000000000000" }));
    const store: LeadStore = { name: "file", save };
    const h = { "x-forwarded-for": "192.0.2.77" };
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await handleSubmission("partnership", req({ enquiryType: "Strategic partnership", name: "A", email: "a@b.co", organisation: "O", role: "", country: "KE", organisationType: "Other", partnershipInterest: "Other", serviceInterest: "All services / not sure yet", collaboration: "Exploring options together", requirements: "", contactMethod: "Email", consent: true, website: "", startedAt: NOW - 60_000 }, h), deps({ store }))).status);
    expect(statuses.slice(0, 5)).toEqual([201, 201, 201, 201, 201]);
    expect(statuses[5]).toBe(429);
  });

  it("rejects oversized payloads", async () => {
    const res = await handleSubmission("contact", req({ ...valid, message: "x".repeat(50_000) }), deps());
    expect(res.status).toBe(413);
  });
});
