import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background,color,box-shadow,transform] duration-200 min-h-12 px-6 text-[0.95rem] whitespace-nowrap focus-visible:outline-offset-4 disabled:opacity-60 disabled:cursor-not-allowed";
const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow)] hover:-translate-y-px",
  secondary: "border border-[rgba(var(--ink-rgb),0.2)] text-ink hover:border-accent hover:text-link bg-transparent",
  ghost: "text-link hover:underline underline-offset-4 px-0 min-h-11",
  light: "bg-white text-[#0b1220] hover:bg-[#eef3ff] shadow-[var(--shadow-sm)]",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
  ...rest
}: { href: string; children: ReactNode; variant?: Variant; arrow?: boolean; className?: string; "data-analytics"?: string }) {
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow ? <ArrowRight aria-hidden="true" size={18} /> : null}
    </Link>
  );
}
