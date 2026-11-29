import Link from "next/link";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import WorkshopCard from "@/components/WorkshopCard";
import { ArrowLink, EnquiryBanner, SectionHeading, Watermark } from "@/components/ui";
import { HOME, METRICS, PILLARS, FOUNDER } from "@/lib/content";
import { MEDIA } from "@/lib/media";
import { getFeaturedReflection, getUpcomingWorkshops } from "@/lib/catalog";

// Re-render hourly so past workshops drop off the showcase.
export const revalidate = 3600;

export default function Home() {
  const upcoming = getUpcomingWorkshops(3);
  const featured = getFeaturedReflection();

  return (
    <>
      {/* A. Hero */}
      <section className="relative overflow-hidden">
        <Watermark className="absolute -left-24 top-24 hidden h-auto w-[640px] opacity-[0.035] md:block" />
        <div className="relative mx-auto grid max-w-edge gap-12 px-5 pb-20 pt-32 md:grid-cols-12 md:px-10 md:pb-28 md:pt-40">
          <div className="md:col-span-7 md:self-center">
            <Reveal>
              <p className="eyebrow flex items-center gap-4">
                <span className="inline-block h-px w-10 bg-champagne" aria-hidden />
                Asquared &amp; Co. · Founded by Archana Chandrasekar
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="h-display mt-8 text-[3.4rem] leading-[0.98] sm:text-7xl lg:text-[6.2rem]">
                People.
                <br />
                <span className="italic text-champagne-deep">Possibilities.</span>
                <br />
                Progress.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate md:text-xl">{HOME.subheadline}</p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="#services" className="btn-primary">
                  Explore Services
                </Link>
                <Link href="/enquire" className="btn-outline">
                  Get in Touch
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="md:col-span-5">
            <div className="relative">
              <div className="absolute -right-3 -top-3 hidden h-full w-full border border-champagne/50 md:block" aria-hidden />
              <Photo
                media={MEDIA.hero}
                alt="Archana Chandrasekar, founder of Asquared & Co."
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="aspect-[4/5] w-full"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate">
              Archana Chandrasekar · Founder
            </p>
          </Reveal>
        </div>
      </section>

      {/* B. Founder credibility metric bar */}
      <section aria-label="Founder credentials" className="border-y border-divider bg-card">
        <div className="mx-auto grid max-w-edge divide-y divide-divider px-5 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-10">
          {METRICS.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className="py-9 md:px-8 md:py-12 md:first:pl-0">
                <p className="eyebrow">{m.label}</p>
                <p className="mt-3 font-serif text-3xl font-medium leading-tight text-ink md:text-[2.1rem]">{m.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate">{m.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* C. The three pillar divisions */}
      <section id="services" className="section scroll-mt-20">
        <SectionHeading
          eyebrow="Three divisions, one standard"
          title="An integrated platform for people and organizations."
          intro="Learning builds capability. Consulting builds the architecture that sustains it. Events build the community that makes it stick."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.key} delay={i * 0.08}>
              <Link
                href={p.href}
                className="group flex h-full flex-col border border-divider bg-card transition-colors duration-300 hover:border-champagne"
              >
                <Photo media={p.media} sizes="(max-width: 768px) 100vw, 33vw" className="aspect-[4/3] w-full" />
                <div className="flex flex-1 flex-col p-7">
                  <span className="font-serif text-sm italic text-champagne-deep">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-ink">{p.name}</h3>
                  <dl className="mt-6 space-y-4 border-t border-divider pt-6 text-sm">
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate/80">
                        Strategic focus
                      </dt>
                      <dd className="mt-1 text-ink">{p.focus}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate/80">
                        Core deliverable
                      </dt>
                      <dd className="mt-1 text-ink">{p.deliverable}</dd>
                    </div>
                  </dl>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-ink">
                    <span className="link-underline">Explore {p.name.split(" ")[1]}</span>
                    <span className="text-champagne transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* D. Upcoming events showcase */}
      <section className="border-y border-divider bg-card/60">
        <div className="section">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Upcoming"
              title="Workshops, masterclasses & gatherings."
              intro="Public programmes and community circles open for registration."
            />
            <Reveal>
              <ArrowLink href="/workshops">View all programmes</ArrowLink>
            </Reveal>
          </div>
          {upcoming.length > 0 ? (
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((w, i) => (
                <Reveal key={w.id} delay={i * 0.08}>
                  <WorkshopCard w={w} showImage={false} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="mt-14 border border-divider bg-card p-10 text-center">
                <p className="font-serif text-2xl text-ink">New dates are being finalised.</p>
                <p className="mt-3 text-slate">
                  Register your interest and we&rsquo;ll let you know when the next cohort opens.
                </p>
                <Link href="/enquire?service=learning&need=Public%20Workshop%20%2F%20Masterclass%20Seat" className="btn-outline mt-7">
                  Register Interest
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* E. Founder's Desk preview */}
      <section className="section">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <Photo media={MEDIA.founderPreview} sizes="(max-width: 768px) 100vw, 40vw" className="aspect-[4/5] w-full" />
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow">From the Founder&rsquo;s Desk</p>
              <span className="mt-6 block font-serif text-7xl leading-none text-champagne" aria-hidden>
                &ldquo;
              </span>
              <blockquote className="-mt-6 font-serif text-3xl font-medium italic leading-snug text-ink md:text-[2.6rem]">
                {featured?.quote || FOUNDER.philosophy}
              </blockquote>
              <p className="mt-6 text-sm text-slate">
                Archana Chandrasekar{featured ? <>, on <span className="text-ink">{featured.theme.toLowerCase()}</span></> : null}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
                {featured && <ArrowLink href={`/founders-desk/${featured.slug}`}>Read the full reflection</ArrowLink>}
                <ArrowLink href="/founders-desk">Visit the Founder&rsquo;s Desk</ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* F. Global enquiry CTA banner */}
      <EnquiryBanner />
    </>
  );
}
