import Link from "next/link";
import { EditorialHero } from "@/components/visuals/Heroes";
import { Section } from "@/components/ui/Section";
import { ContactForms } from "@/components/forms/ContactForms";
import { company } from "@/config/company";
import { pageMetadata } from "@/lib/utilities/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact MeteoFlow about our services, strategic partnerships, investment opportunities or media enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  const hasDirect = company.publicEmail || company.publicPhone || company.postalAddress;
  return (
    <>
      <EditorialHero
        eyebrow="Contact"
        title={<>Start a<br />Conversation.</>}
        lead="Meteorological institutions, technology organisations, public bodies and investors — we would like to hear from you."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />
      <Section id="enquiry" className="scroll-mt-20">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <ContactForms />
          <aside className="space-y-6" aria-label="About your enquiry">
            <div className="surface p-6">
              <h2 className="text-lg">What happens next</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted">
                <li>We review every enquiry personally.</li>
                <li>We reply using your preferred contact method.</li>
                <li>Where there is a fit, we arrange an initial conversation.</li>
              </ol>
            </div>
            {hasDirect ? (
              <address className="surface space-y-2 p-6 not-italic">
                <h2 className="text-lg">Direct contact</h2>
                {company.publicEmail ? <p><a href={`mailto:${company.publicEmail}`} className="text-link">{company.publicEmail}</a></p> : null}
                {company.publicPhone ? <p>{company.publicPhone}</p> : null}
                {company.postalAddress ? <p className="text-muted">{company.postalAddress}</p> : null}
              </address>
            ) : null}
            <div className="surface p-6">
              <h2 className="text-lg">Media enquiries</h2>
              <p className="mt-2 text-sm text-muted">Journalists can choose “General enquiry” and the category “Media &amp; press”. Recent announcements are in <Link href="/news" className="text-link underline underline-offset-2">News &amp; Media</Link>.</p>
            </div>
            <div className="surface p-6">
              <h2 className="text-lg">Your information</h2>
              <p className="mt-2 text-sm text-muted">We use your details only to respond to your enquiry. See our <Link href="/privacy" className="text-link underline underline-offset-2">privacy policy</Link>.</p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
