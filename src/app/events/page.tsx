import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import GalleryGrid from "@/components/GalleryGrid";
import { EnquiryBanner, SectionHeading } from "@/components/ui";
import { EVENTS } from "@/lib/content";
import { EVENT_GALLERY, MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  title: "Asquared Events",
  description:
    "Corporate events and offsites, team building, pop-ups, brand activations and author events: corporate gatherings designed as meaningful experiences.",
};

const PLAN_HREF = "/enquire?service=events";

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Asquared Events · Engagement & Community"
        title="Gatherings with purpose."
        intro={EVENTS.intro}
        media={MEDIA.eventsHero}
        cta={{ label: "Plan Your Event With Us", href: PLAN_HREF }}
      />

      {/* Event portfolio & scopes */}
      <section className="section">
        <SectionHeading
          eyebrow="Event portfolio & scopes"
          title="From boardroom offsites to literary evenings."
        />
        <div className="mt-16 space-y-20 md:space-y-28">
          {EVENTS.portfolio.map((e, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={e.title} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                <Reveal className={`md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                  <Photo media={e.media} sizes="(max-width: 768px) 100vw, 50vw" className="aspect-[3/2] w-full" />
                </Reveal>
                <Reveal
                  delay={0.08}
                  className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}
                >
                  <span className="font-serif text-lg italic text-champagne-deep">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">{e.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-slate">{e.body}</p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual gallery grid */}
      <section className="border-t border-divider bg-card/60">
        <div className="section">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Gallery" title="Rooms we have set." />
            <Reveal>
              <p className="max-w-sm text-sm text-slate">
                Event setups, audience engagement and retreats from recent Asquared gatherings.
              </p>
            </Reveal>
          </div>
          <GalleryGrid items={EVENT_GALLERY} />
        </div>
      </section>

      <EnquiryBanner
        title="Let's design your next gathering."
        body="Share the occasion, audience and outcome you have in mind. Our event planning team will come back with concepts, logistics and a clear plan."
        cta="Plan Your Event With Us"
        href={PLAN_HREF}
      />
    </>
  );
}
