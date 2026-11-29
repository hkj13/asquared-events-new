import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-edge flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="h-display mt-6 text-5xl md:text-7xl">This page has moved on.</h1>
      <p className="mt-6 max-w-md text-lg text-slate">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has been relocated in our new platform.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
        <Link href="/enquire" className="btn-outline">
          Get in Touch
        </Link>
      </div>
    </section>
  );
}
