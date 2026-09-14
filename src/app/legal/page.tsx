import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer & Credits",
  description:
    "Disclaimer, image usage, intellectual property and copyright information for Asquared Events.",
};

const sections = [
  {
    heading: "Photography & image usage",
    body: [
      "The photographs on this website are drawn from Asquared Events' own programmes, training sessions, community meets and celebrations. They are shared to represent the nature of our work, with the consent of the people and organisations involved.",
      "If you appear in a photograph and would prefer it not be used, write to us and we will remove it promptly, no questions asked.",
    ],
  },
  {
    heading: "Name, logo & content",
    body: [
      "\u201CAsquared\u201D, \u201CAsquared Events\u201D, the Asquared monogram and all original text, design and imagery on this site are the intellectual property of Asquared Events and may not be reproduced without written permission.",
      "The Magic Book Club is a community initiative of Asquared Events.",
    ],
  },
  {
    heading: "Third-party marks",
    body: [
      "Names of clients, partners, events, colleges, companies and platforms referenced on this site remain the property of their respective owners. Any such reference is for identification and descriptive purposes only and does not imply endorsement.",
    ],
  },
  {
    heading: "Case studies & figures",
    body: [
      "Case studies describe real categories of work delivered by the studio. Specific client identities are kept confidential, and figures such as audience sizes, ratings and outcomes are indicative and rounded.",
    ],
  },
  {
    heading: "Contact",
    body: [
      "Questions about anything on this page, including image removal requests, can be sent to us any time.",
    ],
  },
];

export default function LegalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Disclaimer & credits"
        title="The small print, in plain language."
        intro="We would rather say this clearly than bury it. Here is how we use images, what belongs to whom, and how to reach us if something needs changing."
      />

      <div className="mx-auto max-w-3xl px-5 pb-28 md:px-10">
        {sections.map((s, i) => (
          <Reveal key={s.heading} delay={i * 0.05}>
            <section className="border-t border-ink/15 py-8 md:py-10">
              <h2 className="font-display text-2xl font-normal text-ink md:text-3xl">
                {s.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {s.body.map((p, j) => (
                  <p key={j} className="text-base leading-relaxed text-ink/70">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-2 border-t border-gold/40 pt-8 text-ink">
            <a href={`mailto:${CONTACT.email}`} className="link-underline font-display text-xl">
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phoneRaw}`} className="link-underline text-ink/70">
              {CONTACT.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </>
  );
}
