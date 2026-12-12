/**
 * Feature switches. Anything that publishes unapproved content or calls a
 * third party is OFF unless explicitly configured.
 */
export const features = {
  /** Show news articles whose status is "draft" (with a Draft banner, noindex). Never on production. */
  showDraftContent: process.env.SHOW_DRAFT_CONTENT === "true" || process.env.NODE_ENV === "development",
  /** Privacy-friendly analytics (Plausible-compatible). Cookieless; off unless a domain is set. */
  analyticsDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "",
  analyticsHost: process.env.NEXT_PUBLIC_PLAUSIBLE_HOST || "https://plausible.io",
} as const;
