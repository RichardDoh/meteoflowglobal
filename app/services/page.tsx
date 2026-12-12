import { ImmersiveHero } from "@/components/visuals/Heroes";
import { ServiceArt } from "@/components/visuals/Atmosphere";
import { FaqList } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { serviceFaqs, services } from "@/config/services";
import { company, siteUrl } from "@/config/company";
import { pageMetadata } from "@/lib/utilities/seo";

export const metadata = pageMetadata({
  title: "Services — Meteorological Digital Transformation & Inclusive Weather Communication",
  description:
    "Three MeteoFlow services: meteorological digitalization, weather communication and accessibility with local-language voice delivery, and custom digital solutions and technology consulting.",
  path: "/services",
});

const CONCEPTS: Record<string, string> = {
  digitalization: "Transforming Meteorological Infrastructure",
  "weather-communication": "Connecting Weather Intelligence with Humanity",
  "custom-solutions": "Engineering the Future of Weather Technology",
};

export default function ServicesPage() {
  return (
    <>
      <ImmersiveHero
        eyebrow="Services"
        title={<>Three services.<br />One shared purpose.</>}
        lead="Modernising how weather institutions work, extending who they reach, and building what they need next."
        crumbs={[{ label: "Services", href: "/services" }]}
        // eslint-disable-next-line @next/next/no-img-element -- static SVG artwork
        visual={<img src="/visuals/streamlines-hero.svg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-90" />}
        meta={
          <nav aria-label="Services on this page">
            <ul className="flex flex-wrap gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`#${s.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white hover:border-white/60">
                    <span className="text-[#62dcd4]">{s.number}</span>{s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      {services.map((s, i) => {
        const dark = !!s.signature;
        const flip = i % 2 === 1;
        return (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-heading`}
            className={`relative scroll-mt-20 overflow-hidden ${dark ? "deep-section" : i === 0 ? "" : "section-cloud"}`}
          >
            {!dark ? <div aria-hidden="true" className="contour-texture pointer-events-none absolute inset-0 opacity-60" /> : null}
            <div className={`container-site section relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className={`reveal relative aspect-[16/10] overflow-hidden rounded-[26px] ${dark ? "border border-white/10 bg-white/[0.03]" : "deep-section"}`}>
                <ServiceArt kind={s.slug} className="absolute inset-0 h-full w-full p-6" />
              </div>
              <div className="reveal">
                <p className="data-label">Service {s.number}{s.signature ? " · Signature service" : ""}</p>
                <p className="mt-4 font-heading text-[0.95rem] font-semibold uppercase tracking-[0.12em] text-link">{CONCEPTS[s.slug]}</p>
                <h2 id={`${s.slug}-heading`} className="t-h1 mt-3">{s.name}</h2>
                <p className="t-lead mt-6">{s.description}</p>
                <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
                  {s.capabilities.map((c) => (
                    <li key={c} className={`border-t py-3 text-[0.97rem] ${dark ? "border-white/12" : "border-hairline"}`}>{c}</li>
                  ))}
                </ul>
                <p className="data-label mt-7">For · {s.audiences.join(" · ")}</p>
              </div>
            </div>
          </section>
        );
      })}

      <section aria-labelledby="faq-heading" className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow mb-4">FAQ</p>
            <h2 id="faq-heading" className="t-h2">Frequently asked questions</h2>
          </div>
          <FaqList items={serviceFaqs} />
        </div>
      </section>

      <CtaBand
        title="Find the right starting point."
        text="Tell us about your objectives — we'll identify where MeteoFlow can create the most value."
        primary={{ label: "Start a Conversation", href: "/contact" }}
        secondary={{ label: "Partner With Us", href: "/partnerships" }}
      />

      {services.map((s) => (
        <JsonLd
          key={s.slug}
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            description: s.summary,
            url: `${siteUrl()}/services#${s.slug}`,
            provider: { "@type": "Organization", name: company.name, url: siteUrl() },
            audience: s.audiences.map((a) => ({ "@type": "Audience", audienceType: a })),
          }}
        />
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: serviceFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
