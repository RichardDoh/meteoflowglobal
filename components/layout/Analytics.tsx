import Script from "next/script";
import { features } from "@/config/features";

/**
 * Optional, cookieless analytics (Plausible-compatible). Nothing loads unless
 * NEXT_PUBLIC_PLAUSIBLE_DOMAIN is configured, so no consent banner is needed
 * by default. See docs/DEPLOYMENT.md before enabling any other provider.
 */
export function Analytics() {
  if (!features.analyticsDomain) return null;
  return <Script defer data-domain={features.analyticsDomain} src={`${features.analyticsHost}/js/script.js`} strategy="afterInteractive" />;
}
