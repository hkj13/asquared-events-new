import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import AnimatedText from "./AnimatedText";
import { magicBookClub as club } from "@/lib/data";

export default function MagicBookClub() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-edge px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-14 md:grid-cols-12 md:items-center">
          {/* Image collage */}
          <div className="md:col-span-6">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <Reveal className="col-span-2">
                <div className="relative aspect-[16/10] overflow-hidden bg-espresso">
                  <Image
                    src={club.images[0]}
                    alt="The Magic Book Club community"
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="relative aspect-square overflow-hidden bg-espresso">
                  <Image
                    src={club.images[1]}
                    alt="Archana reading"
                    fill
                    sizes="22vw"
                    className="object-cover object-[center_top]"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="relative aspect-square overflow-hidden bg-espresso">
                  <Image
                    src={club.images[2]}
                    alt="A book club meet"
                    fill
                    sizes="22vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Text */}
          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <p className="eyebrow text-gold-soft">{club.eyebrow}</p>
            </Reveal>
            <AnimatedText
              text={club.title}
              className="mt-5 font-display text-4xl font-normal leading-tight tracking-tight text-cream md:text-5xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 font-display text-xl italic text-gold-soft">{club.tagline}</p>
            </Reveal>
            {club.body.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.05}>
                <p className="mt-5 leading-relaxed text-cream/70">{p}</p>
              </Reveal>
            ))}

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-cream/15 pt-8">
              {club.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08}>
                  <p className="font-display text-2xl text-gold-soft md:text-3xl">{s.value}</p>
                  <p className="mt-1 text-xs text-cream/55">{s.label}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <Link
                href="/work/the-magic-book-club"
                className="group mt-10 inline-flex items-center gap-3 text-cream"
              >
                <span className="link-underline">Inside the club</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
