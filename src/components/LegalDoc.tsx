import Reveal from "./Reveal";
import { CONTACT } from "@/lib/site";

export function LegalDoc({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { id: string; heading: string; body: string[] }[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-28 pt-36 md:pt-44">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h-display mt-5 text-5xl md:text-6xl">{title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-slate">{intro}</p>
      </Reveal>
      <div className="mt-14">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-divider py-9">
            <h2 className="font-serif text-2xl font-medium text-ink md:text-3xl">{s.heading}</h2>
            <div className="mt-4 space-y-4">
              {s.body.map((p, j) => (
                <p key={j} className="leading-relaxed text-slate">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
        <section className="border-t border-champagne/60 pt-9">
          <h2 className="font-serif text-2xl font-medium text-ink">Contact</h2>
          <p className="mt-3 text-slate">
            Questions or requests:{" "}
            <a href={`mailto:${CONTACT.email}`} className="link-underline text-ink">
              {CONTACT.email}
            </a>{" "}
            ·{" "}
            <a href={`tel:${CONTACT.phoneRaw}`} className="link-underline text-ink">
              {CONTACT.phone}
            </a>
          </p>
          <p className="mt-6 text-xs text-slate/80">Last updated: November 2026</p>
        </section>
      </div>
    </div>
  );
}
