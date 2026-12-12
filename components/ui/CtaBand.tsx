import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { StreamlineBackdrop } from "@/components/visuals/Atmosphere";

/** Atmospheric closing call to action: wind streamlines flowing behind the invitation. */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
  id = "cta-heading",
}: {
  title: ReactNode;
  text?: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  id?: string;
}) {
  return (
    <section aria-labelledby={id} className="deep-section relative overflow-hidden">
      <StreamlineBackdrop className="opacity-70" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(700px_380px_at_20%_50%,rgba(6,22,34,0.9),transparent)]" />
      <div className="container-site relative py-24 md:py-32">
        <div className="max-w-2xl">
          <h2 id={id} className="t-h1">{title}</h2>
          {text ? <p className="t-lead mt-6">{text}</p> : null}
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={primary.href} variant="light" arrow>{primary.label}</ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="secondary" className="!border-white/30 !text-white hover:!border-white">{secondary.label}</ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
