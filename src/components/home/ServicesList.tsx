"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { services } from "@/lib/data";

export default function ServicesList() {
  const [active, setActive] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 250, damping: 30 });
  const y = useSpring(my, { stiffness: 250, damping: 30 });

  const onMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left - 150);
    my.set(e.clientY - rect.top - 190);
  };

  return (
    <div ref={containerRef} onMouseMove={onMove} className="relative">
      <div className="border-t border-ink/15">
        {services.map((s, i) => (
          <Link
            key={s.slug}
            href={`/services#${s.slug}`}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className="group grid grid-cols-12 items-center gap-4 border-b border-ink/15 py-7 transition-colors duration-500 hover:bg-ink hover:text-cream md:py-9"
          >
            <span className="col-span-2 font-mono text-xs text-gold-deep group-hover:text-gold-soft md:text-sm">
              {s.index}
            </span>
            <h3 className="col-span-8 font-display text-2xl font-normal leading-tight tracking-tight md:col-span-7 md:text-4xl">
              {s.title}
            </h3>
            <p className="col-span-12 col-start-3 mt-2 text-sm text-ink/60 group-hover:text-cream/70 md:col-span-2 md:col-start-auto md:mt-0 md:text-right">
              {s.kicker}
            </p>
            <span className="col-span-1 hidden text-right text-xl opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 md:block">
              &rarr;
            </span>
          </Link>
        ))}
      </div>

      {/* floating preview (desktop) */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            key={active}
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[380px] w-[300px] overflow-hidden md:block"
          >
            <Image
              src={services[active].image}
              alt=""
              fill
              sizes="300px"
              className="object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
