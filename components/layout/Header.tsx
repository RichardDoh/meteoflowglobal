"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ThemeSelector } from "@/components/layout/ThemeSelector";
import { buttonClass } from "@/components/ui/Button";
import { primaryNav } from "@/config/navigation";
import { track } from "@/lib/analytics/track";

/** Pages whose hero is a dark atmospheric visual: the header floats transparently over it. */
const OVERLAY_PAGES = ["/", "/about", "/services", "/partnerships"];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const overlay = OVERLAY_PAGES.includes(pathname) && !scrolled && !mobileOpen;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[border-color,box-shadow,background] duration-300 ${overlay ? "header-overlay" : ""}`}
      style={{
        background: overlay ? "transparent" : "var(--vibrancy)",
        backdropFilter: "var(--vibrancy-blur)",
        WebkitBackdropFilter: "var(--vibrancy-blur)",
        borderColor: scrolled ? "var(--hairline)" : "transparent",
        boxShadow: scrolled ? "var(--shadow-sm)" : "none",
      }}
    >
      <div className="container-site flex h-[76px] items-center justify-between gap-4">
        <Link href="/" aria-label="MeteoFlow home" className="shrink-0 rounded-md">
          <Logo height={28} priority />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 font-heading text-[0.94rem] font-medium transition-colors hover:text-link ${active ? "text-link" : "text-text"}`}
                  >
                    {item.label}
                    {active ? <span aria-hidden="true" className="absolute inset-x-3.5 bottom-1.5 h-0.5 rounded-full" style={{ background: "var(--brand-gradient)" }} /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden xl:block"><ThemeSelector /></span>
          <span className="hidden sm:block">
            <Link href="/partnerships" className={buttonClass("primary", "!min-h-11 !px-5")} onClick={() => track("Partner CTA", { location: "header" })}>
              Partner With Us
            </Link>
          </span>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-hairline lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!mobileOpen} className="lg:hidden">
        <nav aria-label="Mobile" className="container-site max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-hairline bg-bg pb-10 pt-4">
          <ul className="divide-y divide-[color:var(--hairline)]">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`flex min-h-14 items-center font-heading text-lg font-semibold ${isActive(pathname, item.href) ? "text-link" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link href="/partnerships" className={buttonClass("primary")} onClick={() => track("Partner CTA", { location: "mobile-menu" })}>Partner With Us</Link>
            <ThemeSelector />
          </div>
        </nav>
      </div>
    </header>
  );
}
