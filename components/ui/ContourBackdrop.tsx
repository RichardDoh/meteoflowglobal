/**
 * Decorative isobar-style contour lines — an atmospheric motif drawn in SVG
 * (no imagery, a few hundred bytes). Purely decorative.
 */
export function ContourBackdrop({ className = "" }: { className?: string }) {
  const paths = Array.from({ length: 7 }, (_, i) => {
    const r = 120 + i * 70;
    return `M ${1100 - r} 0 C ${1100 - r} ${r * 0.9}, ${1100 + r * 0.2} ${r * 1.25}, 1440 ${r * 1.05}`;
  });
  return (
    <svg aria-hidden="true" focusable="false" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} viewBox="0 0 1440 640" preserveAspectRatio="xMaxYMin slice">
      <defs>
        <linearGradient id="contour-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-1)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--brand-2)" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="contour-glow" cx="85%" cy="10%" r="60%">
          <stop offset="0" stopColor="var(--brand-1)" stopOpacity="0.16" />
          <stop offset="1" stopColor="var(--brand-1)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="640" fill="url(#contour-glow)" />
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="url(#contour-g)" strokeWidth="1" opacity={0.5 - i * 0.05} />
      ))}
    </svg>
  );
}
