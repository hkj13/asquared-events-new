import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { EnquiryBanner } from "@/components/ui";
import { formatDate } from "@/lib/format";
import { getReflection, getReflections } from "@/lib/catalog";

export function generateStaticParams() {
  return getReflections().map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = getReflection(params.slug);
  if (!r) return {};
  return { title: r.title, description: r.excerpt };
}

export default function ReflectionPage({ params }: { params: { slug: string } }) {
  const r = getReflection(params.slug);
  if (!r) notFound();
  const all = getReflections();
  const idx = all.findIndex((x) => x.slug === r.slug);
  const next = all.length > 1 ? all[(idx + 1) % all.length] : null;

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-36 md:pt-44">
        <Reveal>
          <Link href="/founders-desk#reflections" className="group inline-flex items-center gap-2 text-sm text-slate">
            <span className="transition-transform group-hover:-translate-x-1" aria-hidden>
              &larr;
            </span>
            <span className="link-underline">Founder&rsquo;s Desk</span>
          </Link>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-champagne-deep">
            {r.theme} · {formatDate(r.date)} · {r.readTime} read
          </p>
          <h1 className="h-display mt-5 text-4xl md:text-6xl">{r.title}</h1>
          <p className="mt-6 text-sm text-slate">By Archana Chandrasekar</p>
        </Reveal>

        <div className="rule-gold my-12" />

        <div className="space-y-6 text-lg leading-[1.8] text-slate">
          {r.body.map((para, i) => (
            <Reveal key={i} delay={0.02 * i}>
              <p
                className={
                  i === 0
                    ? "text-xl text-ink first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-champagne"
                    : ""
                }
              >
                {para}
              </p>
            </Reveal>
          ))}
        </div>

        {r.quote && (
          <Reveal>
            <blockquote className="my-14 border-y border-divider py-10 text-center font-serif text-3xl italic leading-snug text-ink">
              &ldquo;{r.quote}&rdquo;
            </blockquote>
          </Reveal>
        )}
      </article>

      {next && next.slug !== r.slug && (
        <section className="border-t border-divider">
          <Link
            href={`/founders-desk/${next.slug}`}
            className="group block bg-card px-5 py-14 transition-colors duration-500 hover:bg-ink hover:text-canvas md:px-10 md:py-16"
          >
            <div className="mx-auto flex max-w-edge items-center justify-between gap-6">
              <div>
                <p className="eyebrow group-hover:!text-champagne">Next reflection</p>
                <h2 className="mt-3 font-serif text-2xl font-medium md:text-4xl">{next.title}</h2>
              </div>
              <span className="text-3xl text-champagne transition-transform group-hover:translate-x-2" aria-hidden>
                &rarr;
              </span>
            </div>
          </Link>
        </section>
      )}

      <EnquiryBanner />
    </>
  );
}
