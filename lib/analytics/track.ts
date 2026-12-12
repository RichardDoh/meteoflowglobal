/**
 * Privacy-conscious event tracking. Sends only the event name and a few
 * non-personal properties; no-op unless the analytics script is loaded.
 */
export type AnalyticsEvent =
  | "Partner CTA"
  | "Contact submitted"
  | "Partnership enquiry submitted"
  | "Investment enquiry submitted";

type Props = Record<string, string | number | boolean>;

export function track(event: AnalyticsEvent, props?: Props): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { plausible?: (e: string, o?: { props?: Props }) => void };
  try { w.plausible?.(event, props ? { props } : undefined); } catch { /* never break the page for analytics */ }
}
