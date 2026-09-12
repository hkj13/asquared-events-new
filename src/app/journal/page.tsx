import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes on events, training and the craft of gathering people — opinions from the Asquared studio.",
};

export default function JournalPage() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Notes from the studio."
        intro="Opinions, arguments and the occasional confession about the craft of gathering people. Shorter than a whitepaper, more useful than a brochure."
      />

      <div className="mx-auto max-w-edge px-5 pb-28 md:px-10">
        {/* Lead post */}
        <Reveal>
          <Link href={`/journal/${lead.slug}`} className="group grid gap-8 md:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand md:col-span-7">
              <Image
                src={lead.cover}
                alt={lead.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center md:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wide text-ink/50">
                <span className="text-gold-deep">{lead.category}</span>
                <span>·</span>
                <span>{lead.readTime}</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-ink md:text-5xl">
                {lead.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/65">{lead.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-ink">
                <span className="link-underline">Read</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Rest */}
        <div className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.1}>
              <Link href={`/journal/${post.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image
                    src={post.cover}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 font-mono text-xs uppercase tracking-wide text-ink/50">
                  <span className="text-gold-deep">{post.category}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-normal leading-tight tracking-tight text-ink md:text-3xl">
                  {post.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink/65">{post.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
