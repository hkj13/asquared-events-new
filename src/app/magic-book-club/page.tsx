import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  CalendarCheck,
  Check,
  Coffee,
  Feather,
  Gift,
  Mic,
  Network,
  PenLine,
  Puzzle,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import { ArrowLink, EnquiryBanner, SectionHeading, Watermark } from "@/components/ui";
import { BOOK_CLUB as C } from "@/lib/content";
import { galleryBy } from "@/lib/gallery";
import { MEDIA } from "@/lib/media";
import { CONTACT, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Magic Book Club",
  description:
    "The Magic Book Club, a readers' community by Asquared: reader meetups, author conversations, quarterly goodies and more. Annual membership ₹2,000, open to readers aged 7+.",
};

const ICONS: Record<string, LucideIcon> = {
  users: Users,
  feather: Feather,
  gift: Gift,
  network: Network,
  mic: Mic,
  book: BookOpen,
  trophy: Trophy,
  pen: PenLine,
  calendar: CalendarCheck,
  coffee: Coffee,
  puzzle: Puzzle,
};

const JOIN_MSG =
  "Hello Asquared, I'd like to join The Magic Book Club (annual membership ₹2,000).\nName:\nAge (if under 18):\nCity:";
const JOIN_WA = whatsappLink(JOIN_MSG);
const JOIN_MAIL = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
  "The Magic Book Club: membership"
)}&body=${encodeURIComponent(JOIN_MSG)}`;

export default function MagicBookClubPage() {
  const moments = galleryBy("book-club");

  return (
    <>
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-divider">
        <Watermark className="absolute -left-24 top-28 hidden h-auto w-[560px] opacity-[0.035] md:block" />
        <div className="relative mx-auto grid max-w-edge gap-12 px-5 pb-20 pt-36 md:grid-cols-12 md:px-10 md:pb-24 md:pt-44">
          <div className="md:col-span-7 md:self-center">
            <Reveal>
              <p className="eyebrow">{C.forum}</p>
              <h1 className="h-display mt-5 text-[3.4rem] leading-[0.98] sm:text-7xl lg:text-[5.5rem]">{C.title}</h1>
              <p className="mt-3 font-serif text-3xl italic text-champagne-deep md:text-4xl">{C.subtitle}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.24em] text-ink">
                {C.pillars.map((p, i) => (
                  <span key={p} className="flex items-center gap-3">
                    {i > 0 && <span className="h-1 w-1 rotate-45 bg-champagne" aria-hidden />}
                    {p}
                  </span>
                ))}
              </p>
              <p className="mt-6 max-w-xl font-serif text-2xl leading-snug text-ink">{C.promise}</p>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-slate">{C.manifesto}</p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href="#membership" className="btn-primary">
                  Join the Community
                </a>
                <a href="#whats-in-store" className="btn-outline">
                  What&rsquo;s in Store
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="md:col-span-5">
            <div className="relative">
              <div className="absolute -right-3 -top-3 hidden h-full w-full border border-champagne/50 md:block" aria-hidden />
              <Photo media={MEDIA.bookClubLead} priority sizes="(max-width: 768px) 100vw, 40vw" className="aspect-[4/5] w-full" position="center" />
            </div>
          </Reveal>
        </div>
      </header>

      {/* Story + stats */}
      <section className="section">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionHeading eyebrow="Our story" title="From one table to a community of stories." />
            {C.story.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="mt-6 text-lg leading-relaxed text-slate">{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-5 md:col-start-8 md:self-center">
            <Reveal className="col-span-2">
              <Photo media={MEDIA.bookClubReading} sizes="(max-width: 768px) 100vw, 40vw" className="aspect-[16/10] w-full" />
            </Reveal>
            <Reveal delay={0.06}>
              <Photo media={MEDIA.bookClubHost} sizes="(max-width: 768px) 50vw, 20vw" className="aspect-square w-full" />
            </Reveal>
            <Reveal delay={0.12}>
              <Photo src="/images/BookClub-Outdoor.jpg" label="Book club, outdoors" sizes="(max-width: 768px) 50vw, 20vw" className="aspect-square w-full" />
            </Reveal>
          </div>
        </div>

        <dl className="mt-20 grid divide-y divide-divider border-y border-divider md:grid-cols-3 md:divide-x md:divide-y-0">
          {C.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="py-8 md:px-8 md:first:pl-0">
                <dt className="font-serif text-4xl font-medium text-ink">{s.value}</dt>
                <dd className="mt-2 text-sm text-slate">{s.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* What's in store */}
      <section id="whats-in-store" className="scroll-mt-20 border-y border-divider bg-card/60">
        <div className="section">
          <SectionHeading
            align="center"
            eyebrow="What's in store?"
            title="Everything a reader could wish for."
            intro="Meetups, author conversations, recognition and a stage for your own writing, all in one community."
          />
          <ul className="mt-16 grid gap-px border border-divider bg-divider sm:grid-cols-2 lg:grid-cols-4">
            {C.features.map((f, i) => {
              const Icon = ICONS[f.icon] ?? BookOpen;
              return (
                <Reveal key={f.title} delay={(i % 4) * 0.05} className={`bg-card ${i === C.features.length - 1 ? "lg:col-span-2" : ""}`}>
                  <li className="flex h-full flex-col p-7">
                    <Icon className="h-7 w-7 text-champagne" strokeWidth={1.4} aria-hidden />
                    <h3 className="mt-5 font-serif text-xl font-medium leading-snug text-ink">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-slate">{f.detail}</p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className="section scroll-mt-20">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <div className="relative overflow-hidden bg-ink p-8 text-canvas md:p-12">
              <Watermark light className="absolute -bottom-10 -right-10 h-auto w-64 opacity-[0.07]" />
              <p className="eyebrow !text-champagne">{C.membership.name}</p>
              <p className="mt-4 font-serif text-6xl font-medium md:text-7xl">
                {C.membership.price}
                <span className="text-3xl text-canvas/60">/-</span>
              </p>
              <p className="mt-2 text-canvas/70">{C.membership.term}</p>
              <div className="rule-gold my-8 opacity-70" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">Includes</p>
              <ul className="mt-4 space-y-3">
                {C.membership.includes.map((x) => (
                  <li key={x} className="flex gap-3 text-canvas/90">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-champagne" strokeWidth={2} aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border border-champagne/40 px-4 py-3 text-sm">
                <span className="font-semibold text-champagne">{C.membership.eligibility}.</span>{" "}
                <span className="text-canvas/70">{C.membership.eligibilityNote}</span>
              </p>
              <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={JOIN_WA} target="_blank" rel="noopener noreferrer" className="btn-light">
                  Join on WhatsApp
                </a>
                <a href={JOIN_MAIL} className="btn border border-canvas/40 text-canvas hover:border-champagne hover:bg-champagne hover:text-ink">
                  Join by Email
                </a>
              </div>
            </div>
          </Reveal>
          <div className="md:col-span-5 md:col-start-8">
            <SectionHeading
              eyebrow="Join the community today"
              title="One membership. A year of stories."
              intro="Sign up once and enjoy every meetup, quarterly goodies, author conversations and the chance to share your own story on our podcast and YouTube."
            />
            <Reveal delay={0.1}>
              <a
                href="/images/posters/magic-book-club-membership.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 flex items-center gap-5 border border-divider bg-card p-4 transition-colors hover:border-champagne"
              >
                <span className="relative block h-28 w-20 shrink-0 overflow-hidden bg-mist">
                  <Image src="/images/posters/magic-book-club-membership.jpg" alt="The Magic Book Club membership poster" fill sizes="80px" className="object-cover object-top" />
                </span>
                <span>
                  <span className="block font-serif text-lg text-ink">View the membership poster</span>
                  <span className="mt-1 block text-sm text-slate">Everything that&rsquo;s in store, on one page.</span>
                </span>
              </a>
              <p className="mt-8 text-sm text-slate">
                Want a book circle for your organization?{" "}
                <Link
                  href="/enquire?service=partnerships&need=Corporate%20Book%20Circle%20Sponsorship"
                  className="link-underline font-medium text-ink"
                >
                  Sponsor a corporate book circle
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Moments */}
      <section className="border-t border-divider bg-card/60">
        <div className="section">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Moments from the club" title="Readers, together." />
            <Reveal>
              <ArrowLink href="/gallery?category=book-club">See the full gallery</ArrowLink>
            </Reveal>
          </div>
          <Gallery items={moments.slice(0, 8)} filters={false} />
        </div>
      </section>

      <EnquiryBanner
        title="More than a book club."
        body="A community of stories, where every reader has a voice. Membership is open to readers aged 7 and above."
        cta="Join the Community Today"
        href="#membership"
      />
    </>
  );
}
