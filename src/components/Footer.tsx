"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV, CONTACT, BRAND, ENQUIRE_HREF } from "@/lib/site";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-divider bg-canvas">
      <div className="mx-auto max-w-edge px-5 py-20 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/images/logo-mark.png" alt="" width={568} height={437} className="h-10 w-auto" />
              <span className="font-serif text-2xl font-semibold text-ink">
                Asquared <span className="text-champagne">&amp;</span> Co.
              </span>
            </Link>
            <p className="mt-6 font-serif text-2xl italic text-ink">{BRAND.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate">
              A founder-led platform for leadership development, strategic HR consulting and
              experiential corporate gatherings.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-[1fr_1.5fr_1fr] md:col-span-7">
            <div>
              <p className="eyebrow">Platform</p>
              <ul className="mt-5 space-y-3 text-sm text-slate">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={ENQUIRE_HREF} className="link-underline hover:text-ink">
                    Enquire
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow">Contact</p>
              <ul className="mt-5 space-y-3 text-sm text-slate">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="link-underline hover:text-ink [overflow-wrap:anywhere]">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${CONTACT.phoneRaw}`} className="link-underline hover:text-ink">
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="text-slate/80">Chennai, India</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Follow</p>
              <ul className="mt-5 space-y-3 text-sm text-slate">
                {[
                  ["LinkedIn", CONTACT.linkedin],
                  ["Instagram", CONTACT.instagram],
                  ["YouTube", CONTACT.youtube],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ink">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rule-gold mt-16 opacity-60" />

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-slate/80 sm:flex-row">
          <p>&copy; {year} Asquared &amp; Co. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="link-underline hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/legal" className="link-underline hover:text-ink">
              Terms &amp; Credits
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
