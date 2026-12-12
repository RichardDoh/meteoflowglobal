import { contours, ridgeLines, streamlines, prng } from "@/lib/visuals/generative";

/**
 * Original generative atmospheric artwork (server-rendered SVG, no client JS).
 * Every visual is illustrative and decorative.
 */

/** Wind streamlines across a full-bleed band — the Services signature. */
export function StreamlineField({ className = "", seed = 11, color = "#62dcd4" }: { className?: string; seed?: number; color?: string }) {
  const W = 1600, H = 900;
  const lines = streamlines({ width: W, height: H, count: 64, steps: 110, seed });
  return (
    <svg aria-hidden="true" focusable="false" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={`absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <linearGradient id={`sf-${seed}`} x1="0" x2="1">
          <stop offset="0" stopColor={color} stopOpacity="0" />
          <stop offset="0.35" stopColor={color} stopOpacity="0.55" />
          <stop offset="1" stopColor="#6ba4f8" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#sf-${seed})`} strokeWidth="1" strokeLinecap="round">
        {lines.map((d, i) => <path key={i} d={d} strokeOpacity={0.35 + (i % 4) * 0.14} strokeWidth={i % 5 === 0 ? 1.8 : 1} />)}
      </g>

    </svg>
  );
}

/** Topographic contours as an absolutely-positioned texture layer. */
export function ContourLayer({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`contour-texture pointer-events-none absolute inset-0 ${className}`} />;
}

type ServiceKind = "digitalization" | "weather-communication" | "custom-solutions";

const SERVICE_FILES: Record<ServiceKind, { file: string; alt: string }> = {
  digitalization: { file: "service-digitalization", alt: "Illustration: a weather observation mast whose readings flow into a digital data grid." },
  "weather-communication": { file: "service-communication", alt: "Illustration: weather information radiating from the atmosphere to communities across an agricultural landscape." },
  "custom-solutions": { file: "service-custom-solutions", alt: "Illustration: a digital terrain model drawn as topographic ridgelines." },
};

/** Pages use the pre-rendered, cached SVG files (generated from ServiceVisual by `npm run visuals`). */
export function ServiceArt({ kind, className = "" }: { kind: ServiceKind; className?: string }) {
  const f = SERVICE_FILES[kind];
  // eslint-disable-next-line @next/next/no-img-element -- static SVG artwork, cached across pages
  return <img src={`/visuals/${f.file}.svg`} alt={f.alt} loading="lazy" decoding="async" className={className} />;
}

/** Distinct visual narrative per service (source for the generated files). */
export function ServiceVisual({ kind, className = "" }: { kind: ServiceKind; className?: string }) {
  if (kind === "digitalization") return <Infrastructure className={className} />;
  if (kind === "weather-communication") return <Communication className={className} />;
  return <Terrain className={className} />;
}

/** SERVICE 01 — Transforming meteorological infrastructure: an observation mast whose readings become a digital grid. */
function Infrastructure({ className }: { className: string }) {
  const r = prng(4);
  const cells = Array.from({ length: 9 * 7 }, (_, i) => ({ x: 360 + (i % 9) * 26, y: 70 + Math.floor(i / 9) * 26, o: 0.12 + r() * 0.55 }));
  const streams = Array.from({ length: 7 }, (_, i) => `M128 ${150 + i * 14} C 220 ${150 + i * 14}, 260 ${90 + i * 22}, 352 ${82 + i * 26}`);
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Illustration: a weather observation mast whose readings flow into a digital data grid." className={className}>
      <defs>
        <linearGradient id="inf-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="400"><stop offset="0" stopColor="#62dcd4" /><stop offset="1" stopColor="#7d8cff" /></linearGradient>
      </defs>
      {/* ground horizon */}
      <path d="M0 330 Q 320 300 640 330" fill="none" stroke="url(#inf-g)" strokeOpacity="0.35" />
      {/* observation mast */}
      <g fill="none" stroke="url(#inf-g)" strokeWidth="2.4" strokeLinecap="round" transform="translate(-20 -10) scale(1.15)">
        <path d="M110 330 L110 92" />
        <path d="M110 330 L84 330 M110 330 L136 330" />
        <path d="M110 112 L74 112 M110 112 L146 112" />
        {[74, 146].map((x) => <circle key={x} cx={x} cy={104} r={7} />)}
        <path d="M110 92 L110 78 M96 84 L128 84 L120 76" />
        {/* instrument screen (louvred box) */}
        <rect x="140" y="236" width="46" height="40" rx="3" />
        {[246, 256, 266].map((y) => <path key={y} d={`M144 ${y} L182 ${y}`} strokeOpacity="0.6" />)}
        <path d="M163 276 L163 330" />
        {/* solar panel */}
        <path d="M110 180 L72 160 L60 182 L98 202 Z" strokeOpacity="0.8" />
      </g>
      {/* readings becoming data */}
      <g fill="none" stroke="#62dcd4" strokeWidth="1.4">
        {streams.map((d, i) => <path key={i} d={d} strokeOpacity="0.25" />)}
        {streams.map((d, i) => <path key={`s${i}`} d={d} strokeDasharray="40 60" strokeOpacity="0.9" />)}
      </g>
      {cells.map((c, i) => <rect key={i} x={c.x} y={c.y} width="18" height="18" rx="3" fill="url(#inf-g)" fillOpacity={c.o} />)}
      <path d="M352 52 L600 52 M352 268 L600 268" stroke="url(#inf-g)" strokeOpacity="0.3" />
    </svg>
  );
}

/** SERVICE 02 — Connecting weather intelligence with humanity: waves reaching communities across a landscape. */
function Communication({ className }: { className: string }) {
  const fields = Array.from({ length: 11 }, (_, i) => {
    const y = 250 + i * 13;
    return `M0 ${y} C 160 ${y - 22 + i}, 320 ${y + 18 - i}, 480 ${y - 8} S 640 ${y + 6}, 680 ${y - 4}`;
  });
  const nodes = [[90, 272], [208, 300], [318, 262], [430, 312], [548, 280], [150, 338], [498, 352]];
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Illustration: weather information radiating from the atmosphere to communities across an agricultural landscape." className={className}>
      <defs>
        <radialGradient id="com-g" cx="50%" cy="20%" r="60%"><stop offset="0" stopColor="#62dcd4" stopOpacity="0.35" /><stop offset="1" stopColor="#62dcd4" stopOpacity="0" /></radialGradient>
        <linearGradient id="com-l" x1="0" x2="1"><stop offset="0" stopColor="#6ba4f8" /><stop offset="1" stopColor="#62dcd4" /></linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#com-g)" />
      {/* atmosphere source */}
      <circle cx="320" cy="78" r="6" fill="#62dcd4" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx="320" cy="78" r={34 + i * 38} fill="none" stroke="#62dcd4" strokeWidth="1.2" strokeOpacity={0.75 - i * 0.14} />
      ))}
      {/* agricultural landscape */}
      <g fill="none" stroke="url(#com-l)" strokeWidth="1.1">
        {fields.map((d, i) => <path key={i} d={d} strokeOpacity={0.2 + i * 0.05} />)}
      </g>
      {/* reached communities */}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <path d={`M320 84 Q ${(320 + x!) / 2} ${(84 + y!) / 2 - 40} ${x} ${y}`} fill="none" stroke="#62dcd4" strokeOpacity="0.28" strokeDasharray="3 6" />
          <circle cx={x} cy={y} r="11" fill="#62dcd4" fillOpacity="0.12" />
          <circle cx={x} cy={y} r="4" fill="#e8f7f6" />
        </g>
      ))}
    </svg>
  );
}

/** SERVICE 03 — Engineering the future: a digital terrain model with connected nodes. */
function Terrain({ className }: { className: string }) {
  const W = 640, H = 400;
  const ridges = ridgeLines({ width: W, height: H, lines: 26, points: 80, seed: 9 });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustration: a digital terrain model drawn as topographic ridgelines." className={className}>
      <defs>
        <linearGradient id="ter-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5568ff" /><stop offset="1" stopColor="#62dcd4" /></linearGradient>
      </defs>
      {ridges.map((r, i) => (
        <path key={i} d={r.d} fill="var(--terrain-fill, #061622)" fillOpacity="0" stroke="url(#ter-g)" strokeWidth={0.6 + r.depth * 1.1} strokeOpacity={0.25 + r.depth * 0.6} />
      ))}
      <g fill="#e8c98f">
        {[[170, 168], [330, 118], [470, 182]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.5" />)}
      </g>
      <path d="M170 168 L330 118 L470 182" fill="none" stroke="#c9a66b" strokeOpacity="0.6" strokeDasharray="4 5" />
    </svg>
  );
}

/** Very light contour accent used inside cards/aside elements. */
export function MiniContours({ className = "", seed = 2 }: { className?: string; seed?: number }) {
  const paths = contours({ width: 400, height: 240, cols: 40, rows: 24, levels: 6, seed });
  return (
    <svg aria-hidden="true" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className={`absolute inset-0 h-full w-full ${className}`}>
      <g fill="none" stroke="currentColor" strokeWidth="0.8">{paths.map((d, i) => <path key={i} d={d} />)}</g>
    </svg>
  );
}

/** Static, cached streamline backdrop (no motion) for closing CTAs and secondary sections. */
export function StreamlineBackdrop({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- decorative static SVG, cached across pages
    <img src="/visuals/streamlines.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${className}`} />
  );
}
