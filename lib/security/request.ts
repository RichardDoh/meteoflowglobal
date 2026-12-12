import { createHash } from "node:crypto";

/** Client identifier for rate limiting. The IP is hashed and never stored. */
export function clientKey(headers: Headers): string {
  const ip = headers.get("x-real-ip") || headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

/**
 * CSRF defence for JSON endpoints: browsers cannot send a cross-site
 * application/json POST without a CORS preflight (which we never approve),
 * and we additionally reject requests whose Origin is not this site.
 */
export function isSameOrigin(headers: Headers, requestUrl: string): boolean {
  const origin = headers.get("origin");
  if (!origin) return headers.get("sec-fetch-site") !== "cross-site";
  try {
    const o = new URL(origin);
    const host = headers.get("x-forwarded-host") || headers.get("host") || new URL(requestUrl).host;
    if (o.host === host) return true;
    const site = process.env.NEXT_PUBLIC_SITE_URL;
    return !!site && new URL(site).host === o.host;
  } catch {
    return false;
  }
}

/** Minimum time (ms) a human needs to fill a form; faster submissions are treated as bots. */
export const MIN_FILL_MS = 2500;
