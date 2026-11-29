/* An Asquared event (public gathering, workshop or community meet). Defined
 * in src/lib/catalog.ts; feeds Home, the Events page and /events/[slug]. */
export type AsqEvent = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  date: string; // YYYY-MM-DD (IST)
  startTime: string; // HH:MM, 24h, IST
  endTime: string; // HH:MM, 24h, IST
  venue: string; // locality
  city: string;
  poster: string; // path in /public
  posterSize: [number, number]; // poster width, height in px
  audience?: string;
  highlights: string[];
  whyJoin?: string[];
  included?: string[];
};

/* An essay or reflection on the Founder's Desk. */
export type Reflection = {
  id: string;
  slug: string;
  title: string;
  theme: string;
  excerpt: string;
  quote: string; // pull quote, used on the Home preview when featured
  date: string; // YYYY-MM-DD
  readTime: string;
  body: string[];
  featured: boolean;
  published: boolean;
};
