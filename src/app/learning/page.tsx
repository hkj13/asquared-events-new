import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { ArrowLink, EnquiryBanner, SectionHeading } from "@/components/ui";
import { LEARNING } from "@/lib/content";
import { MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  title: "Asquared Learning",
  description:
    "Leadership & behavioural development, corporate training, Train-the-Trainer certification, AI-enabled learning design and interactive workshops by Asquared & Co.",
};

const PROPOSAL_HREF = "/enquire?service=learning";

export default function LearningPage() {
  return (
    <>
      <PageHeader
        eyebrow="Asquared Learning · Capability & Skill Building"
        title="Learning that changes how people lead."
        intro={LEARNING.intro}
        media={MEDIA.learningHero}
        cta={{ label: "Request Custom Learning Proposal", href: PROPOSAL_HREF }}
      />

      {/* Program offerings & pillars */}
      <section className="section">
        <SectionHeading
          eyebrow="Program offerings"
          title="Five pillars of capability."
          intro="Every programme is facilitated rather than lectured, built around your context, and designed for the behaviour you want to see on an ordinary working day."
        />
        <div className="mt-16 grid gap-px border border-divider bg-divider md:grid-cols-2 lg:grid-cols-3">
          {LEARNING.offerings.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 0.06} className="bg-card">
              <div className="flex h-full flex-col p-8 md:p-10">
                <span className="font-serif text-lg italic text-champagne-deep">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-ink">{o.title}</h3>
                <p className="mt-4 leading-relaxed text-slate">{o.body}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.12} className="bg-ink">
            <Link href={PROPOSAL_HREF} className="group flex h-full flex-col justify-between p-8 text-canvas md:p-10">
              <p className="font-serif text-2xl leading-snug">
                Need something bespoke? We design programmes around your competency framework.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
                <span className="link-underline">Request a proposal</span>
                <span className="text-champagne transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                  &rarr;
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Imagery */}
      <section className="mx-auto max-w-edge px-5 md:px-10">
        <div className="grid gap-4 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <Photo media={MEDIA.learningDelivery} sizes="(max-width: 768px) 100vw, 58vw" className="aspect-[16/10] w-full" />
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5">
            <Photo media={MEDIA.learningWorkshop} sizes="(max-width: 768px) 100vw, 40vw" className="aspect-[16/10] w-full md:aspect-auto md:h-full" />
          </Reveal>
        </div>
      </section>

      {/* Engagement model & methodology */}
      <section className="section">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHeading
              eyebrow="Engagement model"
              title="A methodology built for impact."
              intro="Four disciplined stages take every engagement from business need to measurable behaviour change."
            />
            <Reveal delay={0.1}>
              <Photo media={MEDIA.learningCampus} sizes="(max-width: 768px) 100vw, 30vw" className="mt-10 hidden aspect-[4/3] w-full md:block" />
            </Reveal>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {LEARNING.method.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <li className="grid grid-cols-[2.5rem,1fr] gap-4 border-t border-divider py-9 last:border-b md:grid-cols-[3.5rem,1fr] md:gap-6">
                  <span className="font-serif text-5xl font-medium leading-none text-champagne">{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-ink md:text-3xl">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate">{s.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal>
          <div className="mt-16 flex flex-col items-start gap-6 border border-divider bg-card p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="font-serif text-2xl text-ink">Join us at a public gathering</p>
              <p className="mt-1 text-slate">Upcoming Asquared events and community experiences are listed on our event calendar.</p>
            </div>
            <ArrowLink href="/events#calendar">View the event calendar</ArrowLink>
          </div>
        </Reveal>
      </section>

      <EnquiryBanner
        title="Build capability that outlasts the workshop."
        body="Share your competency gaps, audience and timelines. Our training desk will respond with a programme architecture and proposal."
        cta="Request Custom Learning Proposal"
        href={PROPOSAL_HREF}
      />
    </>
  );
}
