"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ENGAGEMENTS, type EngagementId, type MediaItem } from "@/config/media";

type Filter = "all" | EngagementId;

/** Event-filtered gallery with an accessible lightbox (native <dialog>: focus trap + Escape). */
export function MediaGallery({ items, filters = true }: { items: MediaItem[]; filters?: boolean }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const shown = useMemo(() => (filter === "all" ? items : items.filter((m) => m.engagement === filter)), [items, filter]);
  const engagements = useMemo(() => [...new Set(items.map((m) => m.engagement))], [items]);
  const current = open !== null ? shown[open] : undefined;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  function show(i: number, el: HTMLButtonElement) { triggerRef.current = el; setOpen(i); }
  function close() { setOpen(null); triggerRef.current?.focus(); }
  function step(dir: number) { setOpen((o) => (o === null ? o : (o + dir + shown.length) % shown.length)); }
  function onKey(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  }

  return (
    <div>
      {filters && engagements.length > 1 ? (
        <div role="group" aria-label="Filter by engagement" className="mb-8 flex flex-wrap gap-2">
          {(["all", ...engagements] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${filter === f ? "border-accent bg-accent text-accent-ink" : "border-hairline hover:border-accent hover:text-link"}`}
            >
              {f === "all" ? "All engagements" : ENGAGEMENTS[f].short}
            </button>
          ))}
        </div>
      ) : null}

      <ul className={`columns-2 gap-3 [&>li]:mb-3 ${shown.length > 4 ? "md:columns-3" : ""}`}>
        {shown.map((m, i) => (
          <li key={m.id} className="break-inside-avoid">
            <button
              type="button"
              onClick={(e) => show(i, e.currentTarget)}
              className="group relative block w-full overflow-hidden rounded-[18px] bg-panel-2 text-left"
              style={{ aspectRatio: `${m.width} / ${m.height}` }}
            >
              <span className="sr-only">Open {m.kind === "video" ? "video" : "photo"}: </span>
              <Image
                src={m.kind === "video" ? m.poster : m.src}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#061622]/85 via-[#061622]/5 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <span className="block text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#9fc3cf]">{ENGAGEMENTS[m.engagement].short}</span>
                <span className="mt-0.5 block font-heading text-sm font-semibold leading-tight text-white sm:text-[0.95rem]">{m.title}</span>
              </span>
              <span aria-hidden="true" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-[#061622]/70 text-white backdrop-blur">
                {m.kind === "video" ? <Play size={15} /> : <Expand size={15} />}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onKeyDown={onKey}
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        aria-label={current ? current.title : "Media viewer"}
        className="m-auto max-h-[94vh] w-[min(1100px,94vw)] overflow-hidden rounded-[22px] bg-[#061622] p-0 text-white backdrop:bg-[#030b12]/85 backdrop:backdrop-blur-sm"
      >
        {current ? (
          <div className="flex max-h-[94vh] flex-col">
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
              {current.kind === "video" ? (
                <video key={current.id} src={current.src} poster={current.poster} controls playsInline muted preload="metadata" aria-label={current.alt} className="max-h-[72vh] w-auto max-w-full" />
              ) : (
                <Image key={current.id} src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="94vw" className="h-auto max-h-[72vh] w-auto max-w-full object-contain" />
              )}
            </div>
            <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#9fc3cf]">
                  {ENGAGEMENTS[current.engagement].name} · {ENGAGEMENTS[current.engagement].location}
                  {current.kind === "photo" && current.date ? ` · ${current.date}` : ` · ${ENGAGEMENTS[current.engagement].date}`}
                </p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-white">{current.title}</h3>
                <p className="mt-1 max-w-3xl text-sm text-[#cfe0ea]">{current.caption}</p>
                {current.credit ? (
                  <a href={current.credit.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-semibold text-[#8dbaff] underline underline-offset-2">
                    {current.credit.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
                <p className="mt-2 text-xs text-[#9fb2c4]" aria-live="polite">{(open ?? 0) + 1} of {shown.length}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:border-white/60"><ChevronLeft aria-hidden="true" size={18} /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:border-white/60"><ChevronRight aria-hidden="true" size={18} /></button>
                <button type="button" onClick={close} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#061622]"><X aria-hidden="true" size={18} /></button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
