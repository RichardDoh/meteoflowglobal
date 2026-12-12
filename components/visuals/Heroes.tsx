import { getImageProps } from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { EarthCanvas } from "@/components/visuals/EarthCanvas";

/** Art-directed poster: each device downloads exactly one image (it is the LCP). */
function HeroPoster() {
  const common = { alt: "", fill: true, sizes: "100vw", quality: 70 } as const;
  const desktop = getImageProps({ ...common, src: "/visuals/hero-desktop.webp" }).props;
  const { srcSet: mobileSet, ...mobile } = getImageProps({ ...common, src: "/visuals/hero-mobile.webp", sizes: "(max-width: 767px) 80vw, 100vw" }).props;
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
      <img {...mobile} srcSet={mobileSet} loading="eager" fetchPriority="high" alt="" className="object-cover object-bottom md:object-right" />
    </picture>
  );
}

/** Home: cinematic live Earth with the poster as instant first paint. */
export function AtmosphericHero({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="hero-heading" className="deep-section relative -mt-[76px] flex min-h-[100svh] flex-col overflow-hidden md:min-h-[min(100svh,1080px)]">
      <HeroPoster />
      <EarthCanvas />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,22,34,0.92)_0%,rgba(6,22,34,0.55)_45%,rgba(6,22,34,0.05)_75%)] md:bg-[linear-gradient(90deg,rgba(6,22,34,0.96)_0%,rgba(6,22,34,0.78)_32%,rgba(6,22,34,0)_62%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#061622] to-transparent" />
      <div className="container-site relative z-10 flex flex-1 flex-col justify-center pb-28 pt-[calc(76px+3rem)] md:pb-24">{children}</div>
      <p className="data-label absolute bottom-7 left-4 z-10 max-w-[55%] !text-[0.6rem] sm:left-8">
        <span className="sm:hidden">Illustrative visualization</span>
        <span className="hidden sm:inline">Illustrative atmospheric visualization · not live weather data · coastlines: Natural Earth</span>
      </p>
    </section>
  );
}

/** Interior pages: immersive dark hero with a page-specific visual layer. */
export function ImmersiveHero({
  eyebrow,
  title,
  lead,
  crumbs,
  actions,
  visual,
  meta,
  tall = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: Crumb[];
  actions?: ReactNode;
  visual: ReactNode;
  meta?: ReactNode;
  tall?: boolean;
}) {
  return (
    <header className={`deep-section relative -mt-[76px] flex flex-col overflow-hidden ${tall ? "min-h-[86svh]" : "min-h-[68svh]"}`}>
      {visual}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(6,22,34,0.94)_0%,rgba(6,22,34,0.6)_45%,rgba(6,22,34,0.1)_80%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#061622] to-transparent" />
      <div className="container-site relative z-10 flex flex-1 flex-col justify-end pb-16 pt-[calc(76px+2.5rem)] md:pb-24">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="t-display max-w-4xl">{title}</h1>
        {lead ? <p className="t-lead mt-6 max-w-2xl">{lead}</p> : null}
        {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
        {meta ? <div className="mt-10">{meta}</div> : null}
      </div>
    </header>
  );
}

/** Light-theme-aware editorial hero (News, Contact): cloud gradient with contours. */
export function EditorialHero({ eyebrow, title, lead, crumbs, aside }: { eyebrow: string; title: ReactNode; lead?: ReactNode; crumbs: Crumb[]; aside?: ReactNode }) {
  return (
    <header className="section-cloud relative overflow-hidden border-b border-hairline">
      <div aria-hidden="true" className="contour-texture pointer-events-none absolute inset-0 opacity-90" />
      <div className="container-site relative grid gap-10 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="t-display">{title}</h1>
          {lead ? <p className="t-lead mt-6 max-w-2xl">{lead}</p> : null}
        </div>
        {aside ? <div>{aside}</div> : null}
      </div>
    </header>
  );
}
