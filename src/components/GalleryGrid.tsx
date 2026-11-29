"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { MediaSlot } from "@/lib/media";
import { Placeholder } from "./Photo";

/* Photographic grid with a lightbox. Slots without a photo render as
 * refined placeholders until live assets are provided. */
export default function GalleryGrid({ items }: { items: MediaSlot[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {items.map((item, i) => {
          return (
            <motion.button
              key={(item.src ?? "ph") + i}
              type="button"
              onClick={() => item.src && setOpen(i)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.05, ease: [0.19, 1, 0.22, 1] }}
              className="group relative block aspect-[4/3] overflow-hidden bg-mist"
              aria-label={item.label}
            >
              {item.src ? (
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]"
                  style={item.position ? { objectPosition: item.position } : undefined}
                />
              ) : (
                <Placeholder label={item.label} />
              )}
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/70 to-transparent px-4 pb-3 pt-8 text-left text-xs text-canvas transition-transform duration-500 group-hover:translate-y-0">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {open !== null && items[open]?.src && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-ink/95 p-5"
            role="dialog"
            aria-modal="true"
            aria-label={items[open].label}
          >
            <button className="absolute right-6 top-5 text-3xl text-canvas/70 hover:text-canvas" aria-label="Close">
              &times;
            </button>
            <motion.div
              key={open}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="relative h-[78vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={items[open].src!} alt={items[open].label} fill sizes="90vw" className="object-contain" />
            </motion.div>
            <p className="mt-4 text-sm text-canvas/70">{items[open].label}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
