import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { CONTACT, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enquire",
  description:
    "Enquire about leadership programmes, HR consulting, PoSH compliance, corporate events or partnerships with Asquared & Co.",
};

const ROUTES = [
  { name: "Learning", desk: "Training Desk", body: "Programme design, corporate training and workshops." },
  { name: "Consulting", desk: "Founder & Senior Advisory", body: "OD, HR advisory, PoSH and L&D systems." },
  { name: "Events", desk: "Event Planning & Logistics", body: "Offsites, activations and community gatherings." },
];

export default function EnquirePage({
  searchParams,
}: {
  searchParams: { service?: string; need?: string };
}) {
  return (
    <div className="mx-auto max-w-edge px-5 pb-28 pt-36 md:px-10 md:pt-44">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow">Enquire</p>
            <h1 className="h-display mt-5 text-5xl md:text-6xl">Start a conversation.</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              One form for every engagement. Tell us what you need and your enquiry is routed directly
              to the right team.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 divide-y divide-divider border-y border-divider">
              {ROUTES.map((r) => (
                <li key={r.name} className="py-5">
                  <p className="font-serif text-xl text-ink">
                    {r.name} <span className="text-champagne">&rarr;</span>{" "}
                    <span className="text-base text-slate">{r.desk}</span>
                  </p>
                  <p className="mt-1 text-sm text-slate">{r.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 space-y-2 text-sm text-slate">
              <p className="eyebrow mb-3">Prefer to talk?</p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className="link-underline text-ink">
                  {CONTACT.email}
                </a>
              </p>
              <p>
                <a href={`tel:${CONTACT.phoneRaw}`} className="link-underline text-ink">
                  {CONTACT.phone}
                </a>
              </p>
              <p>
                <a
                  href={whatsappLink("Hello Asquared & Co., I'd like to discuss a requirement.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-ink"
                >
                  WhatsApp
                </a>
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="lg:col-span-8">
          <EnquiryForm service={searchParams.service} need={searchParams.need} />
        </Reveal>
      </div>
    </div>
  );
}
