import { MEDIA } from "./media";

/* Static page copy for Asquared & Co. Events and Founder's Desk
 * reflections live in src/lib/catalog.ts; gallery images in gallery.ts. */

export const HOME = {
  headline: "People. Possibilities. Progress.",
  subheadline:
    "Empowering organizations and leaders through transformative learning, strategic HR consulting, and curating meaningful corporate experiences.",
};

export const METRICS = [
  { label: "Scale & Reach", value: "15,000+", detail: "Professionals & leaders trained" },
  {
    label: "Global Footprint",
    value: "India · SE Asia · Global",
    detail: "Deliveries across India, Southeast Asia and international markets",
  },
  {
    label: "Community Leadership",
    value: "The Magic Book Club",
    detail: "Founder of a thriving community of readers and leaders",
  },
];

export const PILLARS = [
  {
    key: "learning",
    name: "Asquared Learning",
    focus: "Capability & Skill Building",
    deliverable: "High-impact behavioural & leadership workshops",
    href: "/learning",
    media: MEDIA.pillarLearning,
  },
  {
    key: "consulting",
    name: "Asquared Consulting",
    focus: "Organizational Architecture",
    deliverable: "Strategic HR, OD, PoSH & L&D Advisory",
    href: "/consulting",
    media: MEDIA.pillarConsulting,
  },
  {
    key: "events",
    name: "Asquared Events",
    focus: "Engagement & Community",
    deliverable: "Executive retreats, pop-ups & brand activations",
    href: "/events",
    media: MEDIA.pillarEvents,
  },
] as const;

export const LEARNING = {
  intro: "Dedicated to capability development, executive coaching, and skill transformation.",
  offerings: [
    {
      title: "Leadership & Behavioural Development",
      body: "Emotional intelligence, strategic communication, conflict resolution, executive presence, and managerial effectiveness.",
    },
    {
      title: "Corporate Training Programs",
      body: "Customized modules for middle and senior management targeting organizational competency gaps.",
    },
    {
      title: "Train-the-Trainer (TTT)",
      body: "Certification programs designed for internal facilitators to scale learning cultures.",
    },
    {
      title: "AI-Enabled Learning Design",
      body: "Integrating modern AI tools into instructional design and daily workplace productivity.",
    },
    {
      title: "Interactive Workshops",
      body: "Experiential, simulation-based learning modules for cross-functional teams.",
    },
  ],
  method: [
    { title: "Needs Analysis", body: "Alignment with corporate KPIs and competency frameworks." },
    {
      title: "Custom Architecture",
      body: "Contextualized content curation tailored to industry challenges.",
    },
    { title: "Delivery & Application", body: "High-energy, activity-based facilitation." },
    { title: "Post-Workshop Evaluation", body: "Impact metrics and sustainment toolkits." },
  ],
};

export const CONSULTING = {
  intro: "A dedicated advisory practice tailored for enterprise clients and scaling organizations.",
  domains: [
    {
      key: "A",
      title: "Business HR Consulting",
      points: [
        "Organizational Development (OD) strategies and structural alignment.",
        "Change management frameworks for fast-growing or transitioning enterprises.",
        "Employee Value Proposition (EVP) and culture transformation blueprints.",
      ],
    },
    {
      key: "B",
      title: "HR Advisory & Compliance",
      points: [
        "PoSH Compliance: end-to-end Prevention of Sexual Harassment framework implementation, Internal Committee (IC) training, external member representation, and annual reporting.",
        "People & Culture Policy formulation and employment documentation audit.",
        "Organizational Effectiveness reviews to optimize workforce productivity.",
      ],
    },
    {
      key: "C",
      title: "L&D System Consulting",
      points: [
        "Designing enterprise-wide Learning Architectures and competency matrices.",
        "Training Needs Analysis (TNA) and ROI evaluation frameworks.",
      ],
    },
  ],
};

export const EVENTS = {
  intro: "Transforming corporate events into impactful, memorable experiences.",
  portfolio: [
    {
      title: "Corporate Events & Offsites",
      body: "End-to-end conceptualization and execution of leadership retreats, strategic planning offsites, and annual meets.",
      media: MEDIA.eventCorporate,
    },
    {
      title: "Workshops & Team Building",
      body: "Custom team-bonding experiences, icebreakers, and problem-solving simulations.",
      media: MEDIA.eventWorkshops,
    },
    {
      title: "Pop-Ups & Community Gatherings",
      body: "Niche networking events, curated intimate corporate lunches, and panel discussions.",
      media: MEDIA.eventPopups,
    },
    {
      title: "Brand Activations",
      body: "Physical and experiential brand touchpoints for corporate launches.",
      media: MEDIA.eventBrand,
    },
    {
      title: "Author Events & Fireside Chats",
      body: "Curated literary events, book launches, and executive author interactions.",
      media: MEDIA.eventAuthor,
    },
  ],
};

export const FOUNDER = {
  philosophy:
    "A woman who loves learning, loves life, explores possibilities, and wants to leave a meaningful impact.",
  narrative: [
    "Archana Chandrasekar grew up in Madurai, and her path into leadership development began almost by accident: as a customer-support professional in Chennai, she was asked to train a batch of new hires. She discovered she was far more at home at the front of the room than behind a desk, and never looked back.",
    "Since 2013 she has trained more than 15,000 professionals and leaders across MNCs, colleges and institutes, designed 20+ behavioural and leadership programmes, and become an internationally trained facilitator and certified PoSH trainer, working across Indian states and with audiences in Southeast Asia, the UK and Europe.",
    "Along the way she founded The Magic Book Club, built a 7,000-strong YouTube learning community, and took the stage as a featured speaker at Future Next 2026. Her conviction has stayed constant: people learn and grow most when the experience respects their intelligence and their humanity.",
  ],
  vision:
    "Asquared & Co. brings that conviction under one roof. Learning builds capability, Consulting builds the organizational architecture that sustains it, and Events build the community and shared moments that make it stick. Three arms, one standard: measurable progress for people and the organizations they power.",
  journey: [
    { year: "2013", title: "The accidental trainer", body: "Asked to train a batch of new hires in Chennai, Archana finds her calling at the front of the room." },
    { year: "2016", title: "A curriculum of her own", body: "20+ programmes on communication, presence and leadership take shape across colleges and MNCs." },
    { year: "2019", title: "Certified & cross-border", body: "Internationally trained as a facilitator and certified as a PoSH trainer; work expands across states and borders." },
    { year: "2021", title: "Learning meets experience", body: "Asquared is founded on the belief that learning and meaningful experiences belong in the same room." },
    { year: "2023", title: "The Magic Book Club", body: "A reading community begins around one table and grows into a thriving circle of readers and leaders." },
    { year: "Today", title: "Asquared & Co.", body: "Learning, Consulting and Events unified into a single founder-led platform for organizations and leaders." },
  ],
  credentials: [
    "Internationally trained facilitator",
    "Certified PoSH trainer",
    "15,000+ professionals & leaders trained since 2013",
    "Featured speaker, Future Next 2026 (Creya, Chennai)",
    "Founder, The Magic Book Club",
    "7,000+ YouTube learning community",
  ],
};

export const BOOK_CLUB = {
  title: "The Magic Book Club",
  subtitle: "Readers' Community",
  forum: "A Readers' Forum by Asquared",
  pillars: ["Read", "Connect", "Discover", "Belong"],
  promise: "More than a book club… a community of stories!",
  manifesto:
    "Where every reader has a voice, every author has a story, and every connection opens a new chapter.",
  story: [
    "It began the way the best things do, quietly. A handful of readers around a single table, and a shared belief that a good book is better shared. Archana built The Magic Book Club from that first meet into a thriving circle of 50+ readers and authors who now show up for each other as much as for the books.",
    "There are on-ground circles and online sessions. There are schoolkids and CXOs in the same conversation. And every so often, a reader finds the courage to share their own writing, and becomes an author in front of the friends who got them there.",
  ],
  stats: [
    { value: "50+", label: "Readers & authors in the circle" },
    { value: "Online & offline", label: "Meetups through the year" },
    { value: "Ages 7+", label: "Because stories are for everyone" },
  ],
  features: [
    { icon: "users", title: "Reader Meetups", detail: "Online & offline" },
    { icon: "feather", title: "Meet the Authors", detail: "Conversations & inspiration" },
    { icon: "gift", title: "Quarterly Goodies", detail: "Curated surprises" },
    { icon: "network", title: "Reader Networking", detail: "Connect with fellow readers" },
    { icon: "mic", title: "Your Story, Your Stage", detail: "Feature on our podcast & YouTube" },
    { icon: "book", title: "The Book Swap Corner", detail: "Exchange books" },
    { icon: "trophy", title: "Reader of the Month", detail: "Get recognised" },
    { icon: "pen", title: "The Unpublished Pages", detail: "Share your writing" },
    { icon: "calendar", title: "The 30-Day Reading Challenge", detail: "Build the reading habit" },
    { icon: "coffee", title: "Literary Hangouts", detail: "Relaxed meetups with readers" },
    { icon: "puzzle", title: "Themed Discussions, Quizzes & Book Games", detail: "Play, debate and discover" },
  ],
  membership: {
    name: "Annual Membership",
    price: "₹2,000",
    term: "One-time subscription for 12 months",
    includes: [
      "All meetups free",
      "Quarterly goodies",
      "Conversations with authors",
      "Networking with fellow readers & influencers",
      "Chance to feature in our podcast / YouTube videos",
    ],
    eligibility: "Open to readers aged 7+",
    eligibilityNote: "Because stories are for everyone!",
  },
};
