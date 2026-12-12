import { Plus } from "lucide-react";
import type { Faq } from "@/config/services";

/** Accessible accordion built on native <details>/<summary>. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-[color:var(--hairline)] border-y border-hairline">
      {items.map((f) => (
        <details key={f.q} className="faq group py-1">
          <summary className="flex min-h-14 items-center justify-between gap-6 py-4 font-heading text-lg font-semibold text-ink">
            <span>{f.q}</span>
            <Plus aria-hidden="true" className="faq-icon shrink-0 text-link transition-transform" size={22} />
          </summary>
          <p className="prose-measure pb-6 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
