# Asquared & Co.

**People. Possibilities. Progress.**

The website for **Asquared & Co.** (asquared.co.in), a luxury, minimal, founder-led
business platform driven by Archana Chandrasekar. It unifies three arms (Learning,
Consulting and Events) under one architecture.

## Sitemap

| Route | Page |
| --- | --- |
| `/` | Home: hero, founder metric bar, three pillars, upcoming events, Founder's Desk preview, enquiry CTA |
| `/learning` | Asquared Learning: programme pillars, engagement methodology |
| `/consulting` | Asquared Consulting: Business HR, HR Advisory & Compliance (PoSH), L&D Systems |
| `/events` | Asquared Events: event calendar (upcoming / recently hosted), portfolio, gallery; detail pages at `/events/[slug]` |
| `/founders-desk` | Founder profile, leadership reflections (`/founders-desk/[slug]`), The Magic Book Club |
| `/enquire` | Centralised enquiry form with division routing |
| `/magic-book-club` | The Magic Book Club: community story, what's in store, annual membership |
| `/gallery` | Photo gallery with category filters and a captioned full-screen viewer |

Also: `/privacy` and `/legal`. Old routes (`/work`, `/services`, `/about`, `/journal`,
`/contact`, `/workshops`) permanently redirect to their new homes.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
Cormorant Garamond + Plus Jakarta Sans (`next/font`). No backend or environment
variables are required.

## Design system

Tokens live in `tailwind.config.ts`: `canvas` #FAF8F5, `ink` #1A1A1A, `slate` #4A4A4A,
`champagne` #C5A059, `card` #FFFFFF, `divider` #E6E1DA. Component classes (`btn-primary`,
`field`, `eyebrow`, …) are in `src/app/globals.css`.

## Editing content

| What | Where |
| --- | --- |
| Page copy (pillars, programmes, consulting domains, founder story, Book Club) | `src/lib/content.ts` |
| Events (with posters) and Founder's Desk reflections | `src/lib/catalog.ts` |
| Gallery images, titles and descriptions | `src/lib/gallery.ts` |
| Magic Book Club copy & membership | `src/lib/content.ts` (`BOOK_CLUB`) |
| Photography slots | `src/lib/media.ts` |
| Contact details, navigation | `src/lib/site.ts` |
| Enquiry categories, sub-categories and routing inboxes | `src/lib/enquiry.ts` |

Events move from "Upcoming" to "Recently hosted" automatically once their date has
passed (pages re-render hourly). Event posters live in `public/images/posters/`.

## Imagery

Only authentic Asquared photography is used. Set a slot's `src` in `src/lib/media.ts`
to `null` and an elegant champagne placeholder (with the AA monogram and a caption
describing the intended shot) renders instead. To swap in new photography, drop the
file into `public/images/` and change one line.

## Enquiries, RSVPs & membership

The enquiry form validates every field, then opens the visitor's email app with the
enquiry pre-filled. It is addressed to the selected division's inbox and the subject is
tagged with the routed desk (`[Training Desk]`, `[PRIORITY] [Founder / Senior Advisory
Review]`, `[Event Planning & Logistics]`). WhatsApp is offered as an alternative.
Event pages (RSVP) and The Magic Book Club (membership) send pre-filled WhatsApp or
email messages the same way.

## Before launch

- Review the Founder's Desk essays in `src/lib/catalog.ts`.
- Set dedicated per-division inboxes in `src/lib/enquiry.ts` if available.
- Update social links in `src/lib/site.ts`.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```
