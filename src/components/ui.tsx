import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag
        className={`h-display mt-4 ${
          Tag === "h1" ? "text-5xl md:text-7xl" : "text-4xl md:text-[3.25rem]"
        }`}
      >
        {title}
      </Tag>
      {intro && (
        <p className={`mt-6 text-lg leading-relaxed text-slate ${center ? "mx-auto max-w-2xl" : ""}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 text-sm font-medium text-ink ${className}`}>
      <span className="link-underline">{children}</span>
      <span className="text-champagne transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
        &rarr;
      </span>
    </Link>
  );
}

/* Faint AA monogram used as a background watermark / brand stamp. */
export function Watermark({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <Image
      src={light ? "/images/logo-mark-light.png" : "/images/logo-mark.png"}
      alt=""
      aria-hidden
      width={568}
      height={437}
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

/* Global enquiry CTA banner (Home §F, reused across pages). */
export function EnquiryBanner({
  title = "Let's build what's next for your people.",
  body = "Tell us about your organization's goals. Every enquiry is reviewed and routed to the right specialist within our Learning, Consulting or Events teams.",
  cta = "Start an Enquiry",
  href = "/enquire",
}: {
  title?: string;
  body?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-canvas">
      <Watermark light className="absolute -right-16 top-1/2 h-auto w-[520px] -translate-y-1/2 opacity-[0.06]" />
      <div className="relative mx-auto flex max-w-edge flex-col items-start gap-10 px-5 py-24 md:flex-row md:items-end md:justify-between md:px-10 md:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow !text-champagne">Work with Asquared &amp; Co.</p>
          <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-canvas md:text-[3.25rem]">
            {title}
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-canvas/70">{body}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Link href={href} className="btn-light shrink-0">
            {cta} <span aria-hidden>&rarr;</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
