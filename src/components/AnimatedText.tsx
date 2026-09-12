"use client";

import { motion, useReducedMotion } from "framer-motion";

/* Word-by-word rise for display headlines, gives copy a hand-set feel. */
export default function AnimatedText({
  text,
  className,
  delay = 0,
  el = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  el?: "h1" | "h2" | "h3";
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = motion[el] as typeof motion.h2;

  if (reduce) {
    const Plain = el;
    return <Plain className={className}>{text}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.2em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%" },
              visible: { y: 0 },
            }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
