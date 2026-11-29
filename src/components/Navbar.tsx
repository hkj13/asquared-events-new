"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, CONTACT, ENQUIRE_HREF, BRAND } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open ? "border-b border-divider bg-canvas/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-edge items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="flex items-center gap-3" aria-label={`${BRAND.name} home`}>
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={568}
              height={437}
              priority
              className="h-8 w-auto md:h-9"
            />
            <span className="font-serif text-[1.45rem] font-semibold leading-none tracking-tight text-ink">
              Asquared <span className="text-champagne">&amp;</span> Co.
            </span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`link-underline text-[0.82rem] font-medium tracking-wide transition-colors ${
                  isActive(item.href) ? "text-champagne-deep" : "text-slate hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href={ENQUIRE_HREF} className="btn-primary !px-5 !py-2.5 text-[0.8rem]">
              Enquire
            </Link>
          </div>

          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-canvas px-6 pt-24 lg:hidden"
          >
            <div className="flex flex-col">
              {[{ label: "Home", href: "/" }, ...NAV, { label: "Enquire", href: ENQUIRE_HREF }].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.04 * i + 0.05, ease: [0.19, 1, 0.22, 1] }}
                >
                  <Link
                    href={item.href}
                    className={`block border-b border-divider py-4 font-serif text-3xl ${
                      (item.href === "/" ? pathname === "/" : isActive(item.href)) ? "text-champagne-deep" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-auto space-y-1 py-10 text-sm text-slate">
              <p className="font-serif text-lg italic text-ink">{BRAND.tagline}</p>
              <p className="pt-3">{CONTACT.phone}</p>
              <p>{CONTACT.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
