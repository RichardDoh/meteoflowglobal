import Link from "next/link";
import { LegalPage } from "@/components/layout/LegalPage";
import { company } from "@/config/company";
import { pageMetadata } from "@/lib/utilities/seo";

export const metadata = pageMetadata({ title: "Terms of Use", description: "Terms governing the use of the MeteoFlow corporate website.", path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" eyebrow="Legal" path="/terms" updated="2026-12-02">
      <p>These terms apply to your use of this website. By using it you agree to them.</p>
      <h2>Purpose of this website</h2>
      <p>This website provides information about {company.name}, its services and its technology. It does not provide weather forecasts, warnings or advice for real-world decisions.</p>
      <h2>No weather or safety advice</h2>
      <p>Nothing on this website is a weather forecast, warning or advice for real-world decisions. For weather and safety information, always consult your national meteorological service and local authorities.</p>
      <h2>Descriptions and third-party information</h2>
      <p>We describe our services, recognition and plans as accurately as we can. Descriptions are not a contractual offer; the scope of any service is defined in a written agreement. Summaries of third-party publications link to the original source, which remains the authoritative record.</p>
      <h2>Intellectual property</h2>
      <p>The {company.name} name, logo and website content belong to {company.name} unless otherwise indicated. Third-party names are used for identification only and do not imply endorsement or partnership. Institutions named in news articles are referenced for their documented role and do not endorse MeteoFlow. Fonts are used under the SIL Open Font License.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the website, attempt to disrupt it, probe it for vulnerabilities without permission, or submit unlawful, misleading or automated content through its forms.</p>
      <h2>Links</h2>
      <p>We are not responsible for the content of external websites we link to.</p>
      <h2>Liability</h2>
      <p>The website is provided &ldquo;as is&rdquo;. To the extent permitted by law, we are not liable for loss arising from reliance on its content.</p>
      <h2>Governing law</h2>
      <p>These terms are intended to be governed by the laws of the Republic of Ghana, subject to legal review.</p>
      <h2>Contact</h2>
      <p>Questions about these terms can be sent through our <Link href="/contact">contact form</Link>.</p>
    </LegalPage>
  );
}
