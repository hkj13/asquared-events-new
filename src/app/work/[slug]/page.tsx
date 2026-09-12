import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import AnimatedText from "@/components/AnimatedText";
import { caseStudies } from "@/lib/data";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    openGraph: { images: [{ url: study.cover }] },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) notFound();

  const idx = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <>
      {/* Hero */}
      <header className="mx-auto max-w-edge px-5 pt-36 md:px-10 md:pt-48">
        <Reveal>
          <Link href="/work" className="group inline-flex items-center gap-2 text-sm text-ink/60">
            <span className="transition-transform duration-300 group-hover:-translate-x-1">&larr;</span>
            <span className="link-underline">All work</span>
          </Link>
        </Reveal>
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-wide text-ink/50">
          <span>{study.sector}</span>
          <span className="text-gold">/</span>
          <span>{study.year}</span>
          <span className="text-gold">/</span>
          <span>{study.location}</span>
        </div>
        <AnimatedText
          el="h1"
          text={study.title}
          className="mt-5 max-w-4xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl md:text-7xl"
        />
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/70">{study.summary}</p>
        </Reveal>
      </header>

      {/* Cover */}
      <Reveal delay={0.1}>
        <div className="relative mx-auto mt-14 aspect-[16/9] max-w-edge overflow-hidden bg-sand px-5 md:mt-20 md:px-10">
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={study.cover}
              alt={study.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Reveal>

      {/* Body */}
      <div className="mx-auto max-w-edge px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Left meta */}
          <aside className="md:col-span-4">
            <Reveal>
              <p className="eyebrow text-gold-deep">Engaged for</p>
              <ul className="mt-4 space-y-2">
                {study.services.map((s) => (
                  <li key={s} className="font-display text-xl text-ink">{s}</li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-ink/50">Client: {study.client}</p>
            </Reveal>
          </aside>

          {/* Right narrative */}
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <h2 className="eyebrow text-ink/50">The challenge</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">{study.challenge}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="eyebrow mt-12 text-ink/50">What we did</h2>
              <ol className="mt-6 space-y-6">
                {study.approach.map((step, i) => (
                  <li key={i} className="flex gap-5">
                    <span className="font-mono text-sm text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-lg leading-relaxed text-ink/80">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Results */}
      <section className="border-y border-ink/15 bg-ink text-cream">
        <div className="mx-auto grid max-w-edge grid-cols-1 divide-y divide-cream/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {study.results.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="px-6 py-14 text-center md:py-20">
                <p className="font-display text-5xl font-normal text-gold-soft md:text-7xl">{r.value}</p>
                <p className="mx-auto mt-4 max-w-[16rem] text-sm text-cream/65">{r.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quote */}
      {study.quote && (
        <section className="mx-auto max-w-4xl px-5 py-24 text-center md:py-32">
          <Reveal>
            <p className="font-display text-2xl font-light italic leading-snug text-ink sm:text-3xl md:text-4xl">
              &ldquo;{study.quote.text}&rdquo;
            </p>
            <p className="mt-8 text-sm text-ink/60">— {study.quote.author}</p>
          </Reveal>
        </section>
      )}

      {/* Gallery */}
      <section className="mx-auto max-w-edge px-5 pb-24 md:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {study.gallery.map((src, i) => (
            <Reveal key={src} delay={i * 0.08}>
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image src={src} alt="" fill sizes="33vw" className="object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Next + CTA */}
      <section className="border-t border-ink/15">
        <Link
          href={`/work/${next.slug}`}
          className="group block bg-paper px-5 py-16 transition-colors duration-500 hover:bg-ink hover:text-cream md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-edge">
            <p className="eyebrow text-gold-deep group-hover:text-gold-soft">Next case study</p>
            <div className="mt-4 flex items-center justify-between gap-6">
              <h2 className="font-display text-3xl font-normal leading-tight tracking-tight md:text-6xl">
                {next.title}
              </h2>
              <span className="text-3xl transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                &rarr;
              </span>
            </div>
          </div>
        </Link>
      </section>
    </>
  );
}
