"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const txtY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);

  const rise = {
    hidden: { y: "110%" },
    visible: (i: number) => ({
      y: 0,
      transition: { duration: 0.9, delay: 0.15 + i * 0.09, ease: [0.19, 1, 0.22, 1] as const },
    }),
  };

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-32">
      <div className="mx-auto grid max-w-edge grid-cols-1 gap-8 px-5 md:grid-cols-12 md:px-10">
        {/* Left: headline */}
        <motion.div style={{ y: txtY }} className="md:col-span-7 md:pt-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 1 }}
            className="eyebrow flex items-center gap-3 text-gold-deep"
          >
            <span className="inline-block h-px w-10 bg-gold" />
            Events · Training · Experiences, est. 2013
          </motion.p>

          <h1 className="mt-7 font-display text-[13.5vw] font-normal leading-[0.92] tracking-[-0.02em] text-ink sm:text-[10vw] md:mt-9 md:text-[7.4vw]">
            <span className="block overflow-hidden pb-[0.22em]">
              <motion.span custom={0} variants={rise} initial="hidden" animate="visible" className="block">
                We make
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.22em]">
              <motion.span
                custom={1}
                variants={rise}
                initial="hidden"
                animate="visible"
                className="block italic text-gold"
              >
                gatherings
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.22em]">
              <motion.span custom={2} variants={rise} initial="hidden" animate="visible" className="block">
                worth having.
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9 }}
            className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-end"
          >
            <p className="max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
              A boutique events &amp; learning studio out of Tamil Nadu, designing
              corporate events, leadership offsites, virtual productions and behavioural
              training for audiences around the world.
            </p>
            <Link
              href="/work"
              className="group inline-flex shrink-0 items-center gap-3 text-ink"
            >
              <span className="link-underline">See the work</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right: image */}
        <div className="relative md:col-span-5">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="relative h-[52vh] w-full overflow-hidden md:h-[78vh]"
          >
            <motion.div style={{ y: imgY }} className="absolute inset-[-10%]">
              <Image
                src="/images/Homebg1.jpg"
                alt="An Asquared event set at dusk"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-3 font-mono text-xs uppercase tracking-widest text-ink/50"
          >
            (Fig. 01), a room set to be remembered
          </motion.p>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink/40 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="h-8 w-px bg-ink/30"
        />
      </motion.div>
    </section>
  );
}
