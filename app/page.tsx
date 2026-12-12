import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { AtmosphericHero } from "@/components/visuals/Heroes";
import { ServiceArt } from "@/components/visuals/Atmosphere";
import { EditorialAwardShowcase } from "@/components/sections/Recognition";
import { Journey } from "@/components/sections/Journey";
import { NewsCard } from "@/components/sections/NewsCard";
import { services } from "@/config/services";
import { company } from "@/config/company";
import { features } from "@/config/features";
import { visibleArticles } from "@/content/news";
import { pageMetadata } from "@/lib/utilities/seo";

export const metadata = {
  ...pageMetadata({
    title: "Award-Winning Weather & Climate Technology Innovation",
    description:
      "MeteoFlow is an internationally recognized weather and climate technology initiative: meteorological digital transformation, inclusive multilingual weather communication and custom technology solutions.",
    path: "/",
  }),
  title: { absolute: `${company.name} — ${company.headline}` },
};

const COLLABORATORS = ["Meteorological institutions", "Technology organisations", "Governments & public institutions", "Development agencies", "Research institutions", "Strategic investors"];

export default function HomePage() {
  // Newest first on the homepage: the awards story is already told in the recognition section above,
  // so it appears here as a compact link rather than repeating its photograph.
  const latest = [...visibleArticles(features.showDraftContent)].sort((x, y) => y.publishedAt.localeCompare(x.publishedAt)).slice(0, 3);
  const [lead, ...rest] = latest;

  return (
    <>
      {/* 1 — Hero */}
      <AtmosphericHero>
        <div className="max-w-2xl">
          <p className="eyebrow mb-6 !text-[#d9bb85]">{company.recognition}</p>
          <h1 id="hero-heading" className="font-heading text-[clamp(2.7rem,1.6rem+5vw,5.6rem)] font-bold leading-[1.0] tracking-[-0.035em] text-white">
            Empowering Weather.
            <br />
            <span className="bg-[linear-gradient(100deg,#8dbaff_0%,#62dcd4_70%)] bg-clip-text text-transparent">Connecting the World.</span>
          </h1>
          <p className="mt-7 max-w-lg text-[clamp(1.05rem,1rem+0.4vw,1.3rem)] leading-relaxed text-[#cfe0ea]">
            Advancing weather and climate technology for a more connected and resilient world.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/partnerships" variant="light" arrow>Partner With Us</ButtonLink>
            <ButtonLink href="/services" variant="secondary" className="!border-white/30 !text-white hover:!border-white">Explore Our Services</ButtonLink>
          </div>
        </div>
      </AtmosphericHero>

      {/* 2 — International recognition */}
      <EditorialAwardShowcase />

      {/* 2b — Journey: international recognition → institutional engagement (authentic media) */}
      <Journey />

      {/* 3 — Who we are */}
      <section aria-labelledby="who-heading" className="relative overflow-hidden">
        <div className="container-site section relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-4">Who we are</p>
            <h2 id="who-heading" className="t-h1">Strengthening the Global Weather Ecosystem</h2>
          </div>
          <div className="reveal space-y-6 lg:pt-16">
            <p className="font-heading text-[clamp(1.25rem,1.05rem+0.8vw,1.7rem)] font-medium leading-snug text-ink">{company.description}</p>
            <p className="text-[1.05rem] text-muted">
              A complementary technology partner: forecasts and warnings remain with the institutions entrusted with them — we strengthen the systems and
              channels that carry their work further.
            </p>
            <Link href="/about" className="inline-flex min-h-11 items-center gap-2 font-semibold text-link hover:underline underline-offset-4">
              About MeteoFlow <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4 — Services: three distinct visual narratives */}
      <section aria-labelledby="services-heading" className="section">
        <div className="container-site">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4">Our services</p>
              <h2 id="services-heading" className="t-h1">Three services. One shared purpose.</h2>
            </div>
            <p className="max-w-sm font-heading text-lg font-semibold text-ink">{company.philosophy}</p>
          </div>
          <ul className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {services.map((s) => (
              <li key={s.slug} className="reveal group relative">
                <div className="deep-section relative aspect-[16/10] overflow-hidden rounded-[22px]">
                  <ServiceArt kind={s.slug} className="absolute inset-0 h-full w-full p-4 transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <p className="data-label mt-6">Service {s.number}</p>
                <h3 className="mt-2 t-h3">{s.name}</h3>
                <p className="mt-2 text-muted">{s.tagline}</p>
                <Link href={`/services#${s.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-link after:absolute after:inset-0 after:content-['']">
                  Discover<span className="sr-only"> {s.name}</span> <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 — Global collaboration and investment */}
      <section aria-labelledby="collab-heading" className="deep-section relative overflow-hidden">
        <Image src="/visuals/partnerships-network.webp" alt="" fill quality={65} sizes="(max-width: 767px) 70vw, 100vw" className="object-cover object-right opacity-80" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,22,34,0.97)_10%,rgba(6,22,34,0.75)_45%,rgba(6,22,34,0.15)_85%)]" />
        <div className="container-site relative py-24 md:py-36">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Global collaboration & investment</p>
            <h2 id="collab-heading" className="t-h1">Global Challenges. Collaborative Solutions.</h2>
            <p className="t-lead mt-6">Weather crosses every border. We seek partners and investors committed to making trusted weather intelligence accessible.</p>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2" aria-label="Who we want to work with">
              {COLLABORATORS.map((c) => <li key={c} className="data-label !text-[#cfe0ea]">{c}</li>)}
            </ul>
            <p className="mt-6 text-sm text-muted">Collaborations we are pursuing — partners are announced only once agreed.</p>
            <div className="mt-9"><ButtonLink href="/partnerships" variant="light" arrow>Partnership & investment</ButtonLink></div>
          </div>
        </div>
      </section>

      {/* 6 — Latest news */}
      {lead ? (
        <section aria-labelledby="news-heading" className="section">
          <div className="container-site">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-3">News & media</p>
                <h2 id="news-heading" className="t-h1">Latest news</h2>
              </div>
              <Link href="/news" className="inline-flex min-h-11 items-center gap-2 font-semibold text-link hover:underline underline-offset-4">
                View All News <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
            <NewsCard article={lead} featured />
            {rest.length ? (
              <ul className="rule-list mt-14">
                {rest.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/news/${a.slug}`} className="group grid gap-2 py-6 sm:grid-cols-[11rem_1fr_auto] sm:items-center sm:gap-8">
                      <span className="data-label">{a.category}</span>
                      <span className="font-heading text-lg font-semibold text-ink group-hover:text-link">{a.title}</span>
                      <ArrowRight aria-hidden="true" size={18} className="hidden text-link transition-transform group-hover:translate-x-1 sm:block" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* 7 — Closing call to action */}
      <CtaBand
        title="Together, Let's Shape the Future of Weather Technology."
        text="International organisations, strategic partners and investors — let's start a conversation."
        primary={{ label: "Start a Conversation", href: "/contact" }}
        secondary={{ label: "Partner With Us", href: "/partnerships" }}
      />
    </>
  );
}
