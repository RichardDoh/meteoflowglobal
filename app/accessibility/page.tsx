import Link from "next/link";
import { LegalPage } from "@/components/layout/LegalPage";
import { pageMetadata } from "@/lib/utilities/seo";

export const metadata = pageMetadata({ title: "Accessibility Statement", description: "MeteoFlow's commitment to an accessible website, targeting WCAG 2.2 Level AA.", path: "/accessibility" });

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility Statement" eyebrow="Accessibility" path="/accessibility" updated="2026-12-02">
      <p>Accessibility is central to what MeteoFlow does. We want this website to demonstrate the same principles we promote in weather communication.</p>
      <h2>Our target</h2>
      <p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA.</p>
      <h2>What we have done</h2>
      <ul>
        <li>Semantic HTML with a logical heading structure, landmarks and a skip link.</li>
        <li>Full keyboard operation, including menus and form tabs, with visible focus indicators.</li>
        <li>Colour contrast checked in both light and dark themes; colour is never the only way information is conveyed.</li>
        <li>Form fields with labels, clear error messages linked to their fields and an error summary.</li>
        <li>Respect for reduced-motion preferences; text that scales with browser settings; touch targets of at least 44 pixels where practical.</li>
        <li>Fonts that fall back to system fonts for characters used in many African and other languages, such as ɛ, ɔ, ŋ and ʋ.</li>
        <li>Lightweight pages for slower connections and lower-end devices.</li>
      </ul>
      <h2>How we test</h2>
      <p>We use automated accessibility testing (axe-core) on key pages in both themes, keyboard-only testing and manual review. Automated tools find only some issues, so we also welcome feedback from people who use assistive technologies.</p>
      <h2>Known limitations</h2>
      <ul>
        <li>Links to external publications open third-party websites whose accessibility we do not control.</li>
        <li>This website has not yet been independently audited. An independent audit is planned before formal launch.</li>
      </ul>
      <h2>Feedback</h2>
      <p>If you have difficulty using any part of this website, please tell us through our <Link href="/contact">contact form</Link>. We will try to provide the information in another format and fix the issue.</p>
    </LegalPage>
  );
}
