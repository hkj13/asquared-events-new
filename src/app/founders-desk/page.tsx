import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { EnquiryBanner, SectionHeading, Watermark } from "@/components/ui";
import { BOOK_CLUB, FOUNDER } from "@/lib/content";
import { MEDIA } from "@/lib/media";
import { formatDate } from "@/lib/format";
import { getReflections, getUpcomingWorkshops } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Founder's Desk",
  description:
    "Archana Chandrasekar, founder of Asquared & Co.: her journey, philosophy and reflections on human behaviour, leadership agility and resilient cultures, plus The Magic Book Club.",
};

export default async function FoundersDeskPage() {
  const [reflections, upcoming] = await Promise.all([getReflections(), getUpcomingWorkshops()]);
  const [lead, ...rest] = reflections;
  const nextCircle = upcoming.find((w) => w.format === "Book Club");

  return (
    <>
      {/* A. Founder's narrative profile */}
      <header className="relative overflow-hidden border-b border-divider">
        <Watermark className="absolute -right-24 bottom-0 hidden h-auto w-[560px] opacity-[0.035] md:block" />
        <div className="relative mx-auto grid max-w-edge gap-12 px-5 pb-20 pt-36 md:grid-cols-12 md:px-10 md:pb-28 md:pt-44">
          <Reveal className="md:col-span-5">
            <Photo
              media={MEDIA.founderProfile}
              alt="Archana Chandrasekar"
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
          <div className="md:col-span-6 md:col-start-7 md:self-center">
            <Reveal>
              <p className="eyebrow">Founder&rsquo;s Desk</p>
              <h1 className="h-display mt-5 text-5xl md:text-7xl">Archana Chandrasekar</h1>
              <p className="mt-3 text-sm uppercase tracking-[0.18em] text-slate">
                Founder, Asquared &amp; Co. · Facilitator · HR Advisor
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <figure className="mt-10 border-l-2 border-champagne pl-6">
                <p className="eyebrow">Core philosophy</p>
                <blockquote className="mt-3 font-serif text-2xl italic leading-snug text-ink md:text-3xl">
                  &ldquo;{FOUNDER.philosophy}&rdquo;
                </blockquote>
              </figure>
            </Reveal>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionHeading eyebrow="The journey" title="From an accidental trainer to a founder-led platform." />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate">
              {FOUNDER.narrative.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <div className="mt-10 border border-divider bg-card p-8">
                <p className="eyebrow">The vision for Asquared &amp; Co.</p>
                <p className="mt-4 font-serif text-2xl leading-snug text-ink">{FOUNDER.vision}</p>
              </div>
            </Reveal>
          </div>
          <aside className="md:col-span-4 md:col-start-9">
            <Reveal>
              <Photo media={MEDIA.founderStage} sizes="(max-width: 768px) 100vw, 30vw" className="aspect-[4/5] w-full" />
              <p className="eyebrow mt-10">Credentials</p>
              <ul className="mt-4 divide-y divide-divider border-y border-divider">
                {FOUNDER.credentials.map((c) => (
                  <li key={c} className="flex gap-3 py-3.5 text-sm text-ink">
                    <span className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rotate-45 bg-champagne" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <Reveal>
            <p className="eyebrow">Milestones</p>
          </Reveal>
          <ol className="mt-8 grid gap-px border border-divider bg-divider sm:grid-cols-2 lg:grid-cols-3">
            {FOUNDER.journey.map((t, i) => (
              <Reveal key={t.year} delay={(i % 3) * 0.05} className="bg-card">
                <li className="h-full p-7">
                  <span className="font-serif text-3xl font-medium text-champagne-deep">{t.year}</span>
                  <h3 className="mt-3 font-serif text-xl font-medium text-ink">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{t.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* B. Leadership reflections & articles */}
      <section id="reflections" className="scroll-mt-20 border-y border-divider bg-card/60">
        <div className="section">
          <SectionHeading
            eyebrow="Leadership reflections"
            title="Notes on people, leadership and culture."
            intro="Short essays by Archana on human behaviour in the modern workplace, leadership agility and continuous learning, and building resilient corporate cultures."
          />

          {lead ? (
            <>
              <Reveal>
                <Link
                  href={`/founders-desk/${lead.slug}`}
                  className="group mt-14 grid gap-8 border border-divider bg-card p-8 transition-colors hover:border-champagne md:grid-cols-12 md:p-12"
                >
                  <div className="md:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne-deep">
                      {lead.theme} · {lead.readTime} read
                    </p>
                    <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-ink md:text-5xl">
                      {lead.title}
                    </h3>
                    <p className="mt-5 text-lg leading-relaxed text-slate">{lead.excerpt}</p>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink">
                      <span className="link-underline">Read the essay</span>
                      <span className="text-champagne transition-transform group-hover:translate-x-1" aria-hidden>
                        &rarr;
                      </span>
                    </span>
                  </div>
                  <blockquote className="border-t border-divider pt-6 font-serif text-2xl italic leading-snug text-ink md:col-span-4 md:col-start-9 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    &ldquo;{lead.quote}&rdquo;
                  </blockquote>
                </Link>
              </Reveal>

              {rest.length > 0 && (
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {rest.map((r, i) => (
                    <Reveal key={r.id} delay={i * 0.06}>
                      <Link
                        href={`/founders-desk/${r.slug}`}
                        className="group flex h-full flex-col border border-divider bg-card p-7 transition-colors hover:border-champagne"
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne-deep">{r.theme}</p>
                        <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-ink">{r.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate">{r.excerpt}</p>
                        <p className="mt-auto pt-6 text-xs text-slate/80">
                          {formatDate(r.date, { day: undefined })} · {r.readTime} read
                        </p>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="mt-12 text-slate">New reflections are on their way.</p>
          )}
        </div>
      </section>

      {/* C. The Magic Book Club */}
      <section id="magic-book-club" className="section scroll-mt-20">
        <div className="grid items-center gap-14 md:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 md:col-span-6">
            <Reveal className="col-span-2">
              <Photo media={MEDIA.bookClubLead} sizes="(max-width: 768px) 100vw, 48vw" className="aspect-[16/10] w-full" />
            </Reveal>
            <Reveal delay={0.06}>
              <Photo media={MEDIA.bookClubHost} sizes="(max-width: 768px) 50vw, 24vw" className="aspect-square w-full" />
            </Reveal>
            <Reveal delay={0.12}>
              <Photo media={MEDIA.bookClubReading} sizes="(max-width: 768px) 50vw, 24vw" className="aspect-square w-full" />
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <SectionHeading eyebrow="A community initiative" title={BOOK_CLUB.title} />
            <Reveal delay={0.06}>
              <p className="mt-4 font-serif text-xl italic text-champagne-deep">{BOOK_CLUB.tagline}</p>
              {BOOK_CLUB.body.map((p) => (
                <p key={p} className="mt-5 leading-relaxed text-slate">
                  {p}
                </p>
              ))}
              <ul className="mt-8 grid grid-cols-3 gap-4 border-t border-divider pt-6">
                {BOOK_CLUB.focus.map((f) => (
                  <li key={f} className="font-serif text-lg leading-snug text-ink">
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.12}>
              {nextCircle && (
                <p className="mt-8 text-sm text-slate">
                  Next circle:{" "}
                  <Link href={`/workshops/${nextCircle.slug}`} className="link-underline font-medium text-ink">
                    {nextCircle.title}, {formatDate(nextCircle.date, { year: undefined })}
                  </Link>
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-3 [&>*]:whitespace-nowrap">
                <Link href={nextCircle ? `/workshops/${nextCircle.slug}` : "/workshops"} className="btn-primary">
                  Join a Discussion
                </Link>
                <Link
                  href="/enquire?service=partnerships&need=Corporate%20Book%20Circle%20Sponsorship"
                  className="btn-outline"
                >
                  Sponsor a Corporate Book Circle
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <EnquiryBanner
        title="Invite Archana to your stage or boardroom."
        body="For keynotes, leadership conversations and strategic partnerships, write to the founder's office."
        cta="Contact the Founder's Office"
        href="/enquire?service=partnerships&need=Speaking%20Engagement%20%2F%20Keynote"
      />
    </>
  );
}
