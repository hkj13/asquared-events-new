import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { posts } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [{ url: post.cover }] },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const idx = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[(idx + 1) % posts.length];

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 pt-36 md:pt-48">
        <Reveal>
          <Link href="/journal" className="group inline-flex items-center gap-2 text-sm text-ink/60">
            <span className="transition-transform duration-300 group-hover:-translate-x-1">&larr;</span>
            <span className="link-underline">Journal</span>
          </Link>
        </Reveal>
        <div className="mt-8 flex items-center gap-3 font-mono text-xs uppercase tracking-wide text-ink/50">
          <span className="text-gold-deep">{post.category}</span>
          <span>·</span>
          <span>{post.readTime}</span>
          <span>·</span>
          <span>{post.date}</span>
        </div>
        <h1 className="mt-5 font-display text-4xl font-normal leading-[1.05] tracking-tight text-ink md:text-6xl">
          {post.title}
        </h1>
      </article>

      <Reveal delay={0.1}>
        <div className="relative mx-auto mt-12 aspect-[16/9] max-w-4xl overflow-hidden bg-sand">
          <Image src={post.cover} alt={post.title} fill priority sizes="100vw" className="object-cover" />
        </div>
      </Reveal>

      <div className="mx-auto max-w-2xl px-5 py-16 md:py-24">
        {post.body.map((para, i) => (
          <Reveal key={i} delay={0.03 * i}>
            <p
              className={
                i === 0
                  ? "font-display text-2xl font-light leading-relaxed text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold"
                  : "mt-6 text-lg leading-relaxed text-ink/80"
              }
            >
              {para}
            </p>
          </Reveal>
        ))}
      </div>

      <section className="border-t border-ink/15">
        <Link
          href={`/journal/${next.slug}`}
          className="group block bg-paper px-5 py-14 transition-colors duration-500 hover:bg-ink hover:text-cream md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-edge">
            <p className="eyebrow text-gold-deep group-hover:text-gold-soft">Keep reading</p>
            <div className="mt-4 flex items-center justify-between gap-6">
              <h2 className="font-display text-2xl font-normal leading-tight tracking-tight md:text-5xl">
                {next.title}
              </h2>
              <span className="text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                &rarr;
              </span>
            </div>
          </div>
        </Link>
      </section>
    </>
  );
}
