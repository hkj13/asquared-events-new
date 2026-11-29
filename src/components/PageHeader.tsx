import Link from "next/link";
import Photo from "./Photo";
import Reveal from "./Reveal";
import type { MediaSlot } from "@/lib/media";

/* Interior page hero: title block on the left, optional photograph right. */
export default function PageHeader({
  eyebrow,
  title,
  intro,
  media,
  cta,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  media?: MediaSlot;
  cta?: { label: string; href: string };
}) {
  return (
    <header className="border-b border-divider">
      <div className="mx-auto grid max-w-edge gap-12 px-5 pb-16 pt-36 md:grid-cols-12 md:px-10 md:pb-24 md:pt-44">
        <div className={media ? "md:col-span-6 md:self-center" : "md:col-span-9"}>
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="h-display mt-5 text-5xl md:text-[4.5rem]">{title}</h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate md:text-xl">{intro}</p>
            </Reveal>
          )}
          {cta && (
            <Reveal delay={0.2}>
              <Link href={cta.href} className="btn-primary mt-10">
                {cta.label} <span aria-hidden>&rarr;</span>
              </Link>
            </Reveal>
          )}
        </div>
        {media && (
          <Reveal delay={0.15} className="md:col-span-5 md:col-start-8">
            <Photo
              media={media}
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
        )}
      </div>
    </header>
  );
}
