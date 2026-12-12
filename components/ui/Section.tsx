import type { ReactNode } from "react";

export function Section({
  children,
  id,
  tone = "default",
  tight = false,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  id?: string;
  tone?: "default" | "alt" | "deep";
  tight?: boolean;
  className?: string;
  labelledBy?: string;
}) {
  const toneClass = tone === "alt" ? "bg-panel-2/60" : tone === "deep" ? "deep-section" : "";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tight ? "section-tight" : "section"} ${toneClass} ${className}`}>
      <div className="container-site">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
}) {
  const center = align === "center";
  return (
    <div className={`mb-10 md:mb-14 ${center ? "mx-auto text-center max-w-3xl" : "max-w-3xl"}`}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <Tag id={id} className="t-h2">
        {title}
      </Tag>
      {lead ? <p className={`t-lead mt-5 ${center ? "mx-auto" : ""}`}>{lead}</p> : null}
    </div>
  );
}
