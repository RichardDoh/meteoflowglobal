/**
 * Central company facts and official brand messaging.
 *
 * RULE: only verified information is published. Any field left `null` is
 * hidden everywhere on the site (footer, contact page, structured data).
 * See docs/FACTUAL_VERIFICATION.md before changing anything here.
 */
export interface SocialProfile { label: string; href: string }

export const company = {
  name: "MeteoFlow",
  industry: "Weather & Climate Technology",
  headline: "Empowering Weather. Connecting the World.",
  recognition: "Internationally Award-Winning Weather & Climate Innovation",
  philosophy: "Digitalize. Communicate. Innovate.",
  statement: "Global Vision. Collaborative Innovation. Lasting Impact.",
  description:
    "MeteoFlow is an internationally recognized weather and climate technology initiative advancing digital transformation, inclusive weather communication and innovative technology solutions for a more connected and resilient world.",
  descriptionSecond:
    "We seek to strengthen the global weather ecosystem by empowering institutions, expanding access to trusted weather intelligence and developing technology through strategic collaboration.",
  mission:
    "To strengthen the weather and climate ecosystem through innovative digital solutions, inclusive communication and strategic collaboration that empower institutions and communities worldwide.",
  vision: "A world where trusted weather intelligence is accessible, actionable and impactful for every institution and community.",

  // ── Unverified details: hidden until confirmed ──────────────────────────
  publicEmail: null as string | null,
  publicPhone: null as string | null,
  postalAddress: null as string | null,
  socialProfiles: [] as SocialProfile[],
  legalEntityName: null as string | null,
} as const;

export const values = [
  { name: "Collaboration", text: "We succeed when our partners succeed, and design every engagement around shared outcomes." },
  { name: "Innovation", text: "We apply modern technology to long-standing operational and communication challenges." },
  { name: "Scientific integrity", text: "Forecasts and warnings remain the responsibility of the authorised institutions that issue them." },
  { name: "Accessibility", text: "Weather information should reach people regardless of language, literacy or connectivity." },
  { name: "Interoperability", text: "We build on existing systems and open standards rather than replacing what already works." },
  { name: "Resilience", text: "Our solutions are designed for real conditions, including unreliable power and networks." },
  { name: "Trust", text: "We are transparent about what we have achieved and what we are still building." },
  { name: "Lasting impact", text: "We favour solutions that institutions can own, sustain and grow over the long term." },
] as const;

export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}
