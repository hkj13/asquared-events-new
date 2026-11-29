"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  categoryLabel,
  type GalleryCategory,
  type GalleryImage,
} from "@/lib/gallery";

/* Masonry gallery with captions and a full-screen viewer.
 * - Filters by category (optional)
 * - Every tile shows its title + short description beneath the image
 * - Viewer shows the full description below the image, with arrows,
 *   keyboard (← → Esc), swipe, a counter and a filmstrip */
export default function Gallery({
  items,
  filters = true,
  initialCategory,
}: {
  items: GalleryImage[];
  filters?: boolean;
  initialCategory?: GalleryCategory;
}) {
  const [active, setActive] = useState<GalleryCategory | "all">(initialCategory ?? "all");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => (active === "all" ? items : items.filter((i) => i.category === active)),
    [items, active]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const i of items) c[i.category] = (c[i.category] ?? 0) + 1;
    return c;
  }, [items]);

  const pick = (key: GalleryCategory | "all") => {
    setActive(key);
    try {
      const url = new URL(window.location.href);
      if (key === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", key);
      window.history.replaceState(null, "", url);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      {filters && (
        <nav aria-label="Filter gallery" className="mb-10 flex flex-wrap gap-2">
          {[{ key: "all" as const, label: "All" }, ...GALLERY_CATEGORIES.filter((c) => counts[c.key])].map((c) => {
            const on = active === c.key;
            const n = c.key === "all" ? items.length : counts[c.key];
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => pick(c.key)}
                aria-pressed={on}
                className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  on
                    ? "border-ink bg-ink text-canvas"
                    : "border-divider bg-card text-slate hover:border-champagne hover:text-ink"
                }`}
              >
                {c.label} <span className={on ? "text-champagne" : "text-slate/60"}>{n}</span>
              </button>
            );
          })}
        </nav>
      )}

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
        {visible.map((img, i) => (
          <figure key={img.src} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group block w-full overflow-hidden border border-divider bg-card text-left transition-colors duration-300 hover:border-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne"
              aria-label={`View ${img.title}`}
            >
              <span className="block overflow-hidden bg-mist">
                <Image
                  src={img.src}
                  alt={img.title}
                  width={img.width}
                  height={img.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="h-auto w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
                />
              </span>
              <figcaption className="px-4 pb-4 pt-3.5">
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-champagne-deep">
                  {categoryLabel(img.category)}
                </span>
                <span className="mt-1 block font-serif text-lg font-medium leading-snug text-ink">{img.title}</span>
                <span className="mt-1 line-clamp-2 block text-[0.8rem] leading-relaxed text-slate">
                  {img.description}
                </span>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && visible[open] && (
          <Viewer items={visible} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

function Viewer({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: GalleryImage[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const img = items[index];
  const total = items.length;
  const go = useCallback((d: number) => onIndex((index + d + total) % total), [index, total, onIndex]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    stripRef.current
      ?.querySelector<HTMLElement>(`[data-i="${index}"]`)
      ?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [index]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[90] flex flex-col bg-[#121212] text-canvas"
      role="dialog"
      aria-modal="true"
      aria-label={img.title}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 md:px-8">
        <p className="text-xs tracking-[0.18em] text-canvas/60">
          <span className="text-canvas">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center text-canvas/70 transition-colors hover:text-canvas"
          aria-label="Close gallery"
        >
          <X className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      {/* Image stage */}
      <div
        className="relative min-h-0 flex-1 px-2 md:px-20"
        onClick={onClose}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={img.src}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src={img.src}
              alt={img.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 85vw"
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <NavButton side="left" onClick={() => go(-1)} />
            <NavButton side="right" onClick={() => go(1)} />
          </>
        )}
      </div>

      {/* Caption, below the image */}
      <div className="mx-auto w-full max-w-3xl px-5 pb-3 pt-5 text-center" aria-live="polite">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-champagne">
          {categoryLabel(img.category)}
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium leading-snug md:text-3xl">{img.title}</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-canvas/70 md:text-base">{img.description}</p>
      </div>

      {/* Filmstrip */}
      <div
        ref={stripRef}
        className="no-scrollbar overflow-x-auto px-4 pb-4 pt-2 md:px-8"
        aria-label="All images"
      >
        <div className="mx-auto flex w-max gap-2 p-0.5">
        {items.map((t, i) => (
          <button
            key={t.src}
            data-i={i}
            type="button"
            onClick={() => onIndex(i)}
            aria-label={t.title}
            aria-current={i === index}
            className={`relative h-12 w-16 shrink-0 overflow-hidden transition-all md:h-14 md:w-20 ${
              i === index ? "opacity-100 ring-2 ring-champagne" : "opacity-40 hover:opacity-80"
            }`}
          >
            <Image
              src={t.src}
              alt=""
              fill
              sizes="80px"
              loading={Math.abs(i - index) <= 12 ? "eager" : "lazy"}
              className="object-cover"
            />
          </button>
        ))}
        </div>
      </div>
    </motion.div>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={side === "left" ? "Previous image" : "Next image"}
      className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-canvas/20 bg-[#141414]/60 text-canvas/80 transition-colors hover:border-champagne hover:text-champagne md:flex ${
        side === "left" ? "left-4" : "right-4"
      }`}
    >
      <Icon className="h-6 w-6" strokeWidth={1.5} />
    </button>
  );
}
