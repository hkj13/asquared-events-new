import type { Reflection, Workshop } from "./types";

/* Workshops & Founder's Desk content.
 *
 * To add a workshop or reflection, add an entry below and redeploy. Workshops
 * whose date has passed drop off the "Upcoming" listings automatically
 * (pages revalidate hourly).
 *
 * NOTE: the dates, fees and seat counts of the workshops below are SAMPLE
 * values. Confirm them before go-live. */

const TRAINER_BIO =
  "Archana Chandrasekar is the founder of Asquared & Co. An internationally trained facilitator and certified PoSH trainer, she has trained more than 15,000 professionals and leaders since 2013 and designed 20+ behavioural programmes used by MNCs, colleges and institutes across India and abroad.";

export const WORKSHOPS: Workshop[] = [
  {
    id: "ws-1",
    slug: "magic-book-club-december-circle",
    title: "The Magic Book Club · December Circle",
    format: "Book Club",
    summary:
      "An intimate evening of curated reading and honest conversation with fellow readers and leaders. Bring a book you loved this year; leave with three you'll want to read next.",
    date: "2026-12-13",
    startTime: "17:00",
    endTime: "19:00",
    mode: "In-person",
    location: "Chennai (venue shared on registration)",
    price: 0,
    seatsTotal: 30,
    seatsBooked: 0,
    takeaways: [
      "A curated reading list from the year's best conversations",
      "Structured discussion that keeps every voice in the room",
      "A community of readers who show up for each other",
    ],
    audience: ["Readers of every age and stage", "Professionals looking for a thoughtful community"],
    prerequisites: ["None. Bring a book you loved, or simply bring yourself."],
    curriculum: [
      "Opening circle: the book that stayed with you this year",
      "Curated discussion: one theme, many perspectives",
      "Reader to author: an open mic for original writing",
    ],
    trainerName: "Archana Chandrasekar",
    trainerBio: TRAINER_BIO,
    image: "/images/BookClub-Reading.jpg",
    published: true,
    registrationOpen: true,
  },
  {
    id: "ws-2",
    slug: "executive-presence-masterclass",
    title: "Executive Presence & Strategic Communication",
    format: "Masterclass",
    summary:
      "A live, practice-led masterclass for managers stepping into senior rooms: how to be heard, how to hold a room, and how to communicate decisions with clarity and calm.",
    date: "2027-01-16",
    startTime: "10:00",
    endTime: "13:00",
    mode: "Virtual",
    location: "Live online (Zoom)",
    price: 2499,
    seatsTotal: 40,
    seatsBooked: 0,
    takeaways: [
      "A personal presence profile and a 30-day practice plan",
      "Frameworks for structuring high-stakes conversations",
      "Live feedback on delivery, voice and composure",
    ],
    audience: ["Middle and senior managers", "First-time people leaders", "Client-facing professionals"],
    prerequisites: ["At least 2 years of work experience", "Camera-on participation for practice rounds"],
    curriculum: [
      "Presence, decoded: what senior rooms actually notice",
      "Structuring the message: from data to decision",
      "Composure under pressure: handling pushback and silence",
      "Practice lab: live delivery with facilitator feedback",
    ],
    trainerName: "Archana Chandrasekar",
    trainerBio: TRAINER_BIO,
    image: "/images/HybridVirtuals2.jpg",
    published: true,
    registrationOpen: true,
  },
  {
    id: "ws-3",
    slug: "posh-internal-committee-readiness",
    title: "PoSH Internal Committee Readiness Workshop",
    format: "Workshop",
    summary:
      "A rigorous, scenario-led workshop for Internal Committee members and HR teams: the law, the process, and the judgement needed to run inquiries fairly and confidently.",
    date: "2027-02-06",
    startTime: "09:30",
    endTime: "16:30",
    mode: "In-person",
    location: "Chennai",
    price: 4999,
    seatsTotal: 25,
    seatsBooked: 0,
    takeaways: [
      "Clarity on IC roles, timelines and statutory obligations",
      "Hands-on practice with inquiry scenarios and documentation",
      "Templates for annual reporting and awareness planning",
    ],
    audience: ["Internal Committee members", "HR business partners", "Compliance and people leaders"],
    prerequisites: ["Current or incoming IC membership, or an HR / compliance role"],
    curriculum: [
      "The PoSH Act in practice: scope, duties and timelines",
      "Running an inquiry: process, fairness and confidentiality",
      "Case clinic: scenario-based decision making",
      "Reporting, awareness and building a safe culture",
    ],
    trainerName: "Archana Chandrasekar",
    trainerBio: TRAINER_BIO,
    image: "/images/PoshTraining.jpg",
    published: true,
    registrationOpen: true,
  },
];

export const REFLECTIONS: Reflection[] = [
  {
    id: "rf-1",
    slug: "the-human-behind-the-headcount",
    title: "The human behind the headcount",
    theme: "Human behaviour at work",
    excerpt:
      "Workplaces measure output beautifully and behaviour poorly. Yet almost every business problem I'm asked to solve is, underneath, a human one.",
    quote:
      "Every business problem I have been asked to solve was, underneath, a question about how people feel when no one is watching.",
    date: "2026-10-12",
    readTime: "4 min",
    featured: true,
    published: true,
    body: [
      "In more than a decade of training rooms, I have rarely been called in for a skills problem. The brief usually says communication, or productivity, or conflict. Underneath, it is almost always about how people feel when no one is watching: whether they feel safe to disagree, seen when they contribute, and trusted when they make a call.",
      "Modern workplaces measure output beautifully. Dashboards tell us what got done, how fast, and by whom. What they rarely tell us is why a capable team goes quiet in meetings, or why a high performer suddenly stops volunteering ideas. Behaviour is the leading indicator. Output is the lagging one.",
      "So I start every engagement with the same question for leaders: what behaviour do you want to see more of on an ordinary Tuesday? Not at the offsite, not in the town hall. On a Tuesday. The answer tells us what to design, what to measure, and what to stop doing.",
      "People are not resources to be optimised. They are the business. When we treat behaviour with the same seriousness we give to numbers, the numbers tend to follow.",
    ],
  },
  {
    id: "rf-2",
    slug: "agility-is-a-learning-habit",
    title: "Agility is a learning habit, not a personality trait",
    theme: "Leadership agility",
    excerpt:
      "We talk about agile leaders as though they were born that way. In my experience, agility is simply what continuous learning looks like from the outside.",
    quote: "Agility is simply what continuous learning looks like from the outside.",
    date: "2026-08-24",
    readTime: "4 min",
    featured: false,
    published: true,
    body: [
      "We often describe agile leaders as though agility were a personality trait: some people have it, some don't. In my experience, agility is far more ordinary than that. It is simply what continuous learning looks like from the outside.",
      "The leaders I admire most are not the ones with all the answers. They are the ones who are visibly, comfortably still learning: asking the junior analyst to explain the new tool, changing their mind in a meeting without losing face, reading outside their industry.",
      "Most workshops feel great and change nothing. Behaviour change doesn't happen in the room; it happens in the awkward moment three days later when someone has to do the new thing for the first time. That is why our programmes are designed for Monday, not for the applause on Friday.",
      "If you want an agile organisation, make learning safe, small and frequent. One new behaviour, practised often, reinforced by a manager who knows what to look for. Unglamorous, and the only thing that works.",
    ],
  },
  {
    id: "rf-3",
    slug: "resilient-cultures-are-built-in-small-rooms",
    title: "Resilient cultures are built in small rooms",
    theme: "Building resilient cultures",
    excerpt:
      "Culture isn't the poster in the lobby. It is the hundred small conversations that happen after a mistake, a complaint, or a hard quarter.",
    quote:
      "Culture is not the poster in the lobby. It is what happens in the small room after something goes wrong.",
    date: "2026-06-30",
    readTime: "5 min",
    featured: false,
    published: true,
    body: [
      "Culture isn't the poster in the lobby or the values slide in the induction deck. It is what happens in the small room after something goes wrong: a missed target, a difficult complaint, a decision that didn't land.",
      "My work in PoSH compliance has taught me this more clearly than anything else. A policy is necessary, but it is never sufficient. What protects people is a committee that is trained, a manager who listens without defending, and a workforce that genuinely believes speaking up is safe.",
      "Resilient cultures are not the ones that never face strain. They are the ones where strain gets talked about early, honestly and fairly, so it never becomes a crisis. That resilience is built deliberately, through structures, skills and a thousand small acts of consistency.",
      "If you are building a culture, look less at your campaigns and more at your conversations. That is where it lives.",
    ],
  },
  {
    id: "rf-4",
    slug: "how-the-magic-book-club-began",
    title: "How the Magic Book Club began",
    theme: "Community",
    excerpt:
      "It started with a handful of readers and one nagging question: what if reading didn't have to be a solitary thing?",
    quote: "The magic was never the books. It was watching a shy reader become an author in front of friends.",
    date: "2026-04-18",
    readTime: "3 min",
    featured: false,
    published: true,
    body: [
      "The first meet had barely enough people to fill a table. I remember worrying nobody would come back. Reading is such a private thing; why would anyone want to make it public?",
      "But they did come back, and they brought friends. Somewhere between the third and the tenth meet, it stopped being a book club and became a community of readers and leaders who now show up as much for each other as for the books.",
      "The magic was never the books, really. It was watching a shy reader stand up one evening and share something they had written themselves, and the whole room leaning in.",
      "We meet on-ground and online now, students and CXOs in the same conversation. If you love books and suspect they're better shared, there's a chair with your name on it.",
    ],
  },
];

/* ---------- Lookups ---------- */

export function todayIST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

const byStart = (a: Workshop, b: Workshop) =>
  (a.date + a.startTime).localeCompare(b.date + b.startTime);

export function getUpcomingWorkshops(limit?: number) {
  const today = todayIST();
  const list = WORKSHOPS.filter((w) => w.published && w.date >= today).sort(byStart);
  return limit ? list.slice(0, limit) : list;
}

export function getWorkshop(slug: string) {
  return WORKSHOPS.find((w) => w.slug === slug && w.published) ?? null;
}

export function getReflections() {
  return REFLECTIONS.filter((r) => r.published).sort((a, b) => b.date.localeCompare(a.date));
}

export function getReflection(slug: string) {
  return getReflections().find((r) => r.slug === slug) ?? null;
}

export function getFeaturedReflection() {
  const list = getReflections();
  return list.find((r) => r.featured) ?? list[0] ?? null;
}
