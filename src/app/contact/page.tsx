import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { CONTACT, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Asquared Events about your next corporate event, offsite, training programme or celebration. Based in Tamil Nadu, working worldwide.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what you're gathering for."
        intro="The best projects start with a conversation, not a quote. Tell us a little about it and we'll come back with honest thoughts — and whether we're the right studio for it."
      />

      <div className="mx-auto max-w-edge px-5 pb-28 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <Reveal delay={0.1}>
              <div className="border-t border-gold/40 pt-6">
                <p className="eyebrow text-ink/50">Prefer to talk?</p>
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="mt-3 block font-display text-2xl text-ink link-underline"
                >
                  {CONTACT.phone}
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-2 block text-ink/70 link-underline"
                >
                  {CONTACT.email}
                </a>
              </div>

              <div className="mt-10 border-t border-gold/40 pt-6">
                <p className="eyebrow text-ink/50">Based in</p>
                <p className="mt-3 text-lg text-ink/80">{CONTACT.location}</p>
                <p className="mt-1 text-sm text-ink/55">Travelling for the right brief.</p>
              </div>

              <div className="mt-10 border-t border-gold/40 pt-6">
                <p className="eyebrow text-ink/50">Fastest reply</p>
                <a
                  href={whatsappLink("Hi Asquared — I'd like to talk about an event.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-lg text-ink"
                >
                  <span className="link-underline">WhatsApp us</span>
                  <span>&rarr;</span>
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </>
  );
}
