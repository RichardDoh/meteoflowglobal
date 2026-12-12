import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteUrl } from "@/config/company";
import { JsonLd } from "@/components/ui/JsonLd";

export interface Crumb { label: string; href: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="font-medium text-text">{c.label}</span>
                ) : (
                  <>
                    <Link href={c.href} className="hover:text-link underline-offset-4 hover:underline">{c.label}</Link>
                    <ChevronRight aria-hidden="true" size={14} />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${siteUrl()}${c.href === "/" ? "" : c.href}` })),
        }}
      />
    </>
  );
}
