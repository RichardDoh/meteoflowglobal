import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/layout/Analytics";
import { JsonLd } from "@/components/ui/JsonLd";
import { company, siteUrl } from "@/config/company";
import { themeInitScript } from "@/lib/utilities/theme";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${company.name} — ${company.headline}`, template: `%s | ${company.name}` },
  description: company.description,
  applicationName: company.name,
  openGraph: { siteName: company.name, type: "website", locale: "en_GB", images: ["/og/meteoflow-og.png"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: siteUrl(),
    logo: `${siteUrl()}/brand/meteoflow-logo.png`,
    slogan: company.headline,
    description: company.description,
    alternateName: "MeteoFlow weather and climate technology",
    knowsAbout: ["Meteorological digital transformation", "Inclusive weather communication", "Local-language weather communication", "Climate resilience technology"],
    ...(company.publicEmail ? { email: company.publicEmail } : {}),
    ...(company.socialProfiles.length ? { sameAs: company.socialProfiles.map((s) => s.href) } : {}),
  };
  const siteLd = { "@context": "https://schema.org", "@type": "WebSite", name: company.name, url: siteUrl(), inLanguage: "en" };

  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preload" href="/fonts/poppins-semibold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/dm-sans-var.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={orgLd} />
        <JsonLd data={siteLd} />
        <Analytics />
      </body>
    </html>
  );
}
