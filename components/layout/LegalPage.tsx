import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";

export function LegalPage({ title, eyebrow, path, updated, children, draft = false }: { title: string; eyebrow: string; path: string; updated: string; children: ReactNode; draft?: boolean }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} crumbs={[{ label: title, href: path }]} lead={<>Last updated: <time dateTime={updated}>{new Date(updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time></>} />
      <div className="container-site section-tight">
        {draft ? (
          <p role="note" className="mb-10 max-w-3xl rounded-xl border border-[color:var(--warn-text)]/40 bg-[color:var(--warn-text)]/8 p-4 text-sm font-medium text-ink">
            This document is a draft prepared for company and legal review. It will be finalised before the website is formally launched.
          </p>
        ) : null}
        <div className="article-body prose-measure">{children}</div>
      </div>
    </>
  );
}
