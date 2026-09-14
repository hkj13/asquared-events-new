import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import AnimatedText from "@/components/AnimatedText";
import Marquee from "@/components/Marquee";
import Recognitions from "@/components/Recognitions";
import { timeline, values, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "The Studio",
  description:
    "Asquared Events is a boutique events & learning studio founded by Archana Chandrasekar, built on the belief that education and entertainment belong in the same room.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="The studio"
        title="A studio that grew up in a training room."
        intro="Asquared isn't an events agency that added training, or a training firm that added events. It's both from the start, because we've never believed the two should be separate."
      />

      {/* Founder split */}
      <section className="mx-auto max-w-edge px-5 pb-24 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src="/images/FounderPortrait.jpg"
                alt="Archana Chandrasekar"
                fill
                sizes="(max-width: 768px) 100vw, 48vw"
                className="object-cover object-[center_top]"
              />
            </div>
          </Reveal>
          <div className="md:col-span-5 md:col-start-8 md:self-center">
            <Reveal>
              <p className="eyebrow text-gold-deep">Founder &amp; lead facilitator</p>
              <h2 className="mt-4 font-display text-4xl font-normal leading-tight tracking-tight text-ink md:text-5xl">
                Archana Chandrasekar
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/75">
                <p>
                  It started with an accident. A customer-support executive in Chennai was
                  asked to train a batch of new hires, and discovered she was far better at
                  the front of the room than behind a desk.
                </p>
                <p>
                  Since 2013 she has trained more than 15,000 people across MNCs, colleges
                  and institutes, and designed 20-plus programmes on the soft skills careers
                  actually turn on. Internationally trained, PoSH-certified, and completely
                  convinced that people learn most when they&rsquo;re enjoying themselves.
                </p>
                <p className="font-display text-xl italic text-ink">
                  &ldquo;Education and entertainment were never meant to be separate rooms.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee
        items={["Since 2013", "15,000+ trained", "PoSH certified", "From Madurai to the world"]}
        className="border-y border-ink/15 bg-paper py-6"
      />

      {/* Timeline */}
      <section className="mx-auto max-w-edge px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="eyebrow text-gold-deep">(The road here)</p>
        </Reveal>
        <AnimatedText
          text="Twelve years, told in six moments."
          className="mt-5 max-w-3xl font-display text-4xl font-normal leading-tight tracking-tight text-ink md:text-6xl"
        />
        <div className="mt-16">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.06}>
              <div className="grid grid-cols-12 gap-4 border-t border-ink/15 py-8 md:py-10">
                <span className="col-span-12 font-mono text-sm text-gold-deep md:col-span-2">
                  {t.year}
                </span>
                <h3 className="col-span-12 font-display text-2xl font-normal text-ink md:col-span-4 md:text-3xl">
                  {t.title}
                </h3>
                <p className="col-span-12 text-base leading-relaxed text-ink/65 md:col-span-5 md:col-start-8">
                  {t.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-ink/15 bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-edge px-5 md:px-10">
          <Reveal>
            <p className="eyebrow text-gold-deep">(What we hold to)</p>
          </Reveal>
          <AnimatedText
            text="Four things we won't compromise on."
            className="mt-5 max-w-3xl font-display text-4xl font-normal leading-tight tracking-tight text-ink md:text-6xl"
          />
          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="flex gap-6 border-t border-gold/40 pt-6">
                  <span className="font-mono text-sm text-gold-deep">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-normal text-ink">{v.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-ink/65">{v.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <Recognitions />

      {/* Stats + CTA */}
      <section className="mx-auto max-w-edge px-5 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <p className="font-display text-4xl font-normal text-ink md:text-6xl">{s.value}</p>
              <p className="mt-2 text-xs text-ink/55 md:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <Link href="/contact" className="group mt-16 inline-flex items-center gap-3 text-ink">
            <span className="font-display text-2xl italic md:text-3xl">Come build something with us</span>
            <span className="text-2xl transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
