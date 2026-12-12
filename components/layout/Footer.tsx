import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ThemeSelector } from "@/components/layout/ThemeSelector";
import { company } from "@/config/company";
import { footerNav } from "@/config/navigation";

export function Footer() {
  const year = new Date().getFullYear();
  const hasContact = company.publicEmail || company.publicPhone || company.postalAddress;
  return (
    <footer className="border-t border-hairline bg-panel-2/50" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Site footer</h2>
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo height={30} />
            <p className="mt-6 font-heading text-lg font-semibold text-ink">{company.philosophy}</p>
            <p className="mt-3 text-muted">{company.description}</p>
            <p className="mt-4 text-sm font-medium text-text">{company.statement}</p>
            {hasContact ? (
              <address className="mt-6 space-y-1 text-sm not-italic text-muted">
                {company.publicEmail ? <p><a className="hover:text-link" href={`mailto:${company.publicEmail}`}>{company.publicEmail}</a></p> : null}
                {company.publicPhone ? <p><a className="hover:text-link" href={`tel:${company.publicPhone.replace(/\s/g, "")}`}>{company.publicPhone}</a></p> : null}
                {company.postalAddress ? <p>{company.postalAddress}</p> : null}
              </address>
            ) : null}
            {company.socialProfiles.length ? (
              <ul className="mt-6 flex gap-4 text-sm">
                {company.socialProfiles.map((s) => (
                  <li key={s.href}><a href={s.href} rel="noopener noreferrer" target="_blank" className="text-muted hover:text-link">{s.label}</a></li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {Object.entries(footerNav).map(([group, links]) => (
              <nav key={group} aria-label={`${group} links`}>
                <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-ink">{group}</h3>
                <ul className="mt-4 space-y-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex min-h-10 items-center text-[0.94rem] text-muted hover:text-link">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-5 border-t border-hairline pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© {year} {company.legalEntityName ?? company.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li><Link href="/privacy" className="hover:text-link">Privacy policy</Link></li>
              <li><Link href="/terms" className="hover:text-link">Terms of use</Link></li>
              <li><Link href="/accessibility" className="hover:text-link">Accessibility</Link></li>
            </ul>
            <ThemeSelector />
          </div>
        </div>
      </div>
    </footer>
  );
}
