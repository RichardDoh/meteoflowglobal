import { z } from "zod";

// No runtime code generation: keeps the strict Content Security Policy (no eval) intact.
z.config({ jitless: true });

/**
 * Shared between the browser (instant feedback) and the server (authoritative).
 * Lengths are capped to keep payloads small and abuse expensive.
 */
const text = (label: string, max: number) =>
  z.string({ error: `${label} is required.` }).trim().min(1, `${label} is required.`).max(max, `${label} must be ${max} characters or fewer.`);
const optionalText = (label: string, max: number) =>
  z.string().trim().max(max, `${label} must be ${max} characters or fewer.`).optional().default("");

const email = (label: string) =>
  z.string({ error: `${label} is required.` }).trim().min(1, `${label} is required.`).max(254, `${label} is too long.`).pipe(z.email(`Enter a valid ${label.toLowerCase()}.`));

const consent = z.literal(true, { error: "Please confirm that we may process your information to respond." });

/** Anti-spam fields: a hidden honeypot that must stay empty, and the time the form was opened. */
const antiSpam = {
  website: z.string().max(0).optional().default(""),
  startedAt: z.number().int().nonnegative(),
};

export const ENQUIRY_CATEGORIES = ["General enquiry", "Services", "Partnerships", "Investment", "Media & press", "Research collaboration", "Other"] as const;
export const ORGANISATION_TYPES = [
  "Meteorological or hydrological service",
  "International or regional meteorological organisation",
  "Weather technology company",
  "Climate technology organisation",
  "Government or public institution",
  "Multilateral development organisation",
  "Telecommunications company",
  "Academic or research institution",
  "Investor or investment fund",
  "Other",
] as const;
export const ENQUIRY_TYPES = ["Strategic partnership", "Investment"] as const;
export const PARTNERSHIP_INTERESTS = [
  "Digital transformation of weather services",
  "Inclusive weather communication",
  "Technology integration or joint development",
  "Regional implementation",
  "Research and innovation",
  "Investment",
  "Other",
] as const;
export const SERVICE_OPTIONS = ["Digitalization", "Weather Communication & Accessibility", "Custom Digital Solutions & Technology Consulting", "All services / not sure yet"] as const;
export const CONTACT_METHODS = ["Email", "Video call", "Phone call"] as const;

export const contactSchema = z.object({
  name: text("Full name", 120),
  email: email("Email address"),
  organisation: optionalText("Organisation", 160),
  country: text("Country", 80),
  category: z.enum(ENQUIRY_CATEGORIES, { error: "Choose an enquiry category." }),
  subject: text("Subject", 160),
  message: text("Message", 5000).refine((v) => v.length >= 10, "Please tell us a little more (at least 10 characters)."),
  consent,
  ...antiSpam,
});

export const partnershipSchema = z.object({
  enquiryType: z.enum(ENQUIRY_TYPES, { error: "Choose the type of enquiry." }),
  name: text("Full name", 120),
  email: email("Work email"),
  organisation: text("Organisation", 160),
  role: optionalText("Job title", 120),
  country: text("Country", 80),
  organisationType: z.enum(ORGANISATION_TYPES, { error: "Choose an organisation type." }),
  partnershipInterest: z.enum(PARTNERSHIP_INTERESTS, { error: "Choose an area of interest." }),
  serviceInterest: z.enum(SERVICE_OPTIONS, { error: "Choose the relevant service." }),
  collaboration: text("Your message", 5000).refine((v) => v.length >= 10, "Please tell us a little more (at least 10 characters)."),
  requirements: optionalText("Additional information", 5000),
  contactMethod: z.enum(CONTACT_METHODS, { error: "Choose a preferred contact method." }),
  consent,
  ...antiSpam,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type PartnershipInput = z.infer<typeof partnershipSchema>;

export type FormKind = "contact" | "partnership";
export const schemas = { contact: contactSchema, partnership: partnershipSchema } as const;

/** Flattens Zod issues into { field: firstMessage }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
