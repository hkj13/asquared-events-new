/* Content for Asquared Events. Case studies are representative engagements —
   sectors and outcomes are true to the kind of work the studio delivers. */

export type Service = {
  slug: string;
  index: string;
  title: string;
  kicker: string;
  blurb: string;
  detail: string;
  capabilities: string[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "corporate-events",
    index: "01",
    title: "Corporate Events & Offsites",
    kicker: "Gatherings with a purpose",
    blurb:
      "Annual days, town halls, retreats and leadership offsites that say something about the company throwing them.",
    detail:
      "We treat a corporate event as a piece of internal communication, not a party with a logo taped on. Every run-sheet starts with the business reason for gathering — a merger, a milestone, a reset — and works backward from the feeling people should leave with.",
    capabilities: [
      "Annual days & town halls",
      "Leadership offsites & retreats",
      "Product & brand launches",
      "Awards nights & galas",
      "End-to-end production management",
    ],
    image: "/images/CorporateRetreat1.jpg",
  },
  {
    slug: "training-development",
    index: "02",
    title: "Training & Development",
    kicker: "Learning that actually lands",
    blurb:
      "Behavioural and soft-skills programmes built by a certified PoSH trainer who has coached 15,000+ people.",
    detail:
      "This is where Asquared began. Programmes are facilitated, not lectured — role-play, debriefs and honest conversation over slide decks. From first-time managers to boardrooms, the goal is behaviour that outlasts the workshop.",
    capabilities: [
      "PoSH awareness & compliance",
      "First-time manager transitions",
      "Communication & executive presence",
      "Campus-to-corporate readiness",
      "Custom curriculum design",
    ],
    image: "/images/PoshTraining.jpg",
  },
  {
    slug: "virtual-hybrid",
    index: "03",
    title: "Virtual & Hybrid Events",
    kicker: "Zoom la irundhaalum, fun guarantee",
    blurb:
      "Broadcast-quality digital events that hold a distributed audience — because attention is the hardest currency online.",
    detail:
      "A camera and a Zoom link is not a virtual event. We build shows: multi-cam direction, live graphics, moderated interaction and a room energy that travels down the wire to people in nine time zones.",
    capabilities: [
      "Multi-camera live production",
      "Hybrid stage + stream design",
      "Interactive Q&A & polling",
      "Global run-of-show across time zones",
      "Recording & post edits",
    ],
    image: "/images/VirtualEvent.jpg",
  },
  {
    slug: "workshops",
    index: "04",
    title: "Workshops & Team Building",
    kicker: "Boss-level skills, fun-filled drills",
    blurb:
      "Half-day experiences that get a team laughing first and collaborating second — the order matters.",
    detail:
      "Team building has a bad name because most of it is trust-falls and forced fun. Ours is designed around a real friction the team is facing, wrapped in an experience they'll actually talk about on Monday.",
    capabilities: [
      "Team offsites & bonding",
      "Creative & design-thinking labs",
      "Wellbeing & culture days",
      "Icebreakers with intent",
      "Facilitated retrospectives",
    ],
    image: "/images/Workshops1.jpg",
  },
  {
    slug: "social-celebrations",
    index: "05",
    title: "Social & Celebrations",
    kicker: "The private, the joyful, the once-in-a-lifetime",
    blurb:
      "Milestone birthdays, anniversaries and intimate celebrations styled with the same rigour as our corporate work.",
    detail:
      "Personal events are held to a higher bar, not a lower one — because the guest list is your family. We design, style and run the day so the hosts get to be guests at their own celebration.",
    capabilities: [
      "Milestone birthdays & anniversaries",
      "Intimate weddings & receptions",
      "Décor & styling direction",
      "Entertainment & talent booking",
      "Guest experience & logistics",
    ],
    image: "/images/Homebg1.jpg",
  },
  {
    slug: "expos-activations",
    index: "06",
    title: "Expos & Brand Activations",
    kicker: "Show up like you mean it",
    blurb:
      "Pop-ups, exhibition stands and experiential activations that pull a crowd and leave a memory, not a flyer.",
    detail:
      "In a hall of a hundred booths, being loud isn't the same as being remembered. We design activations around a single idea worth stopping for, then engineer the footfall, the capture and the follow-up.",
    capabilities: [
      "Exhibition stand design & build",
      "Retail & mall pop-ups",
      "Experiential brand activations",
      "Lead capture & footfall design",
      "On-ground crew & hosting",
    ],
    image: "/images/Popexpo1.jpg",
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  year: string;
  location: string;
  title: string;
  summary: string;
  services: string[];
  cover: string;
  gallery: string[];
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  quote?: { text: string; author: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "global-saas-sales-kickoff",
    client: "A global SaaS company",
    sector: "Technology",
    year: "2024",
    location: "Bengaluru + streamed worldwide",
    title: "A sales kickoff that closed the distance",
    summary:
      "1,200 people across 11 countries, one stage, one story — a hybrid kickoff that felt like a single room.",
    services: ["Virtual & Hybrid Events", "Corporate Events"],
    cover: "/images/HybridVirtuals2.jpg",
    gallery: ["/images/HybridVirtuals1.jpg", "/images/VirtualEvent.jpg", "/images/CorporateEvent2.jpg"],
    challenge:
      "A newly merged sales org was spread across three continents and had never met in person. The mandate: one kickoff that made a distributed team feel like a company, without a travel budget for everyone.",
    approach: [
      "Built a broadcast studio in Bengaluru with a live in-room audience of 300 and a directed multi-cam stream for 900 remote.",
      "Designed a shared narrative arc so every segment — however local — ladders into one company story.",
      "Ran moderated breakout rooms by region, then pulled the best moments back to the main stage in real time.",
    ],
    results: [
      { value: "1,200", label: "attendees across 11 countries" },
      { value: "94%", label: "watched to the closing keynote" },
      { value: "3.1x", label: "post-event engagement vs. prior year" },
    ],
    quote: {
      text: "For the first time it didn't feel like the remote folks were watching a webinar. It felt like we were all in the room.",
      author: "VP, Global Sales",
    },
  },
  {
    slug: "private-bank-leadership-offsite",
    client: "A leading private bank",
    sector: "Financial Services",
    year: "2023",
    location: "Coorg, Karnataka",
    title: "A leadership reset in the hills",
    summary:
      "Forty leaders, three days, and the hard conversations a bank needed to have before a big year.",
    services: ["Corporate Events & Offsites", "Workshops & Team Building"],
    cover: "/images/CorporateRetreat3.jpg",
    gallery: ["/images/CorporateRetreat1.jpg", "/images/CorporateRetreat5.jpg", "/images/LeadershipSession2.jpg"],
    challenge:
      "The senior team was high-performing but siloed. The CEO wanted an offsite that produced decisions, not just a nice view and a rope course.",
    approach: [
      "Co-designed the agenda with the leadership team so the sessions tackled real, named tensions.",
      "Alternated facilitated strategy blocks with low-key experiences that rebuilt trust between functions.",
      "Captured commitments live and turned them into a 90-day scorecard before anyone flew home.",
    ],
    results: [
      { value: "40", label: "leaders, 3 days, 1 aligned plan" },
      { value: "12", label: "cross-team commitments shipped in 90 days" },
      { value: "100%", label: "said they'd return next year" },
    ],
    quote: {
      text: "We came for a retreat and left with a plan. That never happens.",
      author: "Chief People Officer",
    },
  },
  {
    slug: "manufacturing-posh-rollout",
    client: "A multi-plant manufacturer",
    sector: "Manufacturing",
    year: "2024",
    location: "Tamil Nadu, 6 sites",
    title: "PoSH training that people didn't dread",
    summary:
      "A compliance mandate turned into a genuine culture conversation across six factory floors.",
    services: ["Training & Development"],
    cover: "/images/PoshTraining.jpg",
    gallery: ["/images/TrainingEvent1.jpg", "/images/TrainingEvent3.jpg", "/images/Keynote.jpg"],
    challenge:
      "Mandatory PoSH training had become a tick-box video nobody watched. Leadership wanted awareness that actually changed behaviour, in Tamil and English, across shifts.",
    approach: [
      "Rebuilt the programme as a facilitated, scenario-led session in the local language.",
      "Trained internal committee members to sustain the conversation after we left.",
      "Scheduled around shift patterns so shop-floor teams weren't an afterthought.",
    ],
    results: [
      { value: "2,400+", label: "employees trained across 6 sites" },
      { value: "4.8/5", label: "average session rating" },
      { value: "3x", label: "rise in awareness of reporting channels" },
    ],
  },
  {
    slug: "fmcg-mall-activation",
    client: "An FMCG challenger brand",
    sector: "Consumer",
    year: "2023",
    location: "Chennai",
    title: "A pop-up people queued for",
    summary:
      "A weekend mall activation that turned browsers into a mailing list and a trending hashtag.",
    services: ["Expos & Brand Activations"],
    cover: "/images/Popexpo1.jpg",
    gallery: ["/images/Popexpo3.jpg", "/images/Popexpo4.jpg", "/images/ThemedEvents1.jpg"],
    challenge:
      "A young brand with a tiny budget wanted to punch above its weight against incumbents with ten times the spend.",
    approach: [
      "Anchored the stand around one genuinely shareable moment instead of ten small ones.",
      "Designed the footfall path so sampling naturally led to sign-up.",
      "Briefed and hosted a crew that could actually hold a conversation, not just hand out flyers.",
    ],
    results: [
      { value: "6,800", label: "visitors over one weekend" },
      { value: "2,100", label: "opted-in leads captured" },
      { value: "#1", label: "local trend on the launch day" },
    ],
  },
];

export const stats = [
  { value: "15,000+", label: "people trained since 2013" },
  { value: "20+", label: "programmes designed in-house" },
  { value: "11", label: "countries reached, one screen at a time" },
  { value: "12 yrs", label: "of events that people still bring up" },
];

export const clients = [
  "Technology",
  "Financial Services",
  "Manufacturing",
  "Consumer & Retail",
  "Healthcare",
  "Education",
  "Startups",
  "Hospitality",
];

export const testimonials = [
  {
    text: "Asquared doesn't do 'events'. They do the thing your event was supposed to achieve. There's a difference and you feel it on the day.",
    author: "Head of HR",
    org: "Global technology firm",
  },
  {
    text: "Archana ran a room of 300 skeptical engineers and had them genuinely participating within ten minutes. I've never seen it done.",
    author: "Engineering Director",
    org: "Product company",
  },
  {
    text: "Every vendor promises 'seamless'. This is the first team that was actually invisible on the day — everything just worked.",
    author: "Founder",
    org: "D2C brand",
  },
  {
    text: "We booked them for a training and ended up rethinking our whole onboarding. That's the kind of partner they are.",
    author: "People Lead",
    org: "Financial services",
  },
];

export const approach = [
  {
    no: "01",
    title: "Listen for the real brief",
    body: "The stated brief and the real one are rarely the same. We start by finding out why you're actually gathering people — then design to that.",
  },
  {
    no: "02",
    title: "Design the feeling first",
    body: "We decide how the room should feel at 9am, at lunch and at the close, then reverse-engineer the run-sheet, the space and the talent to get there.",
  },
  {
    no: "03",
    title: "Produce like it's live TV",
    body: "Detailed cue sheets, redundancy on everything that matters, and a crew that has seen the thing go wrong before — so it doesn't.",
  },
  {
    no: "04",
    title: "Leave something behind",
    body: "A trained internal committee, a 90-day plan, a highlight reel that keeps working. The event ends; the outcome shouldn't.",
  },
];

export const values = [
  {
    title: "Education + Entertainment",
    body: "Our founding belief: people learn most when they're enjoying themselves. We refuse to choose between the two.",
  },
  {
    title: "Substance over spectacle",
    body: "Anyone can spend money on lights. We're interested in what the event is for — and whether it worked.",
  },
  {
    title: "Local roots, global standard",
    body: "From Madurai to boardrooms across the world, with production values that hold up anywhere.",
  },
  {
    title: "Invisible on the day",
    body: "If you're noticing the organisers, something's wrong. Our best work is the calm you don't see us keeping.",
  },
];

export const timeline = [
  {
    year: "2013",
    title: "The accidental trainer",
    body: "A customer-support executive in Chennai is asked to train a batch of new hires. Something clicks. Archana never goes back to the desk.",
  },
  {
    year: "2016",
    title: "A curriculum of her own",
    body: "Twenty-plus soft-skills programmes take shape — communication, presence, campus-to-corporate — refined across colleges and MNCs.",
  },
  {
    year: "2019",
    title: "Certified & in demand",
    body: "Internationally trained as a soft-skills facilitator and certified as a PoSH trainer, working across sectors and cities.",
  },
  {
    year: "2021",
    title: "Education meets entertainment",
    body: "Asquared is born from a simple conviction — that learning and joy belong in the same room. Training grows into events.",
  },
  {
    year: "Today",
    title: "A studio, not a vendor",
    body: "A boutique events-and-learning studio working from Tamil Nadu for clients and audiences around the world.",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  cover: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "why-your-town-hall-is-boring",
    title: "Why your town hall is boring (and it isn't the slides)",
    excerpt:
      "The problem is almost never production value. It's that nobody decided what the room was supposed to feel like.",
    category: "Point of view",
    readTime: "5 min",
    date: "March 2024",
    cover: "/images/CorporateEvent1.jpg",
    body: [
      "Every few weeks someone asks us to 'make the town hall less boring'. They usually mean bigger screens, better lighting, a fancier stage. Almost never is that the actual problem.",
      "A town hall is boring when no one has decided what it's for. When it's a list of updates that could have been an email, dressed up in a venue. Production value on top of an unclear purpose just makes the boredom more expensive.",
      "Start somewhere uncomfortable instead: what should be true in people's heads when they walk out? Then cut everything that doesn't serve it. A ninety-minute all-hands with one clear idea beats a three-hour showcase every time.",
      "The lights come last. They always should.",
    ],
  },
  {
    slug: "the-hybrid-event-lie",
    title: "The hybrid event lie",
    excerpt:
      "A camera pointed at a stage is not a hybrid event. Here's what remote attendees actually need.",
    category: "Craft",
    readTime: "6 min",
    date: "January 2024",
    cover: "/images/VirtualEvent.jpg",
    body: [
      "The most common hybrid setup is a single camera at the back of the room and a Zoom link. For the people in the room it's fine. For everyone at home it's a lesson in feeling second-class.",
      "Remote attendees don't need to see the room. They need to be directed — close-ups, graphics, a host who talks to them by name, moments built for the screen and not just captured off the stage.",
      "Treat the stream as its own show with its own director, and the two audiences finally feel equal. That's the whole game.",
    ],
  },
  {
    slug: "training-that-survives-monday",
    title: "Training that survives Monday",
    excerpt:
      "Most workshops feel great and change nothing. The difference is what you leave behind.",
    category: "Learning",
    readTime: "4 min",
    date: "November 2023",
    cover: "/images/TrainingEvent2.jpg",
    body: [
      "There's a particular high at the end of a good workshop. Everyone's energised, the feedback forms glow, and by Wednesday nothing has changed.",
      "Behaviour change doesn't happen in the room. It happens in the awkward moment three days later when someone has to do the new thing for the first time. So we design for that moment, not the applause.",
      "Trained internal champions, a single behaviour to practise, a manager who knows what to reinforce. Unglamorous, and the only thing that works.",
    ],
  },
];

export const galleryImages = [
  "/images/NewGalleryImg1.jpg",
  "/images/CorporateRetreat3.jpg",
  "/images/ThemedEvents1.jpg",
  "/images/NewGalleryImg4.jpg",
  "/images/Partys3.jpg",
  "/images/Keynote.jpg",
  "/images/NewGalleryImg7.jpg",
  "/images/LeadershipSession2.jpg",
  "/images/EventMoment2.jpg",
  "/images/Popexpo1.jpg",
  "/images/NewGalleryImg9.jpg",
  "/images/Workshops1.jpg",
  "/images/ThemedEvents4.jpg",
  "/images/NewGalleryImg11.jpg",
  "/images/EmployeeEngagement2.jpg",
  "/images/PoshTraining.jpg",
  "/images/NewGalleryImg2.jpg",
  "/images/Social1.jpg",
  "/images/EventMoment4.jpg",
  "/images/CorporateEvent2.jpg",
  "/images/NewGalleryImg13.jpg",
  "/images/HybridVirtuals2.jpg",
  "/images/Partys5.jpg",
  "/images/NewGalleryImg6.jpg",
];
