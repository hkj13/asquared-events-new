import Link from "next/link";
import { ROUTING } from "@/lib/enquiry";
import { formatDate, formatINR, formatTime, seatLabel, seatsLeft } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import type { Workshop } from "@/lib/types";

/* Seat reservation panel for a workshop. Sends a pre-filled seat request to
 * the training desk by email or WhatsApp; the team confirms personally. */
export default function ReservePanel({ w, past }: { w: Workshop; past: boolean }) {
  const left = seatsLeft(w);
  const open = !past && w.registrationOpen && left > 0;

  if (!open) {
    return (
      <div className="border border-divider bg-card p-7">
        <p className="eyebrow">{past ? "Session concluded" : left === 0 ? "Fully booked" : "Registration closed"}</p>
        <p className="mt-3 font-serif text-2xl text-ink">Join the waitlist</p>
        <p className="mt-2 text-sm leading-relaxed text-slate">
          We&rsquo;ll let you know if a seat opens or when the next cohort is scheduled.
        </p>
        <Link
          href={`/enquire?service=learning&need=${encodeURIComponent("Public Workshop / Masterclass Seat")}`}
          className="btn-outline mt-6 w-full"
        >
          Join the Waitlist
        </Link>
      </div>
    );
  }

  const when = `${formatDate(w.date, { weekday: "long" })}, ${formatTime(w.startTime)} IST`;
  const request = [
    `I'd like to reserve a seat for: ${w.title}`,
    `Date: ${when}`,
    "",
    "Name: ",
    "Phone: ",
    "Organization: ",
    "Number of seats: 1",
  ].join("\n");
  const desk = ROUTING.learning;
  const mail = `mailto:${desk.email}?subject=${encodeURIComponent(
    `[${desk.desk}] Seat reservation: ${w.title} (${formatDate(w.date)})`
  )}&body=${encodeURIComponent(request)}`;

  return (
    <div className="border border-divider bg-card">
      <div className="border-b border-divider p-6 md:p-7">
        <p className="eyebrow">Reserve your seat</p>
        <p className="mt-3 font-serif text-3xl text-ink">{w.price > 0 ? formatINR(w.price) : "Complimentary"}</p>
        {w.price > 0 && <p className="text-xs text-slate">per seat</p>}
        <p className={`mt-3 text-sm font-medium ${left <= 5 ? "text-champagne-deep" : "text-slate"}`}>{seatLabel(w)}</p>
      </div>
      <div className="space-y-3 p-6 md:p-7">
        <a href={mail} className="btn-primary w-full">
          Reserve by Email
        </a>
        <a href={whatsappLink(request)} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
          Reserve on WhatsApp
        </a>
        <p className="pt-2 text-xs leading-relaxed text-slate">
          Your request goes to our training desk, who will confirm your seat and share
          {w.price > 0 ? " payment and" : ""} joining details.
        </p>
        <p className="border-t border-divider pt-4 text-xs text-slate">
          Booking for a team?{" "}
          <Link href="/enquire?service=learning" className="link-underline text-ink">
            Request a private cohort
          </Link>
        </p>
      </div>
    </div>
  );
}
