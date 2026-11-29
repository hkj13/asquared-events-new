import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import { EnquiryBanner } from "@/components/ui";
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Moments from Asquared & Co.: training rooms, leadership sessions, events and celebrations, and The Magic Book Club.",
};

export default function GalleryPage({ searchParams }: { searchParams: { category?: string } }) {
  const initial = GALLERY_CATEGORIES.find((c) => c.key === searchParams.category)?.key as
    | GalleryCategory
    | undefined;

  return (
    <>
      <header className="border-b border-divider">
        <div className="mx-auto max-w-edge px-5 pb-14 pt-36 md:px-10 md:pb-16 md:pt-44">
          <Reveal>
            <p className="eyebrow">Gallery</p>
            <h1 className="h-display mt-5 max-w-4xl text-5xl md:text-[4.5rem]">Moments from the room.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate md:text-xl">
              Training rooms and boardrooms, celebrations and community circles: a look inside the work
              of Asquared &amp; Co. Select any image to view it in full, with the story behind it.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="mx-auto max-w-edge px-5 py-14 md:px-10 md:py-20">
        <Gallery items={GALLERY} initialCategory={initial} />
      </section>

      <EnquiryBanner
        title="Let's create the next moment together."
        body="Whether it's a leadership programme, an offsite or a community gathering, tell us what you have in mind."
      />
    </>
  );
}
