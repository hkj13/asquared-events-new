import Link from "next/link";
import Photo from "./Photo";
import type { Workshop } from "@/lib/types";
import { dateParts, formatDate, formatINR, formatTime, seatLabel, seatsLeft } from "@/lib/format";

export default function WorkshopCard({
  w,
  showImage = true,
  compact = false,
}: {
  w: Workshop;
  showImage?: boolean;
  compact?: boolean;
}) {
  const d = dateParts(w.date);
  const left = seatsLeft(w);
  const scarce = w.registrationOpen && left > 0 && left <= 5;
  const closed = !w.registrationOpen || left === 0;

  return (
    <Link
      href={`/workshops/${w.slug}`}
      className="group flex h-full flex-col border border-divider bg-card transition-colors duration-300 hover:border-champagne"
    >
      {showImage && (
        <Photo
          src={w.image || null}
          label={w.title}
          position="center 25%"
          sizes="(max-width: 768px) 100vw, 33vw"
          className="aspect-[16/10] w-full"
        />
      )}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-4xl font-medium leading-none text-ink">{d.day}</span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">
              {d.month} · {d.weekday}
            </span>
          </div>
          <span className="border border-champagne/60 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-champagne-deep">
            {w.format}
          </span>
        </div>

        <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-ink">{w.title}</h3>

        <dl className="mt-4 space-y-1.5 text-sm text-slate">
          <div className="flex gap-2">
            <dt className="sr-only">When</dt>
            <dd>
              {formatDate(w.date, { year: undefined })} · {formatTime(w.startTime)} – {formatTime(w.endTime)} IST
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="sr-only">Where</dt>
            <dd>
              <span className="font-medium text-ink">{w.mode}</span> · {w.location}
            </dd>
          </div>
        </dl>

        {!compact && w.takeaways.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-divider pt-5 text-sm leading-relaxed text-slate">
            {w.takeaways.slice(0, 3).map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-champagne" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div>
            <p className="font-serif text-xl text-ink">{w.price > 0 ? formatINR(w.price) : "Complimentary"}</p>
            <p
              className={`mt-1 text-xs font-medium ${
                closed ? "text-slate/70" : scarce ? "text-champagne-deep" : "text-slate"
              }`}
            >
              {seatLabel(w)}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
            <span className="link-underline">{closed ? "Details" : "Reserve"}</span>
            <span className="text-champagne transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
              &rarr;
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
