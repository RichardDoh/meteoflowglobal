"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import type { Video } from "@/config/media";

/**
 * Click-to-play video: a lazy, optimised poster thumbnail until the visitor asks to play.
 * Nothing (not even the poster at full size) loads early; the video never autoplays on its own
 * and has no audio track.
 */
export function LazyVideo({ video, sizes = "(min-width: 1024px) 30vw, 90vw" }: { video: Video; sizes?: string }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  if (active) {
    return (
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={video.src}
        poster={video.poster}
        controls
        muted
        playsInline
        autoPlay
        preload="auto"
        aria-label={video.alt}
      />
    );
  }
  return (
    <button type="button" onClick={() => setActive(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play video: ${video.title} (${video.duration}, no sound)`}>
      <Image src={video.poster} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#061622]/55 via-transparent to-transparent" />
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#061622] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform group-hover:scale-110">
        <Play size={26} className="ml-1" />
      </span>
    </button>
  );
}
