import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { ContourBackdrop } from "@/components/ui/ContourBackdrop";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  actions,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-hairline">
      <ContourBackdrop />
      <div className="container-site relative pb-16 pt-10 md:pb-24 md:pt-14">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]" : ""}>
          <div className="max-w-3xl">
            <p className="eyebrow mb-5">{eyebrow}</p>
            <h1 className="t-h1">{title}</h1>
            {lead ? <p className="t-lead mt-6 max-w-2xl">{lead}</p> : null}
            {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          {aside ? <div>{aside}</div> : null}
        </div>
      </div>
    </header>
  );
}
