import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const isDev = process.env.NODE_ENV !== "production";
const httpsSite = (process.env.NEXT_PUBLIC_SITE_URL || "").startsWith("https://");
const analyticsHost = process.env.NEXT_PUBLIC_PLAUSIBLE_HOST || (process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ? "https://plausible.io" : "");

/**
 * Content Security Policy.
 * Next.js App Router injects small inline bootstrap scripts, and the theme is
 * applied by an inline script before first paint (no flash of the wrong theme),
 * so script-src needs 'unsafe-inline'. Everything else is locked to this origin.
 * A nonce-based policy is possible but forces every page to render dynamically;
 * see docs/SECURITY.md for the trade-off.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${analyticsHost ? ` ${analyticsHost}` : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${analyticsHost ? ` ${analyticsHost}` : ""}${isDev ? " ws:" : ""}`,
  "media-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(httpsSite ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(!httpsSite ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  images: { formats: ["image/avif", "image/webp"], qualities: [65, 70, 75] },
  // Retired routes from v1 are permanently redirected so no shared link breaks.
  async redirects() {
    return [
      { source: "/company", destination: "/about", permanent: true },
      { source: "/company/:path*", destination: "/about", permanent: true },
      { source: "/services/digitalization", destination: "/services#digitalization", permanent: true },
      { source: "/services/weather-communication", destination: "/services#weather-communication", permanent: true },
      { source: "/services/custom-solutions", destination: "/services#custom-solutions", permanent: true },
      { source: "/partnerships/enquiry", destination: "/contact?enquiry=partnership", permanent: true },
      { source: "/insights", destination: "/news", permanent: true },
      { source: "/insights/:path*", destination: "/news", permanent: true },
      { source: "/request-demo", destination: "/contact", permanent: true },
      { source: "/technology", destination: "/services", permanent: true },
      { source: "/platform", destination: "/services", permanent: true },
      { source: "/voice-demo", destination: "/services#weather-communication", permanent: true },
      { source: "/research-innovation", destination: "/partnerships", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      { source: "/visuals/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
