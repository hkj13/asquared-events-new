import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/Hero";
import ServicesList from "@/components/home/ServicesList";
import WorkCard from "@/components/WorkCard";
import Testimonials from "@/components/Testimonials";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import AnimatedText from "@/components/AnimatedText";
import MagicBookClub from "@/components/MagicBookClub";
import Reach from "@/components/Reach";
import Recognitions from "@/components/Recognitions";
import { caseStudies, stats, approach } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />

      <Marquee
        items={[
          "Corporate Events",
          "Leadership Offsites",
          "Virtual & Hybrid",
          "Behavioural Training",
          "Brand Activations",
          "Celebrations",
        ]}
        className="border-y border-ink/15 bg-paper py-6"
      />

      {/* Manifesto */}
      <section className="mx-auto max-w-edge px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <Reveal>
              <p className="eyebrow text-gold-deep">(Who we are)</p>
            </Reveal>
          </div>
          <div className="md:col-span-9">
            <AnimatedText
              text="We started in a training room, not a banquet hall, which is why we care less about the chandelier and more about what people carry home."
              className="font-display text-3xl font-light leading-[1.15] tracking-tight text-ink sm:text-4xl md:text-[2.9rem]"
            />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70">
                Asquared is a studio built on a stubborn belief: education and
                entertainment belong in the same room. That thinking runs through
                everything, a global product launch, a factory-floor PoSH session, a
                fiftieth birthday. Different rooms, same obsession with the outcome.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-ink/15 bg-ink text-cream">
        <div className="mx-auto grid max-w-edge grid-cols-2 divide-x divide-cream/10 md:grid-cols-4 md:px-0">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="px-5 py-12 md:px-8 md:py-16">
                <p className="font-display text-4xl font-normal text-gold-soft md:text-6xl">
                  {s.value}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-cream/60 md:text-sm">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-edge px-5 py-24 md:px-10 md:py-36">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-gold-deep">(What we do)</p>
            </Reveal>
            <AnimatedText
              text="Six disciplines, one standard."
              className="mt-5 font-display text-4xl font-normal leading-none tracking-tight text-ink md:text-6xl"
            />
          </div>
          <Reveal delay={0.2}>
            <Link href="/services" className="group inline-flex items-center gap-3 text-ink">
              <span className="link-underline">All services</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </Link>
          </Reveal>
        </div>
        <ServicesList />
      </section>

      {/* Selected work */}
      <section className="bg-paper py-24 md:py-36">
        <div className="mx-auto max-w-edge px-5 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div>
              <Reveal>
                <p className="eyebrow text-gold-deep">(Selected work)</p>
              </Reveal>
              <AnimatedText
                text="A few rooms we're proud of."
                className="mt-5 font-display text-4xl font-normal leading-none tracking-tight text-ink md:text-6xl"
              />
            </div>
            <Reveal delay={0.2}>
              <Link href="/work" className="group inline-flex items-center gap-3 text-ink">
                <span className="link-underline">View all case studies</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {caseStudies.slice(0, 2).map((study, i) => (
              <Reveal key={study.slug} delay={i * 0.1} className={i === 1 ? "md:mt-24" : ""}>
                <WorkCard study={study} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Magic Book Club */}
      <MagicBookClub />

      {/* Founder feature */}
      <section className="mx-auto max-w-edge px-5 py-24 md:px-10 md:py-36">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src="/images/FounderPortrait.jpg"
                alt="Archana Chandrasekar, founder of Asquared Events"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-[center_top]"
              />
            </div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow text-gold-deep">(The founder)</p>
            </Reveal>
            <AnimatedText
              text="Archana Chandrasekar"
              className="mt-5 font-display text-4xl font-normal leading-tight tracking-tight text-ink md:text-5xl"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-lg leading-relaxed text-ink/70">
                From the quiet streets of Madurai to boardrooms across India, Archana&rsquo;s
                path began by accident, a customer-support executive asked to train a batch
                of new hires. She never went back to the desk.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="mt-5 text-lg leading-relaxed text-ink/70">
                A decade on, she has trained 15,000+ people across India, built a reading
                community of 50+ members, grown a 7,000-strong YouTube audience, and stepped
                onto stages from Chennai to abroad, an internationally trained facilitator and
                certified PoSH trainer who still believes learning should feel like joy.
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <Link href="/about" className="group mt-9 inline-flex items-center gap-3 text-ink">
                <span className="link-underline">Read the studio story</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reach */}
      <Reach />

      {/* Approach */}
      <section className="border-y border-ink/15 bg-paper py-24 md:py-36">
        <div className="mx-auto max-w-edge px-5 md:px-10">
          <Reveal>
            <p className="eyebrow text-gold-deep">(How we work)</p>
          </Reveal>
          <AnimatedText
            text="No two briefs are the same. The method is."
            className="mt-5 max-w-3xl font-display text-4xl font-normal leading-tight tracking-tight text-ink md:text-6xl"
          />
          <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <Reveal key={step.no} delay={i * 0.08}>
                <div className="border-t border-gold/40 pt-5">
                  <span className="font-mono text-sm text-gold-deep">{step.no}</span>
                  <h3 className="mt-4 font-display text-xl font-medium text-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <Recognitions />

      {/* Testimonials */}
      <section className="mx-auto max-w-edge px-5 py-24 md:px-10 md:py-36">
        <Testimonials />
      </section>
    </>
  );
}
