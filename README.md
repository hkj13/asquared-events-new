# Asquared Events

The website for **Asquared Events** — a boutique events & learning studio founded by
Archana Chandrasekar, working from Tamil Nadu for audiences worldwide.

Editorial, animation-rich marketing site: corporate events, training & development,
virtual/hybrid production, workshops, celebrations and brand activations, with case
studies and a journal.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animation
- **next/font** — Fraunces (display) + Inter (text)

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Deploy

Optimised for **Vercel** — import the repo and deploy with the defaults (Next.js is
auto-detected). No extra configuration required.

## Structure

```
src/
  app/            # routes: /, /work, /work/[slug], /services,
                  #         /about, /journal, /journal/[slug], /contact
  components/     # Navbar, Footer, Hero, ServicesList, Testimonials, …
  lib/
    data.ts       # services, case studies, testimonials, journal, gallery
    site.ts       # contact details, nav, WhatsApp helper
public/images/    # optimised photography
```

## Editing content

Most copy lives in `src/lib/data.ts`. Contact details and navigation live in
`src/lib/site.ts`. Case studies are representative engagements — swap in real client
names and numbers when you're ready.
