import Image from "next/image";
import Link from "next/link";
import { CaseStudy } from "@/lib/data";

export default function WorkCard({
  study,
  priority = false,
}: {
  study: CaseStudy;
  priority?: boolean;
}) {
  return (
    <Link href={`/work/${study.slug}`} className="group block" data-cursor>
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image
          src={study.cover}
          alt={study.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-70" />
        <div className="absolute left-5 top-5 flex gap-2">
          <span className="rounded-full bg-cream/90 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-ink">
            {study.sector}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-cream">
          <span className="font-mono text-xs">{study.year}</span>
          <span className="translate-x-2 text-xl opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
            &rarr;
          </span>
        </div>
      </div>
      <div className="mt-5">
        <h3 className="font-display text-2xl font-normal leading-tight tracking-tight text-ink md:text-3xl">
          {study.title}
        </h3>
        <p className="mt-2 text-sm text-ink/60">{study.client} · {study.location}</p>
      </div>
    </Link>
  );
}
