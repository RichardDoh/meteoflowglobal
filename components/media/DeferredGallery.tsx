"use client";

import { useEffect, useRef, useState } from "react";
import { MediaGallery } from "@/components/media/MediaGallery";
import type { MediaItem } from "@/config/media";

/** Mounts the interactive gallery only as it approaches the viewport (keeps first paint fast). */
export function DeferredGallery({ items, filters = true }: { items: MediaItem[]; filters?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={show ? undefined : { minHeight: 900 }}>{show ? <MediaGallery items={items} filters={filters} /> : null}</div>;
}
