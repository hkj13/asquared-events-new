# Asquared & Co.

**People. Possibilities. Progress.**

The website for **Asquared & Co.** (asquared.co.in), a luxury, minimal, founder-led
business platform driven by Archana Chandrasekar. It unifies three arms (Learning,
Consulting and Events) under one architecture.

## Sitemap (7 pages)

| Route | Page |
| --- | --- |
| `/` | Home: hero, founder metric bar, three pillars, upcoming events, Founder's Desk preview, enquiry CTA |
| `/learning` | Asquared Learning: programme pillars, engagement methodology |
| `/consulting` | Asquared Consulting: Business HR, HR Advisory & Compliance (PoSH), L&D Systems |
| `/events` | Asquared Events: event portfolio, photographic gallery |
| `/founders-desk` | Founder profile, leadership reflections (`/founders-desk/[slug]`), The Magic Book Club |
| `/enquire` | Centralised enquiry form with division routing |
| `/workshops` | Workshop catalogue and detail pages (`/workshops/[slug]`) with seat reservation |

Also: `/privacy` and `/legal`. Old routes (`/work`, `/services`, `/about`, `/journal`,
`/contact`) permanently redirect to their new homes.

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
| Workshops and Founder's Desk reflections | `src/lib/catalog.ts` |
| Photography slots | `src/lib/media.ts` |
| Contact details, navigation | `src/lib/site.ts` |
| Enquiry categories, sub-categories and routing inboxes | `src/lib/enquiry.ts` |

Workshops whose date has passed drop off the "Upcoming" listings automatically
(pages re-render hourly).

## Imagery

Only authentic Asquared photography is used. Set a slot's `src` in `src/lib/media.ts`
to `null` and an elegant champagne placeholder (with the AA monogram and a caption
describing the intended shot) renders instead. To swap in new photography, drop the
file into `public/images/` and change one line.

## Enquiries & seat reservations

The enquiry form validates every field, then opens the visitor's email app with the
enquiry pre-filled. It is addressed to the selected division's inbox and the subject is
tagged with the routed desk (`[Training Desk]`, `[PRIORITY] [Founder / Senior Advisory
Review]`, `[Event Planning & Logistics]`). WhatsApp is offered as an alternative.
Workshop pages send pre-filled seat requests to the training desk the same way.

## Before launch

- Review the sample workshop dates, fees and seats, and the Founder's Desk essays, in `src/lib/catalog.ts`.
- Set dedicated per-division inboxes in `src/lib/enquiry.ts` if available.
- Update social links in `src/lib/site.ts`.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```
