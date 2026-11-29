import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, Clock, MapPin, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import EventCard from "@/components/EventCard";
import { EnquiryBanner } from "@/components/ui";
import { EVENTS, getEvent, isPast } from "@/lib/catalog";
import { formatDate, formatTime } from "@/lib/format";
import { CONTACT, SITE_URL, whatsappLink } from "@/lib/site";

export const revalidate = 3600;

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const e = getEvent(params.slug);
  if (!e) return {};
  return {
    title: e.title,
    description: `${e.tagline}. ${formatDate(e.date)}, ${formatTime(e.startTime)}, ${e.venue}, ${e.city}.`,
    openGraph: { images: [{ url: e.poster }] },
  };
}

export default function EventPage({ params }: { params: { slug: string } }) {
  const e = getEvent(params.slug);
  if (!e) notFound();
  const past = isPast(e);
  const when = `${formatDate(e.date, { weekday: "long" })}, ${formatTime(e.startTime)} – ${formatTime(e.endTime)}`;
  const rsvp = [`Hello Asquared, I'd like to reserve a spot for ${e.title}.`, `Date: ${when}`, `Venue: ${e.venue}, ${e.city}`, "", "Name:", "Phone:", "Number of guests:"].join("\n");
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`RSVP: ${e.title} (${formatDate(e.date)})`)}&body=${encodeURIComponent(rsvp)}`;
  const others = EVENTS.filter((x) => x.slug !== e.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.summary,
    startDate: `${e.date}T${e.startTime}:00+05:30`,
    endDate: `${e.date}T${e.endTime}:00+05:30`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: `${e.venue}, ${e.city}`, address: `${e.venue}, ${e.city}, India` },
    image: [`${SITE_URL}${e.poster}`],
    organizer: { "@type": "Organization", name: "Asquared & Co.", url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-edge px-5 pb-24 pt-32 md:px-10 md:pt-40">
        <Reveal>
          <Link href="/events#calendar" className="group inline-flex items-center gap-2 text-sm text-slate">
            <span className="transition-transform group-hover:-translate-x-1" aria-hidden>&larr;</span>
            <span className="link-underline">All events</span>
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          {/* Poster, shown in full */}
          <Reveal className="lg:col-span-5">
            <a href={e.poster} target="_blank" rel="noopener noreferrer" className="block border border-divider bg-card p-3" aria-label="Open the full poster">
              <Image
                src={e.poster}
                alt={`${e.title} poster`}
                width={e.posterSize[0]}
                height={e.posterSize[1]}
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-auto w-full"
              />
            </a>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className={`inline-block px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] ${past ? "bg-mist text-slate" : "bg-ink text-canvas"}`}>
                {past ? "Recently hosted" : "Upcoming event"}
              </p>
              <p className="eyebrow mt-6">Asquared presents</p>
              <h1 className="h-display mt-3 text-5xl md:text-6xl">{e.title}</h1>
              <p className="mt-3 font-serif text-2xl italic text-champagne-deep">{e.tagline}</p>
              <p className="mt-6 text-lg leading-relaxed text-slate">{e.summary}</p>
            </Reveal>

            <Reveal delay={0.06}>
              <ul className="mt-8 grid border-y border-divider sm:grid-cols-3">
                {[
                  { Icon: CalendarDays, k: "Date", v: formatDate(e.date, { weekday: "long" }) },
                  { Icon: Clock, k: "Time", v: `${formatTime(e.startTime)} – ${formatTime(e.endTime)}` },
                  { Icon: MapPin, k: "Venue", v: `${e.venue}, ${e.city}` },
                ].map(({ Icon, k, v }) => (
                  <li key={k} className="flex gap-3 py-4 sm:border-l sm:border-divider sm:px-4 sm:first:border-l-0 sm:first:pl-0">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden />
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate/80">{k}</span>
                      <span className="mt-0.5 block text-sm text-ink">{v}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {e.audience && (
                <p className="mt-5 flex items-center gap-2.5 text-sm font-medium text-ink">
                  <Users className="h-5 w-5 text-champagne" strokeWidth={1.5} aria-hidden />
                  {e.audience}
                </p>
              )}
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <List title="Event highlights" items={e.highlights} />
                {e.whyJoin && <List title="Why join?" items={e.whyJoin} />}
                {e.included && <List title="What's included" items={e.included} />}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-12 border border-divider bg-card p-6 md:p-8">
                {past ? (
                  <>
                    <p className="font-serif text-2xl text-ink">Missed this one?</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      Tell us you&rsquo;d like to be invited to the next edition, or bring it to your community or organization.
                    </p>
                    <Link href="/enquire?service=events" className="btn-primary mt-6">
                      Ask About the Next Edition
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="font-serif text-2xl text-ink">Reserve your spot</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      Send us a quick RSVP and our team will confirm your place and share the details.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a href={whatsappLink(rsvp)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                        RSVP on WhatsApp
                      </a>
                      <a href={mail} className="btn-outline">
                        RSVP by Email
                      </a>
                    </div>
                    <p className="mt-4 text-xs text-slate">
                      Or call us on{" "}
                      <a href={`tel:${CONTACT.phoneRaw}`} className="link-underline text-ink">
                        {CONTACT.phone}
                      </a>
                    </p>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {others.length > 0 && (
          <section className="mt-24 border-t border-divider pt-14">
            <p className="eyebrow">More from Asquared</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <EventCard key={o.slug} e={o} past={isPast(o)} />
              ))}
            </div>
          </section>
        )}
      </div>
      <EnquiryBanner
        title="Planning a gathering of your own?"
        body="From intimate community mornings to corporate offsites, our events team designs experiences people remember."
        cta="Plan Your Event With Us"
        href="/enquire?service=events"
      />
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-serif text-xl font-medium text-ink">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((x) => (
          <li key={x} className="flex gap-2.5 text-sm text-slate">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" strokeWidth={2} aria-hidden />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}
