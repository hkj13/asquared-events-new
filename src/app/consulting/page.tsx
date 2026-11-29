import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { EnquiryBanner, SectionHeading } from "@/components/ui";
import { CONSULTING } from "@/lib/content";
import { MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  title: "Asquared Consulting",
  description:
    "Strategic HR, organizational development, PoSH compliance and L&D system consulting for enterprises and scaling organizations.",
};

const CONSULT_HREF = "/enquire?service=consulting";

export default function ConsultingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Asquared Consulting · Organizational Architecture"
        title="Advisory for organizations built to scale."
        intro={CONSULTING.intro}
        media={MEDIA.consultingHero}
        cta={{ label: "Book an Advisory Consultation", href: CONSULT_HREF }}
      />

      {/* Practice structure */}
      <section className="section">
        <SectionHeading
          align="center"
          eyebrow="Practice structure"
          title="Three core service domains."
          intro="Senior, founder-led advisory spanning business HR, compliance and learning systems."
        />
        <Reveal>
          <div className="mx-auto mt-16 max-w-5xl" aria-hidden>
            <div className="mx-auto w-fit border border-ink bg-ink px-8 py-4 font-serif text-xl text-canvas">
              Asquared Consulting
            </div>
            <div className="mx-auto h-8 w-px bg-champagne" />
            <div className="relative mx-[16.66%] hidden h-px bg-champagne md:block" />
            <div className="grid gap-4 md:grid-cols-3">
              {CONSULTING.domains.map((d) => (
                <div key={d.key} className="flex flex-col items-center">
                  <div className="hidden h-8 w-px bg-champagne md:block" />
                  <a
                    href={`#domain-${d.key}`}
                    className="w-full border border-champagne/70 bg-card px-5 py-4 text-center font-serif text-lg text-ink transition-colors hover:bg-champagne-soft"
                  >
                    {d.title}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Core service domains */}
      <section className="border-t border-divider bg-card/60">
        <div className="section !pt-20">
          <p className="eyebrow">Core service domains</p>
          <div className="mt-8">
            {CONSULTING.domains.map((d, i) => (
              <Reveal key={d.key} delay={i * 0.05}>
                <article
                  id={`domain-${d.key}`}
                  className="grid scroll-mt-28 gap-6 border-t border-divider py-12 md:grid-cols-12 md:py-14"
                >
                  <div className="md:col-span-5">
                    <span className="font-serif text-5xl font-medium leading-none text-champagne">{d.key}.</span>
                    <h2 className="mt-4 font-serif text-3xl font-medium text-ink md:text-4xl">{d.title}</h2>
                  </div>
                  <ul className="space-y-4 md:col-span-7">
                    {d.points.map((p) => {
                      const [lead, ...rest] = p.split(": ");
                      return (
                        <li key={p} className="flex gap-4 border-b border-divider pb-4 leading-relaxed text-slate last:border-b-0">
                          <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-champagne" aria-hidden />
                          <span>
                            {rest.length ? (
                              <>
                                <strong className="font-semibold text-ink">{lead}:</strong> {rest.join(": ")}
                              </>
                            ) : (
                              p
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach strip */}
      <section className="section">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <Photo media={MEDIA.consultingAdvisory} sizes="(max-width: 768px) 100vw, 40vw" className="aspect-[4/3] w-full" />
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <SectionHeading
              eyebrow="How we engage"
              title="Diagnose. Design. Embed."
              intro="Every advisory engagement begins with a confidential diagnostic conversation led by the founder, followed by a scoped proposal, clear deliverables and a sustainment plan your teams can own."
            />
          </div>
        </div>
      </section>

      <EnquiryBanner
        title="A confidential conversation is the first step."
        body="Consulting enquiries are reviewed personally by the founder and our senior advisory team."
        cta="Book an Advisory Consultation"
        href={CONSULT_HREF}
      />
    </>
  );
}
