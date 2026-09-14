import Link from "next/link";
import Image from "next/image";
import { NAV, CONTACT, whatsappLink } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-edge px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <Image
              src="/images/logo-mark-light.png"
              alt="Asquared Events"
              width={568}
              height={437}
              className="mb-8 h-12 w-auto md:h-14"
            />
            <p className="eyebrow text-gold-soft">Have something worth gathering for?</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] text-cream sm:text-5xl md:text-6xl">
              Let&rsquo;s make something
              <br />
              <span className="italic text-gold-soft">people remember.</span>
            </h2>
            <a
              href={whatsappLink("Hi Asquared, I'd like to talk about an event.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-3 text-lg text-cream"
            >
              <span className="link-underline">Start a conversation</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-5">
            <div>
              <p className="eyebrow text-cream/40">Explore</p>
              <ul className="mt-5 space-y-3 text-sm text-cream/80">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-cream/40">Reach us</p>
              <ul className="mt-5 space-y-3 text-sm text-cream/80">
                <li>
                  <a href={`tel:${CONTACT.phoneRaw}`} className="link-underline">
                    {CONTACT.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="link-underline">
                    {CONTACT.email}
                  </a>
                </li>
                <li className="text-cream/60">{CONTACT.location}</li>
                <li className="flex flex-wrap gap-4 pt-2 text-cream/80">
                  <a href={CONTACT.instagram} className="link-underline" target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                  <a href={CONTACT.linkedin} className="link-underline" target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href={CONTACT.youtube} className="link-underline" target="_blank" rel="noopener noreferrer">
                    YouTube ({CONTACT.youtubeCount})
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="rule mt-20 opacity-40" />

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-cream/45">
          Disclaimer: all photographs on this site are from Asquared&rsquo;s own events,
          training sessions and community meets, shared with the consent of those involved
          and used here to represent our work. The Asquared Events name, logo and content are
          the property of Asquared Events. Third-party names, brands and event marks belong to
          their respective owners. Case-study figures are indicative and client identities are
          kept confidential.
        </p>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-cream/50 sm:flex-row">
          <p>&copy; {year} Asquared Events. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/legal" className="link-underline">
              Disclaimer &amp; credits
            </Link>
            <span className="text-cream/40">From Tamil Nadu, for audiences everywhere.</span>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none select-none px-5 md:px-10"
      >
        <span className="block -translate-y-6 font-display text-[22vw] leading-none text-cream/[0.04]">
          Asquared
        </span>
      </div>
    </footer>
  );
}
