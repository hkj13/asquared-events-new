import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import RegisterPanel from "@/components/RegisterPanel";
import { formatDate, formatINR, formatTime, seatLabel, seatsLeft } from "@/lib/format";
import { razorpayConfigured } from "@/lib/razorpay";
import { getWorkshop, todayIST } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const w = await getWorkshop(params.slug);
  if (!w) return {};
  return {
    title: w.title,
    description: w.summary,
    openGraph: w.image && w.image.startsWith("/") ? { images: [{ url: w.image }] } : undefined,
  };
}

export default async function WorkshopDetail({ params }: { params: { slug: string } }) {
  const w = await getWorkshop(params.slug);
  if (!w) notFound();
  const past = w.date < todayIST();
  const left = seatsLeft(w);

  const facts: [string, string][] = [
    ["Date", formatDate(w.date, { weekday: "long" })],
    ["Time", `${formatTime(w.startTime)} – ${formatTime(w.endTime)} IST`],
    ["Format", `${w.format} · ${w.mode}`],
    ["Location", w.location],
    ["Fee", w.price > 0 ? `${formatINR(w.price)} per seat` : "Complimentary"],
    ["Availability", past ? "This session has concluded" : seatLabel(w)],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: w.title,
    description: w.summary,
    startDate: `${w.date}T${w.startTime}:00+05:30`,
    endDate: `${w.date}T${w.endTime}:00+05:30`,
    eventAttendanceMode:
      w.mode === "Virtual"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : w.mode === "Hybrid"
          ? "https://schema.org/MixedEventAttendanceMode"
          : "https://schema.org/OfflineEventAttendanceMode",
    location: w.mode === "Virtual" ? { "@type": "VirtualLocation", url: "https://asquared.co.in/workshops/" + w.slug } : { "@type": "Place", name: w.location, address: w.location },
    organizer: { "@type": "Organization", name: "Asquared & Co.", url: "https://asquared.co.in" },
    performer: { "@type": "Person", name: w.trainerName },
    offers: {
      "@type": "Offer",
      price: w.price,
      priceCurrency: "INR",
      availability: left > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      url: "https://asquared.co.in/workshops/" + w.slug,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-edge px-5 pb-24 pt-32 md:px-10 md:pt-40">
        <Reveal>
          <Link href="/workshops" className="group inline-flex items-center gap-2 text-sm text-slate">
            <span className="transition-transform group-hover:-translate-x-1" aria-hidden>&larr;</span>
            <span className="link-underline">All workshops</span>
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          {/* Overview */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">{w.format}</p>
              <h1 className="h-display mt-4 text-4xl md:text-6xl">{w.title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-slate">{w.summary}</p>
            </Reveal>

            <Reveal delay={0.06}>
              <Photo src={w.image || null} label={w.title} position="center 25%" priority sizes="(max-width: 1024px) 100vw, 58vw" className="mt-10 aspect-[16/9] w-full" />
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-10 grid border-t border-divider sm:grid-cols-2">
                {facts.map(([k, v]) => (
                  <div key={k} className="border-b border-divider py-4 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                    <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate/80">{k}</dt>
                    <dd className="mt-1 text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {w.takeaways.length > 0 && (
              <Block title="Key takeaways">
                <ul className="space-y-3">
                  {w.takeaways.map((t) => (
                    <li key={t} className="flex gap-3 leading-relaxed text-slate">
                      <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-champagne" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {w.curriculum.length > 0 && (
              <Block title="Detailed curriculum">
                <ol className="divide-y divide-divider border-y border-divider">
                  {w.curriculum.map((c, i) => {
                    const [head, ...rest] = c.split(": ");
                    return (
                      <li key={c} className="grid grid-cols-[3rem,1fr] gap-2 py-4">
                        <span className="font-serif text-2xl text-champagne">{String(i + 1).padStart(2, "0")}</span>
                        <span className="leading-relaxed text-ink">
                          {rest.length ? (
                            <>
                              <strong className="font-semibold">{head}:</strong>{" "}
                              <span className="text-slate">{rest.join(": ")}</span>
                            </>
                          ) : (
                            c
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </Block>
            )}

            <div className="grid gap-10 md:grid-cols-2">
              {w.audience.length > 0 && (
                <Block title="Who it's for">
                  <ul className="space-y-2 text-slate">
                    {w.audience.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                </Block>
              )}
              {w.prerequisites.length > 0 && (
                <Block title="Prerequisites">
                  <ul className="space-y-2 text-slate">
                    {w.prerequisites.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </Block>
              )}
            </div>

            <Block title="Your facilitator">
              <div className="border border-divider bg-card p-7">
                <p className="font-serif text-2xl text-ink">{w.trainerName}</p>
                <p className="mt-3 leading-relaxed text-slate">{w.trainerBio}</p>
                {w.trainerName.includes("Archana") && (
                  <Link href="/founders-desk" className="link-underline mt-4 inline-block text-sm font-medium text-ink">
                    Read more on the Founder&rsquo;s Desk
                  </Link>
                )}
              </div>
            </Block>
          </div>

          {/* Checkout */}
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <RegisterPanel
                slug={w.slug}
                title={w.title}
                price={w.price}
                seatsLeft={past ? 0 : left}
                open={!past && w.registrationOpen}
                paymentsLive={razorpayConfigured()}
              />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="mt-14">
        <h2 className="mb-5 font-serif text-3xl font-medium text-ink">{title}</h2>
        {children}
      </section>
    </Reveal>
  );
}
