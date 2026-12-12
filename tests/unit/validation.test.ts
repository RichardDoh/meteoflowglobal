import { describe, expect, it } from "vitest";
import { contactSchema, fieldErrors, partnershipSchema } from "@/lib/validation/schemas";

const base = { website: "", startedAt: 1 };
const contact = { ...base, name: "Ama Mensah", email: "ama@example.org", organisation: "", country: "Ghana", category: "General enquiry", subject: "Hello", message: "I would like to learn more.", consent: true };

describe("contact schema", () => {
  it("accepts a valid submission and trims values", () => {
    const r = contactSchema.safeParse({ ...contact, name: "  Ama Mensah  " });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.name).toBe("Ama Mensah");
  });
  it("rejects invalid email, missing consent and short message", () => {
    const r = contactSchema.safeParse({ ...contact, email: "not-an-email", consent: false, message: "short" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const e = fieldErrors(r.error);
      expect(e.email).toMatch(/valid email/i);
      expect(e.consent).toMatch(/confirm/i);
      expect(e.message).toMatch(/at least 10/);
    }
  });
  it("rejects unknown categories and overlong fields", () => {
    const r = contactSchema.safeParse({ ...contact, category: "Hacking", subject: "x".repeat(161) });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(fieldErrors(r.error)).sort()).toEqual(["category", "subject"]);
  });
  it("flags a filled honeypot", () => {
    const r = contactSchema.safeParse({ ...contact, website: "http://spam" });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error).website).toBeDefined();
  });
  it("accepts names with Ghanaian characters", () => {
    expect(contactSchema.safeParse({ ...contact, name: "Kɔfi Ŋɔnɔ Eʋe" }).success).toBe(true);
  });
});

describe("partnership and investment schema", () => {
  const p = { ...base, enquiryType: "Investment", name: "A", email: "a@b.co", organisation: "Fund", role: "", country: "Kenya", organisationType: "Investor or investment fund", partnershipInterest: "Investment", serviceInterest: "All services / not sure yet", collaboration: "Interested in your long-term plans.", requirements: "", contactMethod: "Email", consent: true };
  it("accepts a valid investment enquiry", () => {
    expect(partnershipSchema.safeParse(p).success).toBe(true);
  });
  it("requires a known enquiry type and organisation-specific fields", () => {
    const r = partnershipSchema.safeParse({ ...base, enquiryType: "Demo", name: "A", email: "a@b.co", consent: true });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(fieldErrors(r.error))).toEqual(expect.arrayContaining(["enquiryType", "organisation", "country", "organisationType", "partnershipInterest", "serviceInterest", "collaboration", "contactMethod"]));
  });
});
