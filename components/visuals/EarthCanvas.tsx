"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { EarthHandle } from "@/lib/visuals/earth/engine";

/**
 * Progressive enhancement for the live Earth:
 *  - the static poster (rendered from this same engine) is always the first paint and the LCP;
 *  - the Three.js engine is loaded only after the page is idle, only when WebGL2 is available,
 *    and never when the visitor prefers reduced motion or has Save-Data enabled;
 *  - rendering pauses off-screen and in background tabs, and a visible control pauses motion (WCAG 2.2.2).
 */
export function EarthCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handle = useRef<EarthHandle | null>(null);
  const visible = useRef(true);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const gl = document.createElement("canvas").getContext("webgl2");
    if (reduced || conn?.saveData || !gl) return;
    // Skip CPU-only (software) WebGL: it would run the animation on the main thread.
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const rendererName = String(gl.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(rendererName) || (memory !== undefined && memory < 3)) return;

    let cancelled = false;
    const small = window.innerWidth < 768;
    const run = () => {
      if (visible.current && !pausedRef.current && document.visibilityState === "visible") handle.current?.start();
      else handle.current?.stop();
    };

    const boot = async () => {
      const { createEarth } = await import("@/lib/visuals/earth/engine");
      if (cancelled) return;
      try {
        handle.current = await createEarth(canvas, {
          view: "hero",
          colorUrl: small ? "/visuals/earth-surface-1k.webp" : "/visuals/earth-surface-2k.webp",
          maskUrl: "/visuals/earth-landmask.png",
          quality: small ? "low" : "high",
          time: 140,
          pointer: !small && window.matchMedia("(pointer: fine)").matches,
          onFirstFrame: () => setLive(true),
        });
        if (cancelled) { handle.current.dispose(); return; }
        handle.current.renderOnce();
        run();
      } catch {
        /* keep the poster */
      }
    };

    const io = new IntersectionObserver(([e]) => { visible.current = !!e?.isIntersecting; run(); }, { threshold: 0.02 });
    io.observe(canvas);
    const onVis = () => run();
    document.addEventListener("visibilitychange", onVis);
    const onResize = () => handle.current?.resize();
    window.addEventListener("resize", onResize);

    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 2500 });
      else setTimeout(cb, 1200);
    };
    const start = () => idle(() => void boot());
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    const onPause = (e: Event) => { pausedRef.current = (e as CustomEvent<boolean>).detail; run(); };
    window.addEventListener("mf-earth-pause", onPause);

    return () => {
      cancelled = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", start);
      window.removeEventListener("mf-earth-pause", onPause);
      handle.current?.dispose();
      handle.current = null;
    };
  }, []);

  function toggle() {
    const next = !paused;
    setPaused(next);
    document.documentElement.classList.toggle("motion-paused", next);
    window.dispatchEvent(new CustomEvent("mf-earth-pause", { detail: next }));
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-[1400ms] ${live ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        className="absolute bottom-5 right-4 z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-[#061622]/60 px-4 text-xs font-semibold text-white backdrop-blur hover:border-white/50 sm:right-8"
      >
        {paused ? <Play aria-hidden="true" size={14} /> : <Pause aria-hidden="true" size={14} />}
        {paused ? "Play motion" : "Pause motion"}
      </button>
    </>
  );
}
