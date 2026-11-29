import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import type { AsqEvent } from "@/lib/types";
import { dateParts, formatDate, formatTime } from "@/lib/format";

export default function EventCard({ e, past = false }: { e: AsqEvent; past?: boolean }) {
  const d = dateParts(e.date);
  return (
    <Link
      href={`/events/${e.slug}`}
      className="group flex h-full flex-col border border-divider bg-card transition-colors duration-300 hover:border-champagne"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        <Image
          src={e.poster}
          alt={`${e.title} poster`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={`object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03] ${
            past ? "saturate-[0.85]" : ""
          }`}
        />
        <span
          className={`absolute left-4 top-4 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] ${
            past ? "bg-canvas/90 text-slate" : "bg-ink text-canvas"
          }`}
        >
          {past ? "Recently hosted" : "Upcoming"}
        </span>
        <span className="absolute bottom-4 right-4 flex flex-col items-center bg-canvas/95 px-3 py-2 text-ink shadow-sm">
          <span className="font-serif text-3xl font-medium leading-none">{d.day}</span>
          <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-slate">{d.month}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne-deep">{e.tagline}</p>
        <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink">{e.title}</h3>
        <ul className="mt-4 space-y-2 text-sm text-slate">
          <li className="flex items-center gap-2.5">
            <CalendarDays className="h-4 w-4 shrink-0 text-champagne" strokeWidth={1.6} aria-hidden />
            {formatDate(e.date, { weekday: "long" })}
          </li>
          <li className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-champagne" strokeWidth={1.6} aria-hidden />
            {formatTime(e.startTime)} – {formatTime(e.endTime)}
          </li>
          <li className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-champagne" strokeWidth={1.6} aria-hidden />
            {e.venue}, {e.city}
          </li>
        </ul>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-ink">
          <span className="link-underline">{past ? "View event" : "Event details & RSVP"}</span>
          <span className="text-champagne transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
            &rarr;
          </span>
        </span>
      </div>
    </Link>
  );
}
