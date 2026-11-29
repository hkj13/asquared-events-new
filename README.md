# Asquared & Co.

**People. Possibilities. Progress.**

The platform for **Asquared & Co.** (asquared.co.in), a luxury, minimal, founder-led
business platform driven by Archana Chandrasekar. It unifies three arms (Learning,
Consulting and Events) with workshop registration, payments, intelligent enquiry
routing and a low-maintenance admin dashboard.

## Sitemap (7 pages)

| Route | Page |
| --- | --- |
| `/` | Home: hero, founder metric bar, three pillars, upcoming events, Founder's Desk preview, enquiry CTA |
| `/learning` | Asquared Learning: programme pillars, engagement methodology |
| `/consulting` | Asquared Consulting: Business HR, HR Advisory & Compliance (PoSH), L&D Systems |
| `/events` | Asquared Events: event portfolio, photographic gallery |
| `/founders-desk` | Founder profile, leadership reflections (`/founders-desk/[slug]`), The Magic Book Club |
| `/enquire` | Centralised enquiry form with automated routing |
| `/workshops` | Workshop catalogue, detail pages (`/workshops/[slug]`), checkout |

Also: `/admin` (dashboard), `/privacy`, `/legal`. Old routes (`/work`, `/services`,
`/about`, `/journal`, `/contact`) permanently redirect to their new homes.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
Cormorant Garamond + Plus Jakarta Sans (`next/font`). No external SDKs: Redis,
Resend and Razorpay are called over their REST APIs.

## Design system

Tokens live in `tailwind.config.ts`: `canvas` #FAF8F5, `ink` #1A1A1A, `slate` #4A4A4A,
`champagne` #C5A059, `card` #FFFFFF, `divider` #E6E1DA. Component classes (`btn-primary`,
`field`, `eyebrow`, …) are in `src/app/globals.css`.

## Imagery

Only authentic Asquared photography is used. Every photographic slot is listed in
`src/lib/media.ts`. Set a slot's `src` to `null` and an elegant champagne placeholder
(with the AA monogram and a caption describing the intended shot) renders instead.
To swap in new photography, drop the file into `public/images/` and change one line.

## Admin dashboard (`/admin`)

Sign in with `ADMIN_PASSWORD`. Without a developer, the team can:

- create, edit, publish or close **workshops / masterclasses / book-club circles**
  (title, dates, seats, fee, takeaways, curriculum, audience, prerequisites, trainer bio)
- write and feature **Founder's Desk reflections** (the featured one's pull quote appears on Home)
- review **enquiries** (with their routed desk) and **registrations**, and export both as CSV

## Enquiry routing

| Category | Routed to | Env var |
| --- | --- | --- |
| Learning | Training Desk | `ROUTE_LEARNING_TO` |
| Consulting | Founder / Senior Advisory Review (flagged **PRIORITY**) | `ROUTE_CONSULTING_TO` |
| Events | Event Planning & Logistics | `ROUTE_EVENTS_TO` |
| Strategic Partnerships | Founder's Office (priority) | `ROUTE_PARTNERSHIPS_TO` |

The enquirer also receives an acknowledgement email. If neither email nor storage is
configured, the form falls back to a pre-filled email / WhatsApp message so no lead is lost.

## Payments (Razorpay)

Once `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` are set, paid workshops open Razorpay
Checkout. Payments are verified server-side (HMAC signature + order lookup). Seats are
then decremented, an on-screen receipt is issued, and confirmation emails are sent.
Until then, paid workshops accept **seat reservations** that the team confirms manually.
Free programmes confirm instantly.

## Going live checklist

1. **Vercel KV / Upstash Redis**: set `KV_REST_API_URL`, `KV_REST_API_TOKEN` (needed for admin saves on Vercel).
2. **Admin**: set `ADMIN_PASSWORD`.
3. **Email**: verify the domain in Resend; set `RESEND_API_KEY`, `MAIL_FROM` and the `ROUTE_*_TO` recipients.
4. **Razorpay**: complete merchant KYC (GST number or CIN, plus bank details; about 3 business days), then set the keys.
5. **Content review**: the seeded workshops (dates, fees, seats) and Founder's Desk essays in
   `src/lib/seed.ts` are samples. Edit them in `/admin` before launch. Review the terms in `/legal` and `/privacy`.
6. Update social links in `src/lib/site.ts`.

See `.env.example` for every variable.

## Local development

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

Without Redis, content saves to `.data/store.json` (git-ignored).
