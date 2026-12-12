import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { ContactInput, FormKind, PartnershipInput } from "@/lib/validation/schemas";

export type LeadRecord =
  | { kind: "contact"; data: ContactInput }
  | { kind: "partnership"; data: PartnershipInput };

export interface LeadStore {
  readonly name: "postgres" | "file";
  save(record: LeadRecord, submittedAt: Date): Promise<{ id: string }>;
}

export const TABLES: Record<FormKind, string> = {
  contact: "contact_submissions",
  partnership: "partnership_enquiries",
};

// ── PostgreSQL (production) ─────────────────────────────────────────────────
type Sql = import("postgres").Sql;
let sqlClient: Sql | null = null;
async function sql(): Promise<Sql> {
  if (!sqlClient) {
    const { default: postgres } = await import("postgres");
    sqlClient = postgres(process.env.DATABASE_URL as string, {
      max: 3,
      idle_timeout: 20,
      connect_timeout: 10,
      ssl: process.env.DATABASE_SSL === "disable" ? false : "require",
      prepare: false, // compatible with transaction poolers (e.g. Supabase)
    });
  }
  return sqlClient;
}

const postgresStore: LeadStore = {
  name: "postgres",
  async save(record, submittedAt) {
    const db = await sql();
    const id = randomUUID();
    const d = record.data;
    if (record.kind === "contact") {
      const c = d as ContactInput;
      await db`insert into contact_submissions (id, name, email, organisation, country, category, subject, message, consent_at, submitted_at)
        values (${id}, ${c.name}, ${c.email}, ${c.organisation || null}, ${c.country}, ${c.category}, ${c.subject}, ${c.message}, ${submittedAt}, ${submittedAt})`;
    } else {
      const p = d as PartnershipInput;
      await db`insert into partnership_enquiries (id, enquiry_type, name, work_email, organisation, role, country, organisation_type, partnership_interest, service_interest, proposed_collaboration, requirements, preferred_contact_method, consent_at, submitted_at)
        values (${id}, ${p.enquiryType}, ${p.name}, ${p.email}, ${p.organisation}, ${p.role || null}, ${p.country}, ${p.organisationType}, ${p.partnershipInterest}, ${p.serviceInterest}, ${p.collaboration}, ${p.requirements || null}, ${p.contactMethod}, ${submittedAt}, ${submittedAt})`;
    }
    return { id };
  },
};

// ── Local file (development only) ───────────────────────────────────────────
export function fileStore(filePath = process.env.LEAD_FILE_PATH || path.join(process.cwd(), ".data", "leads.ndjson")): LeadStore {
  return {
    name: "file",
    async save(record, submittedAt) {
      const id = randomUUID();
      await mkdir(path.dirname(filePath), { recursive: true });
      const { website: _w, startedAt: _s, ...data } = record.data;
      void _w; void _s;
      const line = JSON.stringify({ id, table: TABLES[record.kind], status: "new", consentAt: submittedAt.toISOString(), submittedAt: submittedAt.toISOString(), ...data });
      await appendFile(filePath, `${line}\n`, { encoding: "utf8", mode: 0o600 });
      return { id };
    },
  };
}

/**
 * Chooses where submissions are persisted:
 *   DATABASE_URL set              → PostgreSQL
 *   LEAD_STORE=file, or no DB in development → local NDJSON file (.data/, gitignored)
 *   otherwise                     → null (not configured; the API says so honestly)
 */
export function getLeadStore(): LeadStore | null {
  if (process.env.DATABASE_URL) return postgresStore;
  if (process.env.LEAD_STORE === "file" || process.env.NODE_ENV === "development") return fileStore();
  return null;
}
