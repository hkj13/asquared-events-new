import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import WorkCard from "@/components/WorkCard";
import Reveal from "@/components/Reveal";
import AnimatedText from "@/components/AnimatedText";
import GalleryGrid from "@/components/GalleryGrid";
import { caseStudies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies from Asquared Events — hybrid kickoffs, leadership offsites, PoSH rollouts and brand activations, with the outcomes that mattered.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="Proof, not promises."
        intro="A boutique studio doesn't do hundreds of events a year — it does a handful, properly. Here are a few, told through the problem we were actually hired to solve. Client names are held in confidence; the outcomes are real."
      />

      <div className="mx-auto max-w-edge px-5 pb-28 md:px-10">
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {caseStudies.map((study, i) => (
            <Reveal
              key={study.slug}
              delay={(i % 2) * 0.1}
              className={i % 2 === 1 ? "md:mt-24" : ""}
            >
              <WorkCard study={study} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Archive */}
      <section className="border-t border-ink/15 bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-edge px-5 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Reveal>
                <p className="eyebrow text-gold-deep">(The archive)</p>
              </Reveal>
              <AnimatedText
                text="Moments from the field."
                className="mt-5 font-display text-4xl font-normal leading-none tracking-tight text-ink md:text-6xl"
              />
            </div>
            <Reveal delay={0.2}>
              <p className="max-w-sm text-sm text-ink/55">
                A working scrapbook of stages, sessions and celebrations. Tap any frame to
                look closer.
              </p>
            </Reveal>
          </div>
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
