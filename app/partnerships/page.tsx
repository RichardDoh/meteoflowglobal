import Image from "next/image";
import Link from "next/link";
import { ImmersiveHero } from "@/components/visuals/Heroes";
import { StreamlineBackdrop } from "@/components/visuals/Atmosphere";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { RECOGNITION_ARTICLE } from "@/config/recognition";
import { pageMetadata } from "@/lib/utilities/seo";

export const metadata = pageMetadata({
  title: "Partnerships & Investment",
  description:
    "International weather technology partnerships and investment opportunities: MeteoFlow welcomes meteorological organisations, technology and climate organisations, governments, development organisations, telecoms, researchers and investors.",
  path: "/partnerships",
});

const PARTNERS: [string, string][] = [
  ["National & international meteorological organisations", "Digital transformation, inclusive dissemination and tailored technology that strengthen your mandate."],
  ["Global weather technology companies", "Integration, localisation and regional implementation that extend the reach of your products and data."],
  ["Climate technology organisations", "Joint solutions that turn climate information into action."],
  ["Governments & public institutions", "Modern, resilient public weather services built around existing institutions."],
  ["Multilateral development organisations", "Inclusive climate-information programmes for under-served communities."],
  ["Telecommunications companies", "Local-language voice and messaging services that reach every phone."],
  ["Academic & research institutions", "Applied research and collaborative innovation."],
  ["Strategic investors", "Long-term partners who share our ambition for accessible weather intelligence."],
];

const INVESTOR_POINTS: [string, string][] = [
  ["Internationally recognized innovation", "Winner of the Meteorological Innovation Challenge, Next Generation Digital Action, Digital Tech Summit 2026."],
  ["Globally relevant challenges", "Accessible weather information matters in every region exposed to weather and climate risk."],
  ["Clear strategic focus", "Three defined service areas: digitalization, communication and accessibility, custom solutions."],
  ["Inclusive communication opportunity", "Local-language, voice-first communication addresses barriers of language, literacy and connectivity."],
  ["Institutional collaboration potential", "A complementary model designed to work with the institutions that own weather information."],
  ["Long-term climate technology ambition", "A vision to become a trusted partner across the global weather and climate ecosystem."],
];

const PRINCIPLES = [
  "Respecting institutional mandates and scientific authority",
  "Preserving attribution and the issuing institution's voice",
  "Respecting data ownership, licensing and intellectual property",
  "Supporting partner branding through white-label delivery",
  "Maintaining qualified human oversight of what is released",
  "Creating mutually beneficial value",
];

const STEPS = ["Initial conversation", "Strategic alignment", "Pilot", "Formal agreement", "Scale"];

export default function PartnershipsPage() {
  return (
    <>
      <ImmersiveHero
        tall
        eyebrow="Partnerships & investment"
        title={<>Partnering for<br />Global Impact</>}
        lead="Weather and climate challenges demand collaboration across institutions, industries and borders. We welcome partners and investors committed to making trusted weather intelligence more accessible."
        crumbs={[{ label: "Partnerships", href: "/partnerships" }]}
        visual={<Image src="/visuals/partnerships-network.webp" alt="" fill priority quality={65} sizes="(max-width: 767px) 70vw, 100vw" className="object-cover object-right" />}
        actions={
          <>
            <ButtonLink href="/contact?enquiry=partnership#enquiry" variant="light" arrow>Strategic Partnership Enquiries</ButtonLink>
            <ButtonLink href="/contact?enquiry=investment#enquiry" variant="secondary" className="!border-white/30 !text-white hover:!border-white">Investment Opportunities</ButtonLink>
          </>
        }
      />

      <section aria-labelledby="who-heading" className="section-cloud relative overflow-hidden">
        <div aria-hidden="true" className="contour-texture pointer-events-none absolute inset-0" />
        <div className="container-site section relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-4">Collaboration opportunities</p>
            <h2 id="who-heading" className="t-h1">Who we want to work with.</h2>
            <p className="mt-6 text-muted">Opportunities we are pursuing. Partners are named only once formal agreements exist and they have agreed.</p>
          </div>
          <ol className="reveal rule-list">
            {PARTNERS.map(([t, d], i) => (
              <li key={t} className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr]">
                <span className="data-label pt-1">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg">{t}</h3>
                  <p className="mt-1 text-[0.95rem] text-muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="invest-heading" className="deep-section relative overflow-hidden">
        <StreamlineBackdrop className="opacity-40" />
        <div className="container-site section relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal">
            <p className="eyebrow mb-4 !text-[#d9bb85]">For investors</p>
            <h2 id="invest-heading" className="t-h1">Why engage with MeteoFlow.</h2>
            <p className="t-lead mt-6">A long-term view of climate technology and a commitment to accessible weather intelligence.</p>
            <p className="mt-4 text-sm text-muted">Details of our plans are shared directly with interested parties.</p>
            <div className="mt-9"><ButtonLink href="/contact?enquiry=investment#enquiry" variant="light" arrow>Investment Opportunities</ButtonLink></div>
          </div>
          <ol className="reveal grid gap-x-10 sm:grid-cols-2">
            {INVESTOR_POINTS.map(([t, d], i) => (
              <li key={t} className="border-t border-white/12 py-6">
                <span className="font-heading text-sm font-semibold text-[#d9bb85]">0{i + 1}</span>
                <h3 className="mt-2 text-lg">{t}</h3>
                <p className="mt-2 text-sm text-muted">
                  {d}
                  {i === 0 ? <> <Link href={RECOGNITION_ARTICLE} className="font-semibold text-link underline underline-offset-2">Read about the awards</Link></> : null}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-4">Our commitments</p>
            <h2 id="principles-heading" className="t-h1">Principles every partner can rely on.</h2>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {PRINCIPLES.map((p) => <li key={p} className="border-t border-hairline py-5 font-medium">{p}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="section-cloud section">
        <div className="container-site">
          <p className="eyebrow mb-4">How we engage</p>
          <h2 id="process-heading" className="t-h1">From first conversation to lasting impact.</h2>
          <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-4">
            <span aria-hidden="true" className="absolute left-[11px] top-3 h-[calc(100%-24px)] w-px bg-[linear-gradient(180deg,var(--brand-1),var(--atmo-cyan))] md:left-0 md:top-[11px] md:h-px md:w-full md:bg-[linear-gradient(90deg,var(--brand-1),var(--atmo-cyan))]" />
            {STEPS.map((s, i) => (
              <li key={s} className="relative pl-10 md:pl-0 md:pt-10">
                <span aria-hidden="true" className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border-2 border-[color:var(--brand-1)] bg-bg md:left-0" />
                <p className="data-label">Step {i + 1}</p>
                <h3 className="mt-1 text-lg">{s}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Let's explore what we could achieve together."
        primary={{ label: "Strategic Partnership Enquiries", href: "/contact?enquiry=partnership#enquiry" }}
        secondary={{ label: "Investment Opportunities", href: "/contact?enquiry=investment#enquiry" }}
      />
    </>
  );
}
