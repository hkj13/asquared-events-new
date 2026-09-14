import Image from "next/image";
import Reveal from "./Reveal";
import AnimatedText from "./AnimatedText";
import { recognitions } from "@/lib/data";

export default function Recognitions() {
  const [featured, ...rest] = recognitions;
  return (
    <section className="border-y border-ink/15 bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-edge px-5 md:px-10">
        <Reveal>
          <p className="eyebrow text-gold-deep">(Recognition &amp; credentials)</p>
        </Reveal>
        <AnimatedText
          text="Earned in rooms, not on paper."
          className="mt-5 max-w-3xl font-display text-4xl font-normal leading-tight tracking-tight text-ink md:text-6xl"
        />

        <div className="mt-14 grid gap-8 md:grid-cols-12">
          {/* Featured recognition with image */}
          <Reveal className="md:col-span-5">
            <div className="group relative aspect-[4/5] overflow-hidden bg-sand">
              {featured.image && (
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-cream">
                {featured.year && (
                  <span className="font-mono text-xs text-gold-soft">{featured.year}</span>
                )}
                <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-1 text-sm text-cream/70">{featured.org}</p>
              </div>
            </div>
          </Reveal>

          {/* Rest as a list */}
          <div className="md:col-span-6 md:col-start-7">
            {rest.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <div className="grid grid-cols-12 gap-3 border-b border-ink/15 py-6 first:border-t">
                  <span className="col-span-12 font-mono text-xs text-gold-deep md:col-span-3">
                    {r.year || <span className="text-ink/30">Credential</span>}
                  </span>
                  <div className="col-span-12 md:col-span-9">
                    <h3 className="font-display text-xl font-normal text-ink md:text-2xl">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink/60">{r.org}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/55">{r.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
