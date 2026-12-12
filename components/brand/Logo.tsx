import Image from "next/image";

/** Natural size of the original artwork — never stretched or redrawn. */
const LOGO_W = 560;
const LOGO_H = 95;
const MARK_W = 161;
const MARK_H = 95;

/**
 * The official MeteoFlow logo. Black wordmark on the light theme, white
 * wordmark on the dark theme (and on deep signature sections). The theme
 * chooses the file through CSS, so switching needs no re-render.
 */
export function Logo({ height = 30, priority = false, className = "" }: { height?: number; priority?: boolean; className?: string }) {
  const width = Math.round((height * LOGO_W) / LOGO_H);
  return (
    <span className={`inline-flex shrink-0 ${className}`} style={{ width, height }}>
      <Image className="mf-logo-light" src="/brand/meteoflow-logo.png" alt="MeteoFlow" width={width} height={height} priority={priority} unoptimized />
      <Image className="mf-logo-dark" src="/brand/meteoflow-logo-dark.png" alt="MeteoFlow" width={width} height={height} priority={priority} unoptimized />
    </span>
  );
}

/** The standalone blue mark for compact placements. Decorative by default. */
export function Mark({ size = 28, label }: { size?: number; label?: string }) {
  const width = Math.round((size * MARK_W) / MARK_H);
  return <Image src="/brand/meteoflow-mark.png" alt={label ?? ""} aria-hidden={label ? undefined : true} width={width} height={size} unoptimized />;
}
