import Image from "next/image";
import { ENGAGEMENTS, type Photo, type Video } from "@/config/media";
import { LazyVideo } from "@/components/media/LazyVideo";

/** Editorial photo with event metadata caption. `ratio` crops with a people-safe focus point. */
export function MediaFigure({
  photo,
  ratio,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  caption = true,
  className = "",
  rounded = "rounded-[22px]",
}: {
  photo: Photo;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  caption?: boolean;
  className?: string;
  rounded?: string;
}) {
  const e = ENGAGEMENTS[photo.engagement];
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden ${rounded} bg-panel-2`} style={ratio ? { aspectRatio: ratio } : undefined}>
        {ratio ? (
          <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: photo.focus ?? "50% 50%" }} />
        ) : (
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} priority={priority} className="h-auto w-full" />
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3">
          <span className="data-label block">{e.short} · {e.location}{photo.date ? ` · ${photo.date}` : ""}</span>
          <span className="mt-1 block text-[0.92rem] leading-snug text-muted">{photo.caption}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Silent event video: lazy poster thumbnail, video loads and plays only when the visitor clicks. */
export function VideoFigure({ video, className = "", caption = true, ratio }: { video: Video; className?: string; caption?: boolean; ratio?: string }) {
  const e = ENGAGEMENTS[video.engagement];
  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-[22px] bg-[#061622]" style={{ aspectRatio: ratio ?? `${video.width} / ${video.height}` }}>
        <LazyVideo video={video} />
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#061622]/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          Video · {video.duration} · no sound
        </span>
      </div>
      {!caption && video.credit ? (
        <a href={video.credit.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-link underline underline-offset-2">
          {video.credit.label}<span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
      {caption ? (
        <figcaption className="mt-3">
          <span className="data-label block">{e.short} · {e.location} · {e.date}</span>
          <span className="mt-1 block text-[0.92rem] leading-snug text-muted">{video.caption}</span>
          {video.credit ? (
            <a href={video.credit.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-semibold text-link underline underline-offset-2">
              {video.credit.label}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
