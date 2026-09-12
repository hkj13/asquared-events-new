"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const t = testimonials[i];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mx-auto max-w-4xl text-center"
    >
      <span className="font-display text-7xl leading-none text-gold/40" aria-hidden>
        &ldquo;
      </span>
      <div className="relative min-h-[220px] sm:min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="px-2"
          >
            <p className="font-display text-2xl font-light italic leading-snug text-ink sm:text-3xl md:text-[2.1rem]">
              {t.text}
            </p>
            <footer className="mt-8 text-sm not-italic text-ink/60">
              <span className="text-ink">{t.author}</span> — {t.org}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Testimonial ${idx + 1}`}
            className={`h-[3px] transition-all duration-500 ${
              idx === i ? "w-10 bg-gold" : "w-4 bg-ink/25 hover:bg-ink/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
