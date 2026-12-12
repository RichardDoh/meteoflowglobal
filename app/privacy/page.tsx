import Link from "next/link";
import { LegalPage } from "@/components/layout/LegalPage";
import { company } from "@/config/company";
import { pageMetadata } from "@/lib/utilities/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "How MeteoFlow collects, uses and protects information submitted through this website.", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" eyebrow="Legal" path="/privacy" updated="2026-12-02">
      <p>This policy explains how {company.name} handles personal information submitted through this website. We collect as little as possible and use it only to respond to you.</p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Contact form:</strong> name, email address, organisation (optional), country, enquiry category, subject and message.</li>
        <li><strong>Strategic partnership and investment enquiry forms:</strong> enquiry type, name, work email, organisation, job title (optional), country, organisation type, area of interest, relevant service, your message, additional information (optional) and preferred contact method.</li>
        <li><strong>Consent record:</strong> the date and time you agreed to this processing.</li>
      </ul>
      <h2>Why we collect it</h2>
      <p>We use form information only to review and respond to your enquiry and to discuss potential collaboration or investment. The legal basis is your consent, given when you submit a form, and our legitimate interest in responding to business enquiries.</p>
      <h2>Technical information</h2>
      <p>To protect our forms from abuse, our servers use a one-way hash of your network address to limit repeated submissions. This hash is held temporarily in memory and is not stored with your submission. Our hosting provider may keep standard server logs for security and reliability.</p>
      <p>We do not use advertising or tracking cookies. If privacy-friendly analytics are enabled, they are cookieless, record only aggregate page and event counts, and never include the content of forms.</p>
      <p>Your theme preference (light, dark or system) is stored in your browser&apos;s local storage and never sent to us.</p>
      <h2>Retention</h2>
      <p>We keep enquiries for as long as needed to respond and manage any resulting relationship, and for no longer than 24 months after our last interaction unless a longer period is required by law or an agreement. You may ask us to delete your information earlier.</p>
      <h2>Service providers</h2>
      <p>We use carefully selected providers to operate this website, which may include website hosting, a managed database for storing enquiries and a transactional email service to notify our team. They process information on our behalf, under contract, and only for these purposes.</p>
      <h2>International processing</h2>
      <p>Some providers may store or process information outside Ghana. Where this happens we take steps to ensure appropriate safeguards are in place.</p>
      <h2>Your rights</h2>
      <p>Subject to applicable law, including Ghana&apos;s Data Protection Act, 2012 (Act 843), you may request access to, correction of or deletion of your personal information, object to its processing or withdraw your consent at any time. Withdrawing consent does not affect processing that has already taken place.</p>
      <h2>Security</h2>
      <p>Submissions are sent over encrypted connections, validated on our servers, and stored with restricted access. No public interface exposes submitted information.</p>
      <h2>Contact</h2>
      <p>
        To exercise your rights or ask a question about this policy, please {company.publicEmail ? <>email <a href={`mailto:${company.publicEmail}`}>{company.publicEmail}</a> or </> : null}
        use our <Link href="/contact">contact form</Link> and select &ldquo;Other&rdquo;.
      </p>
      <h2>Changes</h2>
      <p>We will update this page if our practices change and revise the date at the top.</p>
    </LegalPage>
  );
}
