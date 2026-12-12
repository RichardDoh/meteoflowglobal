import { ExternalLink } from "lucide-react";
import { formatDate, type SourceRef } from "@/content/news";

export function SourceList({ sources }: { sources: SourceRef[] }) {
  return (
    <ul className="divide-y divide-[color:var(--hairline)] rounded-[var(--radius-lg)] border border-hairline bg-panel">
      {sources.map((s) => (
        <li key={s.url} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-link">{s.type}</p>
            <p className="mt-1 font-heading font-semibold text-ink">{s.organisation}</p>
            <p className="text-sm text-muted">
              {s.title}
              {s.publishedAt ? <> · <time dateTime={s.publishedAt}>{formatDate(s.publishedAt)}</time></> : null}
            </p>
          </div>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-link hover:underline underline-offset-4">
            Read original <ExternalLink aria-hidden="true" size={15} /><span className="sr-only"> at {s.organisation} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
