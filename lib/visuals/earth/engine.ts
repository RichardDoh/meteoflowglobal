/**
 * MeteoFlow "Atmospheric Intelligence" Earth engine (Three.js, WebGL2).
 *
 * Layers: stylised Earth surface (Natural Earth coastlines), graticule,
 * procedural clouds, atmospheric scattering rim, wind streamlines, stars and
 * optional connection arcs.
 *
 * IMPORTANT: everything shown is ILLUSTRATIVE. The wind field is an idealised
 * circulation pattern (trade winds, westerlies, meandering waves) and the clouds
 * are procedural noise — not observations or forecasts.
 */
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  LineBasicMaterial,
  LineSegments,
  LinearFilter,
  Mesh,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Texture,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from "three";
import { atmosphereFragment, atmosphereVertex, cloudFragment, cloudVertex, earthFragment, earthVertex } from "./shaders";

export type EarthView = "hero" | "limb" | "network" | "copenhagen";

export interface EarthOptions {
  view: EarthView;
  colorUrl: string;
  maskUrl: string;
  quality?: "high" | "low";
  /** Fixed time for deterministic renders (posters). */
  time?: number;
  animate?: boolean;
  pointer?: boolean;
  onFirstFrame?: () => void;
}

export interface EarthHandle {
  start(): void;
  stop(): void;
  resize(): void;
  renderOnce(): void;
  dispose(): void;
}

const DEG = Math.PI / 180;

/** Idealised circulation in degrees per second: easterly trades, mid-latitude westerlies, polar easterlies, travelling waves. */
function wind(latDeg: number, lonDeg: number, t: number): [number, number] {
  const lat = latDeg * DEG;
  const lon = lonDeg * DEG;
  const band = Math.abs(latDeg) < 62 ? -Math.cos(3 * lat) : -0.6;
  const wave = Math.sin(4 * lon + t * 0.05) * Math.cos(lat);
  const u = (band * 9 + 2.2 * Math.cos(2 * lat) * Math.sin(3 * lon - t * 0.03)) / Math.max(Math.cos(lat), 0.25);
  const v = 3.6 * wave * Math.sin(2 * lat) + 1.4 * Math.sin(5 * lon + 1.7) * Math.cos(lat) ** 2;
  return [u, v];
}

function toXYZ(latDeg: number, lonDeg: number, r: number, out: Vector3): Vector3 {
  // Matches three.js SphereGeometry UV layout (u=0 at lon -180).
  const phi = (90 - latDeg) * DEG;
  const theta = (lonDeg + 180) * DEG;
  out.set(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
  return out;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function createEarth(canvas: HTMLCanvasElement, opts: EarthOptions): Promise<EarthHandle> {
  const high = opts.quality !== "low";
  const renderer = new WebGLRenderer({ canvas, antialias: high, alpha: true, preserveDrawingBuffer: opts.animate === false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, high ? 1.75 : 1.25));
  renderer.setClearColor(0x000000, 0);

  const loader = new TextureLoader();
  const load = (url: string) => new Promise<Texture>((res, rej) => loader.load(url, res, undefined, rej));
  const [colorTex, maskTex] = await Promise.all([load(opts.colorUrl), load(opts.maskUrl)]);
  colorTex.colorSpace = SRGBColorSpace;
  colorTex.anisotropy = high ? 4 : 1;
  maskTex.minFilter = LinearFilter;

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 100);
  const sun = (opts.view === "limb" ? new Vector3(-0.45, 0.62, 0.35) : opts.view === "copenhagen" ? new Vector3(-0.7, 0.4, 0.6) : opts.view === "network" ? new Vector3(-0.95, 0.25, -0.15) : new Vector3(-0.55, 0.32, 0.78)).normalize();

  const world = new Group(); // receives pointer tilt
  const globe = new Group(); // rotates
  world.add(globe);
  scene.add(world);
  world.rotation.z = 23.4 * DEG * 0.35;

  const seg = opts.view === "limb" ? 256 : high ? 128 : 80;
  const earthMat = new ShaderMaterial({
    vertexShader: earthVertex,
    fragmentShader: earthFragment,
    uniforms: { uColor: { value: colorTex }, uMask: { value: maskTex }, uSun: { value: sun }, uGrid: { value: opts.view === "network" ? 1.3 : 1.0 } },
  });
  globe.add(new Mesh(new SphereGeometry(1, seg, seg / 2), earthMat));

  const cloudMat = new ShaderMaterial({
    vertexShader: cloudVertex,
    fragmentShader: cloudFragment,
    transparent: true,
    depthWrite: false,
    uniforms: { uSun: { value: sun }, uTime: { value: opts.time ?? 0 }, uOpacity: { value: opts.view === "network" ? 0.4 : 0.72 } },
  });
  const clouds = new Mesh(new SphereGeometry(1.012, seg, seg / 2), cloudMat);
  globe.add(clouds);

  const atmo = new Mesh(
    new SphereGeometry(1.14, 64, 32),
    new ShaderMaterial({
      vertexShader: atmosphereVertex,
      fragmentShader: atmosphereFragment,
      side: BackSide,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      uniforms: { uSun: { value: sun }, uStrength: { value: 1.25 } },
    }),
  );
  if (opts.view === "limb") atmo.scale.setScalar(1.035 / 1.14);
  world.add(atmo);

  // ── Wind streamlines ────────────────────────────────────────────────────
  const rand = mulberry32(20261104);
  const N = high ? 1700 : 650;
  const TRAIL = 12;
  const lat = new Float32Array(N);
  const lon = new Float32Array(N);
  const age = new Float32Array(N);
  const life = new Float32Array(N);
  const trail = new Float32Array(N * TRAIL * 3);
  const spawn = (i: number) => {
    lat[i] = Math.asin(rand() * 1.9 - 0.95) / DEG;
    lon[i] = rand() * 360 - 180;
    age[i] = 0;
    life[i] = 4 + rand() * 7;
    const v = toXYZ(lat[i]!, lon[i]!, 1.022, new Vector3());
    for (let k = 0; k < TRAIL; k++) trail.set([v.x, v.y, v.z], (i * TRAIL + k) * 3);
  };
  for (let i = 0; i < N; i++) { spawn(i); age[i] = rand() * life[i]!; }
  const segCount = N * (TRAIL - 1);
  const linePos = new Float32Array(segCount * 2 * 3);
  const lineCol = new Float32Array(segCount * 2 * 4);
  const lineGeo = new BufferGeometry();
  lineGeo.setAttribute("position", new BufferAttribute(linePos, 3));
  lineGeo.setAttribute("color", new BufferAttribute(lineCol, 4));
  const windLines = new LineSegments(lineGeo, new LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending }));
  globe.add(windLines);
  const cyan = new Color("#62dcd4");
  const tmp = new Vector3();

  const stepWind = (dt: number, t: number) => {
    for (let i = 0; i < N; i++) {
      age[i]! += dt;
      if (age[i]! > life[i]!) { spawn(i); continue; }
      const [u, v] = wind(lat[i]!, lon[i]!, t);
      lon[i] = ((lon[i]! + u * dt * 0.9 + 540) % 360) - 180;
      lat[i] = Math.max(-84, Math.min(84, lat[i]! + v * dt * 0.9));
      const base = i * TRAIL * 3;
      trail.copyWithin(base + 3, base, base + (TRAIL - 1) * 3);
      toXYZ(lat[i]!, lon[i]!, 1.022, tmp);
      trail[base] = tmp.x; trail[base + 1] = tmp.y; trail[base + 2] = tmp.z;
    }
  };

  const writeLines = () => {
    let p = 0;
    let c = 0;
    for (let i = 0; i < N; i++) {
      const fade = Math.min(1, age[i]! / 1.2, (life[i]! - age[i]!) / 1.2);
      for (let k = 0; k < TRAIL - 1; k++) {
        const a = (i * TRAIL + k) * 3;
        const b = a + 3;
        // skip segments that wrap across the dateline
        const jump = Math.abs(trail[a]! - trail[b]!) + Math.abs(trail[a + 2]! - trail[b + 2]!) > 0.2;
        linePos.set([trail[a]!, trail[a + 1]!, trail[a + 2]!, trail[b]!, trail[b + 1]!, trail[b + 2]!], p);
        p += 6;
        const al = jump ? 0 : fade * (1 - k / (TRAIL - 1)) * 0.85;
        const al2 = jump ? 0 : fade * (1 - (k + 1) / (TRAIL - 1)) * 0.85;
        lineCol.set([cyan.r, cyan.g, cyan.b, al, cyan.r, cyan.g, cyan.b, al2], c);
        c += 8;
      }
    }
    lineGeo.attributes.position!.needsUpdate = true;
    lineGeo.attributes.color!.needsUpdate = true;
  };

  // Warm up the trails so the first frame already shows flow.
  for (let s = 0; s < 40; s++) stepWind(1 / 30, (opts.time ?? 0) + s / 30);
  writeLines();

  // ── Stars ───────────────────────────────────────────────────────────────
  const starCount = high ? 900 : 350;
  const stars = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const v = toXYZ(Math.asin(rand() * 2 - 1) / DEG, rand() * 360 - 180, 30 + rand() * 10, tmp);
    stars.set([v.x, v.y, v.z], i * 3);
  }
  const starGeo = new BufferGeometry();
  starGeo.setAttribute("position", new BufferAttribute(stars, 3));
  scene.add(new Points(starGeo, new PointsMaterial({ color: 0xbcd4ff, size: 0.06, transparent: true, opacity: 0.55, depthWrite: false })));

  // ── Connection arcs (network view) ──────────────────────────────────────
  if (opts.view === "network") {
    const arcs: number[] = [];
    const arcRand = mulberry32(7);
    for (let a = 0; a < 12; a++) {
      const la1 = arcRand() * 100 - 45, lo1 = -32 + (arcRand() * 120 - 60);
      const la2 = Math.max(-60, Math.min(65, la1 + (arcRand() * 60 - 30))), lo2 = lo1 + (arcRand() < 0.5 ? -1 : 1) * (25 + arcRand() * 55);
      const A = toXYZ(la1, lo1, 1, new Vector3()), B = toXYZ(la2, lo2, 1, new Vector3());
      const omega = A.angleTo(B);
      let prev: Vector3 | null = null;
      for (let s = 0; s <= 48; s++) {
        const t = s / 48;
        const v = A.clone().multiplyScalar(Math.sin((1 - t) * omega)).add(B.clone().multiplyScalar(Math.sin(t * omega))).divideScalar(Math.sin(omega));
        v.multiplyScalar(1.015 + Math.sin(Math.PI * t) * 0.07 * omega);
        if (prev) arcs.push(prev.x, prev.y, prev.z, v.x, v.y, v.z);
        prev = v;
      }
    }
    const arcGeo = new BufferGeometry();
    arcGeo.setAttribute("position", new BufferAttribute(new Float32Array(arcs), 3));
    globe.add(new LineSegments(arcGeo, new LineBasicMaterial({ color: 0xc9a66b, transparent: true, opacity: 0.42, blending: AdditiveBlending, depthWrite: false })));
  }

  // ── Event marker (verified event location: Copenhagen, Digital Tech Summit 2026) ──
  if (opts.view === "copenhagen") {
    const LAT = 55.676, LON = 12.568;
    const ring: number[] = [];
    const centre = toXYZ(LAT, LON, 1.03, new Vector3());
    for (const [r, n] of [[1.6, 64], [3.2, 64], [5.2, 64]] as const) {
      for (let k = 0; k < n; k++) {
        const a1 = (k / n) * Math.PI * 2, a2 = ((k + 1) / n) * Math.PI * 2;
        const p1 = toXYZ(LAT + r * Math.sin(a1), LON + (r * Math.cos(a1)) / Math.cos(LAT * DEG), 1.03, new Vector3());
        const p2 = toXYZ(LAT + r * Math.sin(a2), LON + (r * Math.cos(a2)) / Math.cos(LAT * DEG), 1.03, new Vector3());
        ring.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
      }
    }
    const ringGeo = new BufferGeometry();
    ringGeo.setAttribute("position", new BufferAttribute(new Float32Array(ring), 3));
    globe.add(new LineSegments(ringGeo, new LineBasicMaterial({ color: 0xc9a66b, transparent: true, opacity: 0.85, depthWrite: false })));
    const dotGeo = new BufferGeometry();
    dotGeo.setAttribute("position", new BufferAttribute(new Float32Array([centre.x, centre.y, centre.z]), 3));
    globe.add(new Points(dotGeo, new PointsMaterial({ color: 0xe8c98f, size: 0.06, depthWrite: false })));
  }

  // ── Framing ─────────────────────────────────────────────────────────────
  const frame = () => {
    const w = canvas.clientWidth || canvas.width;
    const h = canvas.clientHeight || canvas.height;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    if (opts.view === "limb") {
      // "Earthrise": a vast planetary horizon rising from the bottom of the frame.
      camera.fov = 28;
      camera.position.set(0, 0, 6.2);
      camera.lookAt(0, 0, 0);
      const visH = 2 * 6.2 * Math.tan((camera.fov * DEG) / 2);
      const scale = Math.max(3.2, aspect * 1.9);
      world.scale.setScalar(scale);
      world.position.set(0, -scale - visH * 0.12, -scale * 0.4);
    } else if (opts.view === "copenhagen") {
      camera.fov = 28;
      camera.position.set(0, 0, 6.2);
      camera.lookAt(0, 0, 0);
      world.scale.setScalar(1.45);
      world.position.set(0, 0, 0);
    } else {
      camera.fov = 28;
      camera.position.set(0, 0, 6.2);
      camera.lookAt(0, 0, 0);
      const visH = 2 * 6.2 * Math.tan((camera.fov * DEG) / 2);
      if (aspect > 1.05) {
        const scale = opts.view === "network" ? 1.75 : 1.55;
        world.scale.setScalar(scale);
        world.position.set(visH * aspect * (opts.view === "network" ? 0.21 : 0.27), -visH * 0.04, 0);
      } else {
        world.scale.setScalar(1.25);
        world.position.set(0, -visH * 0.2, 0);
      }
    }
    camera.updateProjectionMatrix();
  };
  frame();

  // Longitude facing the viewer: the Atlantic, so several continents are recognisable.
  const facing = opts.view === "limb" ? -10 : opts.view === "network" ? -32 : opts.view === "copenhagen" ? 12.568 : -28;
  const baseRotation = (-90 - facing) * DEG;
  globe.rotation.y = baseRotation;
  if (opts.view === "limb") { world.rotation.x = 0.12; world.rotation.z = -0.05; }
  if (opts.view === "copenhagen") { world.rotation.x = 52 * DEG; world.rotation.z = 0; }

  let raf = 0;
  let running = false;
  let last = 0;
  let t = opts.time ?? 0;
  let first = true;
  const target = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientY / window.innerHeight - 0.5) * 0.12;
    target.y = (e.clientX / window.innerWidth - 0.5) * 0.18;
  };
  if (opts.pointer) window.addEventListener("pointermove", onPointer, { passive: true });

  const render = () => {
    cloudMat.uniforms.uTime!.value = t;
    renderer.render(scene, camera);
    if (first) { first = false; opts.onFirstFrame?.(); }
  };

  const minFrame = high ? 0 : 1000 / 30; // cap low-quality (mobile) rendering at 30 fps
  const loop = (now: number) => {
    if (!running) return;
    if (minFrame && last && now - last < minFrame) { raf = requestAnimationFrame(loop); return; }
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    t += dt;
    globe.rotation.y = baseRotation + (t - (opts.time ?? 0)) * 0.018;
    clouds.rotation.y = t * 0.004;
    world.rotation.x += (target.x - world.rotation.x) * 0.03;
    world.rotation.y += (target.y - world.rotation.y) * 0.03;
    stepWind(dt, t);
    writeLines();
    render();
    raf = requestAnimationFrame(loop);
  };

  return {
    start() { if (running) return; running = true; last = 0; raf = requestAnimationFrame(loop); },
    stop() { running = false; cancelAnimationFrame(raf); },
    resize() { frame(); if (!running) render(); },
    renderOnce() { render(); },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((o) => {
        const m = o as Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as { dispose?: () => void } | undefined;
        mat?.dispose?.();
      });
      colorTex.dispose();
      maskTex.dispose();
      renderer.dispose();
    },
  };
}
