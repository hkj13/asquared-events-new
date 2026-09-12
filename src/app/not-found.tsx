import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-edge flex-col items-center justify-center px-5 text-center">
      <p className="eyebrow text-gold-deep">Error 404</p>
      <h1 className="mt-6 font-display text-6xl font-normal leading-none tracking-tight text-ink md:text-8xl">
        Nothing gathered here.
      </h1>
      <p className="mt-6 max-w-md text-lg text-ink/65">
        The page you&rsquo;re after has either moved or never existed. Let&rsquo;s get you
        back to somewhere with a pulse.
      </p>
      <Link
        href="/"
        className="group mt-10 inline-flex items-center gap-3 rounded-full border border-ink px-7 py-3 text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
      >
        <span>Back home</span>
        <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
      </Link>
    </section>
  );
}
