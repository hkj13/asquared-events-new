"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, CONTACT, whatsappLink } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || open
            ? "bg-cream/85 backdrop-blur-md border-b border-gold/20"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-edge items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="group flex items-center gap-2.5" aria-label="Asquared Events home">
            <Image
              src="/images/logo-mark.png"
              alt="Asquared Events"
              width={568}
              height={437}
              priority
              className="h-9 w-auto transition-transform duration-500 group-hover:rotate-[-4deg] md:h-10"
            />
            <span className="font-display text-2xl font-medium leading-none tracking-tight text-ink">
              Asquared
            </span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`link-underline text-sm ${
                  pathname === item.href ? "text-gold" : "text-ink/80 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappLink("Hi Asquared, I'd like to talk about an event.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink px-5 py-2 text-sm text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
            >
              Start a project
            </a>
          </div>

          <button
            className="flex flex-col gap-[5px] p-2 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span className={`h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col bg-cream px-6 pt-28 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * i + 0.1, ease: [0.19, 1, 0.22, 1] }}
                >
                  <Link
                    href={item.href}
                    className="block border-b border-gold/20 py-5 font-display text-4xl text-ink"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-auto py-10 text-sm text-ink/70">
              <p>{CONTACT.phone}</p>
              <p>{CONTACT.email}</p>
              <p className="mt-2">{CONTACT.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
