import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Corporate events, training & development, virtual & hybrid production, workshops, celebrations and brand activations — the full Asquared range.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Six disciplines, one obsession with the outcome."
        intro="We're deliberately not a full-service everything-shop. These are the six things we do properly — and we'd rather turn down the seventh than do it badly."
      />

      <div className="mx-auto max-w-edge px-5 md:px-10">
        {services.map((s) => (
          <section
            key={s.slug}
            id={s.slug}
            className="scroll-mt-28 border-t border-ink/15 py-16 md:py-24"
          >
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <Reveal>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-gold-deep">{s.index}</span>
                    <p className="eyebrow text-ink/50">{s.kicker}</p>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-ink md:text-5xl">
                    {s.title}
                  </h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-sand">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              </div>

              <div className="md:col-span-6 md:col-start-7 md:pt-2">
                <Reveal delay={0.1}>
                  <p className="text-xl leading-relaxed text-ink/80 md:text-2xl md:leading-relaxed">
                    {s.blurb}
                  </p>
                  <p className="mt-6 text-base leading-relaxed text-ink/65">{s.detail}</p>
                </Reveal>
                <Reveal delay={0.2}>
                  <ul className="mt-9 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {s.capabilities.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-3 border-b border-ink/10 pb-3 text-sm text-ink/75"
                      >
                        <span className="mt-1 text-gold">&#10022;</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.3}>
                  <a
                    href={whatsappLink(`Hi Asquared — I'm interested in ${s.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-9 inline-flex items-center gap-3 text-ink"
                  >
                    <span className="link-underline">Enquire about {s.title.split(" ")[0].toLowerCase()}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                  </a>
                </Reveal>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="mx-auto max-w-edge px-5 py-24 md:px-10">
        <div className="border-t border-ink/15 pt-10">
          <p className="max-w-2xl font-display text-2xl font-light italic leading-snug text-ink md:text-3xl">
            Not sure which of these you need? That&rsquo;s usually a sign the brief is
            still forming — which is exactly the conversation we like to start with.
          </p>
          <Link href="/contact" className="group mt-8 inline-flex items-center gap-3 text-ink">
            <span className="link-underline">Let&rsquo;s figure it out together</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}
