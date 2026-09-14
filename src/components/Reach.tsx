import Reveal from "./Reveal";
import AnimatedText from "./AnimatedText";
import { reach } from "@/lib/data";

export default function Reach() {
  return (
    <section className="mx-auto max-w-edge px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="eyebrow text-gold-deep">(Where we work)</p>
          </Reveal>
          <AnimatedText
            text="Rooted in Tamil Nadu. Rarely only there."
            className="mt-5 font-display text-4xl font-normal leading-tight tracking-tight text-ink md:text-5xl"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-sm leading-relaxed text-ink/65">
              Deep expertise in Chennai, Mumbai and Bengaluru, on-ground work across India,
              and hybrid productions that reach audiences well beyond it.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="eyebrow text-ink/40">Home base</span>
              {reach.hubs.map((h) => (
                <span key={h} className="font-display text-2xl text-gold md:text-3xl">
                  {h}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 border-t border-ink/15 pt-6">
            <p className="eyebrow text-ink/40">Across India</p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {reach.india.map((place, i) => (
                <Reveal key={place} delay={i * 0.05}>
                  <span className="font-display text-2xl font-normal text-ink md:text-4xl">
                    {place}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-ink/15 pt-6">
            <p className="eyebrow text-ink/40">And beyond</p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {reach.international.map((place, i) => (
                <Reveal key={place} delay={i * 0.05}>
                  <span className="font-display text-2xl font-normal italic text-gold-deep md:text-4xl">
                    {place}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
