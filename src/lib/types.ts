export const WORKSHOP_FORMATS = [
  "Workshop",
  "Masterclass",
  "Book Club",
  "Webinar",
  "Retreat",
] as const;
export type WorkshopFormat = (typeof WORKSHOP_FORMATS)[number];

export const WORKSHOP_MODES = ["In-person", "Virtual", "Hybrid"] as const;
export type WorkshopMode = (typeof WORKSHOP_MODES)[number];

/* A public-facing workshop, masterclass or ticketed gathering. Defined in
 * src/lib/catalog.ts; feeds the Home "Upcoming" showcase and /workshops. */
export type Workshop = {
  id: string;
  slug: string;
  title: string;
  format: WorkshopFormat;
  summary: string;
  date: string; // YYYY-MM-DD (IST)
  startTime: string; // HH:MM, 24h, IST
  endTime: string; // HH:MM, 24h, IST
  mode: WorkshopMode;
  location: string;
  price: number; // INR per seat, 0 = free
  seatsTotal: number;
  seatsBooked: number; // update as seats are confirmed
  takeaways: string[];
  audience: string[]; // "Who it's for" / targets
  prerequisites: string[];
  curriculum: string[]; // "Module title: detail"
  trainerName: string;
  trainerBio: string;
  image: string; // path in /public or https URL; empty = placeholder
  published: boolean;
  registrationOpen: boolean;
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
