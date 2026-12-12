import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImmersiveHero } from "@/components/visuals/Heroes";
import { CtaBand } from "@/components/ui/CtaBand";
import { InstitutionalCoverage } from "@/components/sections/Recognition";
import { company, values } from "@/config/company";
import { awards, RECOGNITION_ARTICLE } from "@/config/recognition";
import { pageMetadata } from "@/lib/utilities/seo";
import { MediaFigure, VideoFigure } from "@/components/media/MediaFigure";
import { getPhoto, getVideo } from "@/config/media";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "MeteoFlow is an internationally recognized weather and climate technology initiative. Our mission, vision, values and award-winning innovation journey.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <ImmersiveHero
        tall
        eyebrow="About us"
        title={<>Global Vision.<br />Meaningful Innovation.</>}
        lead={company.description}
        crumbs={[{ label: "About Us", href: "/about" }]}
        visual={<Image src="/visuals/about-limb.webp" alt="" fill priority quality={65} sizes="(max-width: 767px) 70vw, 100vw" className="object-cover object-bottom" />}
      />

      <section aria-labelledby="identity-heading" className="section-cloud relative overflow-hidden">
        <div aria-hidden="true" className="contour-texture pointer-events-none absolute inset-0" />
        <div className="container-site section relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <h2 id="identity-heading" className="reveal t-h1">A complementary partner to the weather ecosystem.</h2>
          <div className="reveal space-y-6 lg:pt-14">
            <p className="font-heading text-[clamp(1.2rem,1.05rem+0.6vw,1.55rem)] font-medium leading-snug text-ink">{company.descriptionSecond}</p>
            <p className="text-[1.05rem] text-muted">
              Institutions that issue forecasts and warnings carry deep expertise and public responsibility. We strengthen the systems and channels that carry
              their information further — and measure our success by theirs.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="mv-heading" className="deep-section relative overflow-hidden">
        <div aria-hidden="true" className="contour-texture pointer-events-none absolute inset-0 opacity-70" />
        <div className="container-site section relative">
          <h2 id="mv-heading" className="sr-only">Mission and vision</h2>
          <div className="grid gap-14 lg:grid-cols-2">
            <div className="reveal">
              <p className="data-label">Mission</p>
              <p className="mt-5 font-heading text-[clamp(1.4rem,1.1rem+1.2vw,2.2rem)] font-semibold leading-snug text-white">{company.mission}</p>
            </div>
            <div className="reveal">
              <p className="data-label">Vision</p>
              <p className="mt-5 font-heading text-[clamp(1.4rem,1.1rem+1.2vw,2.2rem)] font-semibold leading-snug text-white">{company.vision}</p>
            </div>
          </div>
          <p className="mt-16 border-t border-white/12 pt-8 font-heading text-[clamp(1.4rem,1rem+1.6vw,2.6rem)] font-semibold tracking-tight">
            <span className="text-white">Digitalize.</span> <span className="text-[#8dbaff]">Communicate.</span> <span className="text-[#62dcd4]">Innovate.</span>
          </p>
        </div>
      </section>

      <section aria-labelledby="journey-heading" className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-4 !text-[color:var(--gold-text)]">Recognition</p>
            <h2 id="journey-heading" className="t-h1">An Internationally Recognized Innovation Journey</h2>
            <p className="t-lead mt-6">
              MeteoFlow began as a student innovation at Kwame Nkrumah University of Science and Technology, created in response to a Meteorological
              Innovation Challenge set by the Ghana Meteorological Agency with the Danish Meteorological Institute and the Embassy of Denmark in Ghana. In
              November 2026, in Copenhagen, it won that challenge in a field of university teams from four countries.
            </p>
            <Link href={RECOGNITION_ARTICLE} className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-link hover:underline underline-offset-4">
              Read the full story <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <div className="reveal">
          <MediaFigure photo={getPhoto("ngda-team-ghana")} ratio="4 / 3" sizes="(min-width: 1024px) 42vw, 92vw" />
          <ol className="mt-8">
            {awards.map((a, i) => (
              <li key={a.id} className="border-t border-[color:var(--gold)]/40 py-6 last:border-b">
                <span className="font-heading text-sm font-semibold text-gold-accent">0{i + 1}</span>
                <h3 className="mt-1 t-h3">{a.title}</h3>
                <p className="mt-1 text-muted">{a.competition}</p>
                <p className="data-label mt-2">{a.context}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="engagement-heading" className="deep-section relative overflow-hidden">
        <div className="container-site section relative">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <div className="reveal">
              <p className="eyebrow mb-4">Institutional engagement · Accra</p>
              <h2 id="engagement-heading" className="t-h1">Connecting international innovation with local relevance.</h2>
              <p className="t-lead mt-6">
                At the Ghana Meteorological Agency&apos;s 1st Annual General Meeting in Accra, MeteoFlow team members met Hon. Samuel Nartey George,
                Minister for Communication, Digital Technology and Innovations, and presented the innovation to the Ambassador of Denmark to Ghana —
                returning the work to the institutions behind the challenge that inspired it.
              </p>
              <p className="mt-4 text-sm text-muted">Meetings and conversations — not a partnership or endorsement.</p>
              <Link href="/news/meteoflow-presents-to-danish-ambassador-gmet-agm" className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-link hover:underline underline-offset-4">
                Read the Accra story <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
            <div className="reveal grid grid-cols-2 gap-4 sm:gap-6">
              <VideoFigure video={getVideo("agm-minister")} ratio="9 / 15" />
              <div className="space-y-4 pt-10 sm:space-y-6 sm:pt-16">
                <VideoFigure video={getVideo("agm-ambassador")} ratio="4 / 5" />
                <MediaFigure photo={getPhoto("agm-stage")} ratio="3 / 4" sizes="(min-width: 1024px) 24vw, 45vw" caption={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="section-cloud section">
        <div className="container-site">
          <p className="eyebrow mb-4">Core values</p>
          <h2 id="values-heading" className="t-h1 mb-12">What guides our work.</h2>
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.name} className="border-t border-hairline py-6">
                <p className="data-label">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg">{v.name}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="coverage-heading" className="section">
        <div className="container-site"><InstitutionalCoverage /></div>
      </section>

      <CtaBand
        title="Built for collaboration. Committed for the long term."
        text="We aspire to be a trusted technology partner wherever weather and climate challenges are shared."
        primary={{ label: "Partner With Us", href: "/partnerships" }}
        secondary={{ label: "Start a Conversation", href: "/contact" }}
      />
    </>
  );
}
