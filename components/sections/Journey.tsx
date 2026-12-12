import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediaFigure, VideoFigure } from "@/components/media/MediaFigure";
import { getPhoto, getVideo, ENGAGEMENTS } from "@/config/media";

const CHAPTERS = [
  {
    engagement: "dts" as const,
    media: { kind: "photo" as const, id: "dts-entrance" },
    heading: "Global technology engagement",
    text: "Joining the international technology and innovation community at Digital Tech Summit 2026.",
    href: "/news/dual-recognition-digital-tech-summit-2026-copenhagen",
    link: "Copenhagen story",
  },
  {
    engagement: "ngda" as const,
    media: { kind: "photo" as const, id: "ngda-national-winner" },
    heading: "International recognition",
    text: "Challenge Winner and National Winner at Next Generation Digital Action 2026.",
    href: "/news/dual-recognition-digital-tech-summit-2026-copenhagen",
    link: "Read about the awards",
  },
  {
    engagement: "gmet-agm" as const,
    media: { kind: "video" as const, id: "agm-minister" },
    heading: "Institutional engagement",
    text: "Meeting Hon. Samuel Nartey George and presenting to the Ambassador of Denmark at GMet's 1st Annual General Meeting.",
    href: "/news/meteoflow-presents-to-danish-ambassador-gmet-agm",
    link: "Read the Accra story",
  },
];

/** Three-chapter journey: from international recognition to institutional relevance. */
export function Journey({ headingId = "journey-heading" }: { headingId?: string }) {
  return (
    <section aria-labelledby={headingId} className="section-cloud relative overflow-hidden">
      <div aria-hidden="true" className="contour-texture pointer-events-none absolute inset-0" />
      <div className="container-site section relative">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">Our journey · November 2026</p>
            <h2 id={headingId} className="t-h1">From Copenhagen to Accra.</h2>
          </div>
          <p className="t-lead lg:pb-2">From an international stage to the institutions behind the challenge — in three moments.</p>
        </div>
        <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-[linear-gradient(90deg,var(--brand-1),var(--atmo-cyan),var(--gold))] md:block" />
          {CHAPTERS.map((c, i) => {
            const e = ENGAGEMENTS[c.engagement];
            return (
              <li key={c.heading} className="reveal relative md:pt-10">
                <span aria-hidden="true" className="absolute left-0 top-0 hidden h-[15px] w-[15px] rounded-full border-2 border-[color:var(--brand-1)] bg-bg md:block" />
                <p className="data-label">{String(i + 1).padStart(2, "0")} · {e.date} · {e.location}</p>
                <h3 className="mt-2 t-h3">{c.heading}</h3>
                <div className="mt-5">
                  {c.media.kind === "photo" ? (
                    <MediaFigure photo={getPhoto(c.media.id)} ratio="4 / 5" sizes="(min-width: 768px) 30vw, 92vw" caption={false} />
                  ) : (
                    <VideoFigure video={getVideo(c.media.id)} ratio="4 / 5" caption={false} />
                  )}
                </div>
                <p className="mt-5 font-medium text-ink">{e.name}</p>
                <p className="mt-1 text-muted">{c.text}</p>
                <Link href={c.href} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-link hover:underline underline-offset-4">
                  {c.link} <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
