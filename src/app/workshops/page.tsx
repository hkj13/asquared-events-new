import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import WorkshopCard from "@/components/WorkshopCard";
import { EnquiryBanner } from "@/components/ui";
import { WORKSHOP_FORMATS } from "@/lib/types";
import { getUpcomingWorkshops } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Workshops & Registration",
  description:
    "Public workshops, masterclasses and Magic Book Club circles by Asquared & Co. See dates, seat availability and register online.",
};

export default async function WorkshopsPage({ searchParams }: { searchParams: { format?: string } }) {
  const all = await getUpcomingWorkshops();
  const formats = WORKSHOP_FORMATS.filter((f) => all.some((w) => w.format === f));
  const active = formats.find((f) => f === searchParams.format);
  const list = active ? all.filter((w) => w.format === active) : all;

  return (
    <>
      <PageHeader
        eyebrow="Workshops & Registration"
        title="Open programmes, live seat availability."
        intro="Public-facing workshops, masterclasses and ticketed gatherings led by Archana Chandrasekar and the Asquared faculty. Reserve your seat online in a few steps."
      />

      <section className="section !pt-14">
        {formats.length > 1 && (
          <Reveal>
            <nav aria-label="Filter by format" className="mb-10 flex flex-wrap gap-2">
              {[undefined, ...formats].map((f) => {
                const on = f === active;
                return (
                  <Link
                    key={f ?? "all"}
                    href={f ? `/workshops?format=${encodeURIComponent(f)}` : "/workshops"}
                    scroll={false}
                    aria-current={on ? "page" : undefined}
                    className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      on ? "border-ink bg-ink text-canvas" : "border-divider bg-card text-slate hover:border-champagne hover:text-ink"
                    }`}
                  >
                    {f ?? "All"}
                  </Link>
                );
              })}
            </nav>
          </Reveal>
        )}

        {list.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((w, i) => (
              <Reveal key={w.id} delay={(i % 3) * 0.06}>
                <WorkshopCard w={w} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="border border-divider bg-card p-12 text-center">
            <p className="font-serif text-3xl text-ink">New dates are being finalised.</p>
            <p className="mx-auto mt-3 max-w-md text-slate">
              Register your interest and we&rsquo;ll write to you as soon as the next programme opens.
            </p>
            <Link
              href={`/enquire?service=learning&need=${encodeURIComponent("Public Workshop / Masterclass Seat")}`}
              className="btn-primary mt-8"
            >
              Register Interest
            </Link>
          </div>
        )}

        <Reveal>
          <div className="mt-16 grid gap-8 border-t border-divider pt-10 text-sm text-slate md:grid-cols-3">
            <p>
              <span className="block font-serif text-xl text-ink">Secure booking</span>
              Payments are processed through Razorpay: UPI, cards, net banking and wallets.
            </p>
            <p>
              <span className="block font-serif text-xl text-ink">Instant confirmation</span>
              A receipt is issued on screen and by email as soon as your seat is confirmed.
            </p>
            <p>
              <span className="block font-serif text-xl text-ink">For teams</span>
              Booking for a larger group, or want a private cohort?{" "}
              <Link href="/enquire?service=learning" className="link-underline text-ink">
                Talk to the training desk
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </section>

      <EnquiryBanner
        title="Prefer a private cohort for your team?"
        body="Any public programme can be delivered in-house, adapted to your organization's context and competency framework."
        cta="Request Custom Learning Proposal"
        href="/enquire?service=learning"
      />
    </>
  );
}
