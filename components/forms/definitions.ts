import type { FieldDef, Prefill } from "@/components/forms/EnquiryForm";
import { CONTACT_METHODS, ENQUIRY_CATEGORIES, ORGANISATION_TYPES, PARTNERSHIP_INTERESTS, SERVICE_OPTIONS } from "@/lib/validation/schemas";

export const contactFields: FieldDef[] = [
  { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
  { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email", half: true },
  { name: "organisation", label: "Organisation", type: "text", autoComplete: "organization", half: true },
  { name: "country", label: "Country", type: "text", required: true, autoComplete: "country-name", half: true },
  { name: "category", label: "Enquiry category", type: "select", required: true, options: ENQUIRY_CATEGORIES, half: true },
  { name: "subject", label: "Subject", type: "text", required: true, half: true },
  { name: "message", label: "Message", type: "textarea", required: true, hint: "Please do not include sensitive personal information." },
];

const common: FieldDef[] = [
  { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
  { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization", half: true },
  { name: "role", label: "Job title", type: "text", autoComplete: "organization-title", half: true },
  { name: "country", label: "Country", type: "text", required: true, autoComplete: "country-name", half: true },
  { name: "organisationType", label: "Organisation type", type: "select", required: true, options: ORGANISATION_TYPES, half: true },
];

export const partnershipFields: FieldDef[] = [
  ...common,
  { name: "partnershipInterest", label: "Area of interest", type: "select", required: true, options: PARTNERSHIP_INTERESTS.filter((p) => p !== "Investment"), half: true },
  { name: "serviceInterest", label: "Relevant MeteoFlow service", type: "select", required: true, options: SERVICE_OPTIONS, half: true },
  { name: "collaboration", label: "Your message", type: "textarea", required: true, hint: "What would you like to achieve together?" },
  { name: "requirements", label: "Additional information", type: "textarea", hint: "Timelines, regions, languages or constraints we should know about." },
  { name: "contactMethod", label: "Preferred contact method", type: "select", required: true, options: CONTACT_METHODS, half: true },
];

export const investmentFields: FieldDef[] = [
  ...common,
  { name: "serviceInterest", label: "Area of interest", type: "select", required: true, options: SERVICE_OPTIONS, half: true },
  { name: "contactMethod", label: "Preferred contact method", type: "select", required: true, options: CONTACT_METHODS, half: true },
  { name: "collaboration", label: "Your message", type: "textarea", required: true, hint: "Tell us about your organisation and your interest in MeteoFlow." },
];

export const contactPrefill: Prefill[] = [
  { param: "topic", field: "category", map: { services: "Services", partnerships: "Partnerships", investment: "Investment", media: "Media & press", research: "Research collaboration" } },
];
