import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { awards, institutions, RECOGNITION_ARTICLE } from "@/config/recognition";
import { getPhoto } from "@/config/media";

/** Premium editorial awards showcase: authentic event photography + typographic award entries with restrained gold. */
export function EditorialAwardShowcase({ headingId = "recognition-heading" }: { headingId?: string }) {
  const showcase = getPhoto("ngda-showcase");
  const certificate = getPhoto("ngda-certificate");
  return (
    <section aria-labelledby={headingId} className="deep-section relative overflow-hidden">
      <div className="container-site grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <figure className="relative order-last pb-14 sm:pb-20 lg:order-first">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] ring-1 ring-white/10">
            <Image src={showcase.src} alt={showcase.alt} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" style={{ objectPosition: showcase.focus }} />
          </div>
          <div className="absolute -bottom-2 right-3 w-[44%] overflow-hidden rounded-[16px] shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-2 ring-[#c9a66b]/70 sm:right-6 sm:w-[40%]">
            <div className="relative aspect-[1/1]">
              <Image src={certificate.src} alt={certificate.alt} fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover" style={{ objectPosition: certificate.focus }} />
            </div>
          </div>
          <figcaption className="absolute bottom-0 left-0 max-w-[50%] sm:max-w-[52%]">
            <span className="data-label block !text-[#e8c98f]">NGDA 2026 · Copenhagen</span>
            <span className="mt-1 block text-xs leading-snug text-[#cfe0ea] sm:text-sm">The team behind MeteoFlow with the Challenge Winner certificate.</span>
          </figcaption>
        </figure>
        <div>
          <p className="eyebrow mb-4 !text-[#d9bb85]">International recognition</p>
          <h2 id={headingId} className="t-h1">Recognized on the International Stage</h2>
          <p className="data-label mt-6">Digital Tech Summit 2026 · Copenhagen, Denmark · 4–5 November 2026</p>
          <ol className="mt-10">
            {awards.map((a, i) => (
              <li key={a.id} className="border-t border-[#c9a66b]/35 py-7 last:border-b">
                <div className="grid gap-2 sm:grid-cols-[3.5rem_1fr]">
                  <span className="font-heading text-sm font-semibold text-[#d9bb85]">0{i + 1}</span>
                  <div>
                    <h3 className="font-heading text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-semibold leading-tight text-white">{a.title}</h3>
                    <p className="mt-2 text-[1.05rem] text-[#cfe0ea]">{a.competition}</p>
                    <p className="data-label mt-3">{a.context}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={RECOGNITION_ARTICLE} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-[#061622] hover:bg-[#f2f7fa]">
              Explore Our Recognition <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-muted">Awarded to the KNUST student team behind the MeteoFlow innovation. Source: Ghana Meteorological Agency.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Institutions by documented role — an editorial list, never "partners", no logos. */
export function InstitutionalCoverage({ headingId = "coverage-heading" }: { headingId?: string }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <p className="eyebrow mb-3">Credibility</p>
        <h2 id={headingId} className="t-h2">International Recognition &amp; Institutional Coverage</h2>
        <p className="mt-5 text-muted">Documented roles in the challenge and its coverage — not commercial partnerships.</p>
      </div>
      <ul className="rule-list">
        {institutions.map((i) => (
          <li key={i.name} className="grid gap-1 py-5 sm:grid-cols-[1.1fr_1fr] sm:gap-6">
            <h3 className="text-lg">{i.name}</h3>
            <p className="data-label sm:pt-1.5">{i.relationship}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
