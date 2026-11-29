import type { AsqEvent, Reflection } from "./types";

/* Events & Founder's Desk content.
 *
 * To add an event or reflection, add an entry below and redeploy. Events
 * move from "Upcoming" to "Recently hosted" automatically once their date has
 * passed (pages revalidate hourly). */

export const EVENTS: AsqEvent[] = [
  {
    slug: "saree-brunch-vision-board",
    title: "Saree Brunch & Vision Board",
    tagline: "Dream · Plan · Achieve",
    summary:
      "Drape your favourite saree, settle in for a leisurely brunch, and create a vision board for the year ahead in warm, like-minded company.",
    date: "2026-12-21",
    startTime: "10:30",
    endTime: "13:30",
    venue: "Saibaba Colony",
    city: "Coimbatore",
    poster: "/images/posters/saree-brunch-vision-board.jpg",
    posterSize: [1199, 1312],
    highlights: ["Saree brunch", "Vision board making", "Dream, plan & set intentions", "Connect with like-minded people"],
  },
  {
    slug: "little-hand-happy-hearts",
    title: "Little Hand Happy Hearts",
    tagline: "A creative day for parents & children",
    summary:
      "A joyful morning for parents and children to paint, make, solve and listen to stories together, built around spending real, unhurried time with each other.",
    date: "2026-11-21",
    startTime: "10:30",
    endTime: "13:30",
    venue: "Nungambakkam",
    city: "Chennai",
    poster: "/images/posters/little-hand-happy-hearts.jpg",
    posterSize: [1054, 1492],
    audience: "For parents & children (7+ years)",
    highlights: ["Painting session", "Creative DIY workshop", "Parent-child puzzle time", "Storytelling corner"],
    whyJoin: ["Spend quality time together", "Unleash creativity", "Build stronger bonds", "Make new friends"],
    included: ["Snack break", "Recognition & goodies", "Take-home creation"],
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

const byStart = (a: AsqEvent, b: AsqEvent) => (a.date + a.startTime).localeCompare(b.date + b.startTime);

export function getUpcomingEvents(limit?: number) {
  const today = todayIST();
  const list = EVENTS.filter((e) => e.date >= today).sort(byStart);
  return limit ? list.slice(0, limit) : list;
}

export function getPastEvents() {
  const today = todayIST();
  return EVENTS.filter((e) => e.date < today).sort((a, b) => byStart(b, a));
}

export function getEvent(slug: string) {
  return EVENTS.find((e) => e.slug === slug) ?? null;
}

export function isPast(e: AsqEvent) {
  return e.date < todayIST();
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
