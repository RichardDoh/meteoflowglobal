/**
 * Deterministic generative geometry for MeteoFlow's atmospheric artwork.
 * Pure functions (no DOM), so they run in server components and build scripts.
 * All output is original artwork; nothing here represents real data.
 */

/** Seeded PRNG. */
export function prng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 2D gradient (Perlin-style) noise in [-1, 1]. */
export function noise2D(seed = 1) {
  const r = prng(seed);
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j]!, p[i]!]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]!;
  const grad = (h: number, x: number, y: number) => { const g = h & 7; const u = g < 4 ? x : y; const v = g < 4 ? y : x; return ((g & 1) ? -u : u) + ((g & 2) ? -2 * v : 2 * v); };
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a: number, b: number, t: number) => a + t * (b - a);
  return (x: number, y: number) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
    x -= Math.floor(x); y -= Math.floor(y);
    const u = fade(x), v = fade(y);
    const a = perm[X]! + Y, b = perm[X + 1]! + Y;
    return lerp(lerp(grad(perm[a]!, x, y), grad(perm[b]!, x - 1, y), u), lerp(grad(perm[a + 1]!, x, y - 1), grad(perm[b + 1]!, x - 1, y - 1), u), v) * 0.5;
  };
}

export function fbm2(n: (x: number, y: number) => number, x: number, y: number, oct = 4) {
  let f = 0, a = 0.5;
  for (let i = 0; i < oct; i++) { f += a * n(x, y); x *= 2.02; y *= 2.02; a *= 0.5; }
  return f;
}

const r1 = (v: number) => Math.round(v);

/** Terrain ridgelines ("digital elevation model" seen in perspective). Returns SVG path strings, back to front. */
export function ridgeLines({ width, height, lines = 28, points = 90, seed = 3 }: { width: number; height: number; lines?: number; points?: number; seed?: number }) {
  const n = noise2D(seed);
  const out: { d: string; depth: number }[] = [];
  for (let i = 0; i < lines; i++) {
    const depth = i / (lines - 1); // 0 = far, 1 = near
    const y0 = height * (0.18 + depth * 0.78);
    const amp = height * (0.05 + depth * 0.2);
    const pts: string[] = [];
    for (let k = 0; k <= points; k++) {
      const t = k / points;
      const x = t * width;
      const env = Math.sin(Math.PI * t) ** 1.4;
      const h = Math.max(0, fbm2(n, t * 3.2 + 10, depth * 2.4, 4) + 0.18) * env;
      pts.push(`${k ? "L" : "M"}${r1(x)} ${r1(y0 - h * amp * 2.4)}`);
    }
    out.push({ d: pts.join(""), depth });
  }
  return out;
}

/** Streamlines of an idealised atmospheric flow across a rectangle (meanders and vortices). */
export function streamlines({ width, height, count = 70, steps = 120, seed = 11 }: { width: number; height: number; count?: number; steps?: number; seed?: number }) {
  const r = prng(seed);
  const n = noise2D(seed + 1);
  const field = (x: number, y: number) => {
    const nx = x / width, ny = y / height;
    const band = Math.sin(ny * Math.PI * 2.2);
    const a = band * 0.55 + fbm2(n, nx * 2.4, ny * 2.4, 3) * 2.2;
    return [Math.cos(a), Math.sin(a) * 0.55];
  };
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    let x = r() * width * 0.2 - width * 0.1, y = r() * height;
    const pts: string[] = [`M${r1(x)} ${r1(y)}`];
    for (let s = 0; s < steps; s++) {
      const [u, v] = field(x, y);
      x += u! * (width / steps) * 1.4; y += v! * (width / steps) * 1.4;
      if (x > width * 1.05 || y < -20 || y > height + 20) break;
      if (s % 2 === 1) pts.push(`L${r1(x)} ${r1(y)}`);
    }
    if (pts.length > 8) out.push(pts.join(""));
  }
  return out;
}

/** Topographic contour lines (marching squares) joined into one path per level. */
export function contours({ width, height, cols = 96, rows = 54, levels = 9, seed = 5, scale = 2.6 }: { width: number; height: number; cols?: number; rows?: number; levels?: number; seed?: number; scale?: number }) {
  const n = noise2D(seed);
  const v: number[][] = [];
  for (let j = 0; j <= rows; j++) { v.push([]); for (let i = 0; i <= cols; i++) v[j]!.push(fbm2(n, (i / cols) * scale * (width / height), (j / rows) * scale, 4)); }
  const dx = width / cols, dy = height / rows;
  const paths: string[] = [];
  for (let l = 1; l <= levels; l++) {
    const iso = -0.45 + (0.9 * l) / (levels + 1);
    const seg: string[] = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const a = v[j]![i]!, b = v[j]![i + 1]!, c = v[j + 1]![i + 1]!, d = v[j + 1]![i]!;
      const idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (c > iso ? 2 : 0) | (d > iso ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const x = i * dx, y = j * dy;
      const t = (p: number, q: number) => (iso - p) / (q - p);
      const top = [x + dx * t(a, b), y], right = [x + dx, y + dy * t(b, c)], bottom = [x + dx * t(d, c), y + dy], left = [x, y + dy * t(a, d)];
      const L = (p: number[], q: number[]) => seg.push(`M${r1(p[0]!)} ${r1(p[1]!)}L${r1(q[0]!)} ${r1(q[1]!)}`);
      switch (idx) {
        case 1: case 14: L(left, bottom); break;
        case 2: case 13: L(bottom, right); break;
        case 3: case 12: L(left, right); break;
        case 4: case 11: L(top, right); break;
        case 5: L(left, top); L(bottom, right); break;
        case 6: case 9: L(top, bottom); break;
        case 7: case 8: L(left, top); break;
        case 10: L(top, right); L(left, bottom); break;
      }
    }
    paths.push(seg.join(""));
  }
  return paths;
}
