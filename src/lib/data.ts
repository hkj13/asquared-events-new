/* Content for Asquared Events. The initiatives below (training, the Magic Book
   Club, podcast, festive experiences) are real to the studio; client names are
   held in confidence and some figures are rounded. */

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
      "We treat a corporate event as a piece of internal communication, not a party with a logo taped on. Every run-sheet starts with the business reason for gathering, a merger, a milestone, a reset, and works backward from the feeling people should leave with.",
    capabilities: [
      "Annual days & town halls",
      "Leadership offsites & retreats",
      "Product & brand launches",
      "Awards nights & galas",
      "End-to-end production management",
    ],
    image: "/images/Corporate-Team.jpg",
  },
  {
    slug: "training-development",
    index: "02",
    title: "Training & Development",
    kicker: "Learning that actually lands",
    blurb:
      "Behavioural and soft-skills programmes built by a certified PoSH trainer who has coached 15,000+ people across India.",
    detail:
      "This is where Asquared began. Programmes are facilitated, not lectured, role-play, debriefs and honest conversation over slide decks. From first-year students in Madurai to boardrooms in Mumbai, the goal is behaviour that outlasts the workshop, in the language of the room.",
    capabilities: [
      "PoSH awareness & compliance",
      "First-time manager transitions",
      "Communication & executive presence",
      "Campus-to-corporate readiness",
      "Custom curriculum design",
    ],
    image: "/images/Training-Session.jpg",
  },
  {
    slug: "virtual-hybrid",
    index: "03",
    title: "Virtual & Hybrid Events",
    kicker: "Zoom la irundhaalum, fun guarantee",
    blurb:
      "Broadcast-quality digital events that hold a room spread from Chennai to Colombo to London.",
    detail:
      "A camera and a Zoom link is not a virtual event. We build shows: multi-cam direction, live graphics, moderated interaction and a room energy that travels down the wire, whether your people are in one city or across Europe.",
    capabilities: [
      "Multi-camera live production",
      "Hybrid stage + stream design",
      "Interactive Q&A & polling",
      "Global run-of-show across time zones",
      "Recording & post edits",
    ],
    image: "/images/Podcast-Studio.jpg",
  },
  {
    slug: "workshops",
    index: "04",
    title: "Workshops & Team Building",
    kicker: "Boss-level skills, fun-filled drills",
    blurb:
      "Half-day experiences that get a team laughing first and collaborating second, the order matters.",
    detail:
      "Team building has a bad name because most of it is trust-falls and forced fun. Ours is designed around a real friction the team is facing, wrapped in an experience they'll actually talk about on Monday.",
    capabilities: [
      "Team offsites & bonding",
      "Creative & design-thinking labs",
      "Wellbeing & culture days",
      "Icebreakers with intent",
      "Facilitated retrospectives",
    ],
    image: "/images/Corporate-Visit.jpg",
  },
  {
    slug: "social-celebrations",
    index: "05",
    title: "Social & Family Celebrations",
    kicker: "For the people who matter most",
    blurb:
      "Milestone birthdays, festive mornings and family days designed around one question: when did you last spend real time together?",
    detail:
      "Personal events are held to a higher bar, not a lower one, because the guest list is your family. From Christmas mornings to milestone celebrations, we design the day so the hosts get to be present at their own party, and so parents and children actually play together instead of just sharing a room.",
    capabilities: [
      "Festive & seasonal celebrations",
      "Parent-and-child experiences",
      "Milestone birthdays & anniversaries",
      "Décor, styling & entertainment",
      "Guest experience & logistics",
    ],
    image: "/images/Christmas-Family.jpg",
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
    slug: "the-magic-book-club",
    client: "An Asquared community initiative",
    sector: "Community",
    year: "Ongoing",
    location: "Chennai + online, pan-India",
    title: "A reading community, built one meet at a time",
    summary:
      "The Magic Book Club started with a handful of readers around a single table. It is now 50+ readers and authors who keep showing up, month after month, for each other.",
    services: ["The Magic Book Club", "Community building"],
    cover: "/images/BookClub-Community.jpg",
    gallery: [
      "/images/BookClub-Reading.jpg",
      "/images/BookClub-Family.jpg",
      "/images/BookClub-Outdoor.jpg",
    ],
    challenge:
      "Reading is a private habit; community is a public act. The hard part was turning solitary readers into people who would keep coming back for each other, not just for the next book.",
    approach: [
      "Hosted small, warm meets where nobody is quizzed and everybody is heard.",
      "Mixed the formats, on-ground circles, outdoor meetups and online sessions, so distance is never the reason to miss out.",
      "Gave readers a stage to become authors, sharing their own writing with the group.",
    ],
    results: [
      { value: "50+", label: "readers & authors in the circle" },
      { value: "All ages", label: "from schoolkids to working professionals" },
      { value: "Monthly", label: "meets, on-ground and online" },
    ],
    quote: {
      text: "I came for the books and stayed for the people. It's the first club that actually felt like a family.",
      author: "Magic Book Club member",
    },
  },
  {
    slug: "training-across-india",
    client: "Colleges & corporates across India",
    sector: "Learning & Development",
    year: "Since 2013",
    location: "Tamil Nadu, Andhra, Karnataka, Delhi, Kolkata & beyond",
    title: "Fifteen thousand people, one behaviour at a time",
    summary:
      "From campus auditoriums to corporate training rooms across the country, a decade of soft-skills programmes that actually change how people show up.",
    services: ["Training & Development"],
    cover: "/images/Corporate-Training.jpg",
    gallery: [
      "/images/College-Training.jpg",
      "/images/Training-Session.jpg",
      "/images/College-Group.jpg",
    ],
    challenge:
      "Soft-skills training has a reputation problem, people expect a dull day out of the office. The brief, every single time, is to change behaviour without boring a single person in the room.",
    approach: [
      "Facilitated, never lectured, role-play and honest conversation instead of slide decks.",
      "Adapted to the room, first-year students and first-time managers need very different energy.",
      "Delivered in the language of the room, across cities and states.",
    ],
    results: [
      { value: "15,000+", label: "students & professionals trained" },
      { value: "20+", label: "programmes designed in-house" },
      { value: "6+ states", label: "and audiences abroad" },
    ],
    quote: {
      text: "She ran a hall of 300 restless students and had them genuinely participating within ten minutes.",
      author: "Placement Head, engineering college",
    },
  },
  {
    slug: "posh-awareness-programmes",
    client: "Multi-plant employers",
    sector: "Compliance & Culture",
    year: "Ongoing",
    location: "Tamil Nadu & across India",
    title: "PoSH training people didn't dread",
    summary:
      "A compliance mandate, reframed into a genuine culture conversation, delivered in the local language across factory floors and offices.",
    services: ["Training & Development"],
    cover: "/images/PoshTraining.jpg",
    gallery: [
      "/images/Keynote.jpg",
      "/images/Training-Session.jpg",
      "/images/Corporate-Visit.jpg",
    ],
    challenge:
      "Mandatory PoSH training had become a tick-box video nobody watched. Leadership wanted awareness that actually changed behaviour, in Tamil and English, across every shift.",
    approach: [
      "Rebuilt the programme as a facilitated, scenario-led session in the local language.",
      "Trained internal committee members to sustain the conversation long after we left.",
      "Scheduled around shift patterns so shop-floor teams were never an afterthought.",
    ],
    results: [
      { value: "Certified", label: "PoSH trainer at the helm" },
      { value: "Tamil + English", label: "sessions for every shift" },
      { value: "Committees", label: "trained to carry it forward" },
    ],
  },
  {
    slug: "podcast-and-stage",
    client: "Asquared thought leadership",
    sector: "Media & Speaking",
    year: "Ongoing",
    location: "Studio, stage & online",
    title: "From the training room to the mic",
    summary:
      "A podcast, a 7,000-strong YouTube community and a growing stage presence, taking the studio's ideas well beyond any single event.",
    services: ["Virtual & Hybrid Events", "Speaking"],
    cover: "/images/Podcast-Studio.jpg",
    gallery: [
      "/images/Podcast-Saree.jpg",
      "/images/Recognition-Speaker.jpg",
      "/images/Candid-Event.jpg",
    ],
    challenge:
      "Great ideas from a training room usually die in that room. The goal was to give them a life of their own, in formats people actually choose to watch and listen to.",
    approach: [
      "Built a simple, repeatable studio setup for conversations on people, culture and growth.",
      "Grew a YouTube community that treats learning as something you'd watch for fun.",
      "Said yes to the stage, including as a featured speaker at industry events.",
    ],
    results: [
      { value: "7,000+", label: "YouTube community" },
      { value: "Featured", label: "speaker, Future Next 2026" },
      { value: "Ongoing", label: "conversations on people & culture" },
    ],
  },
  {
    slug: "festive-family-experiences",
    client: "Families & communities",
    sector: "Celebrations",
    year: "Seasonal",
    location: "Chennai & beyond",
    title: "The events that make room for feeling",
    summary:
      "Christmas mornings, family days and celebrations designed around a simple, slightly uncomfortable question: when did you last spend real time together?",
    services: ["Social & Family Celebrations"],
    cover: "/images/Christmas-Family.jpg",
    gallery: [
      "/images/BookClub-Family.jpg",
      "/images/Candid-Networking.jpg",
      "/images/Archana-Candid.jpg",
    ],
    challenge:
      "Most family events end with everyone in the same room, on separate phones. We wanted the opposite, moments parents and children would actually remember being in together.",
    approach: [
      "Designed play that needs a parent and a child, not just a stage they both watch.",
      "Kept it warm and low-pressure, joy over spectacle, presence over programming.",
      "Built in quiet moments as carefully as the loud ones.",
    ],
    results: [
      { value: "Families", label: "in the room, not just attendees" },
      { value: "Ages 4 to 74", label: "laughing at the same thing" },
      { value: "Phones down", label: "for the parts that mattered" },
    ],
    quote: {
      text: "My daughter still talks about that morning. I can't remember the last time an event did that.",
      author: "Parent at a family day",
    },
  },
];

export const stats = [
  { value: "15,000+", label: "people trained since 2013" },
  { value: "7K+", label: "strong YouTube community" },
  { value: "50+", label: "Magic Book Club readers & authors" },
  { value: "3 countries", label: "6+ states, on-ground & online" },
];

export const reach = {
  hubs: ["Chennai", "Mumbai", "Bengaluru"],
  india: [
    "Tamil Nadu",
    "Andhra Pradesh",
    "Karnataka",
    "Madhya Pradesh",
    "New Delhi",
    "Kolkata",
  ],
  international: ["Sri Lanka", "United Kingdom", "Europe (online & hybrid)"],
};

export const recognitions = [
  {
    title: "Featured Speaker, Future Next 2026",
    org: "Creya · Chennai",
    year: "2026",
    note: "Invited to the stage on learning, culture and building people-first organisations.",
    image: "/images/Recognition-Speaker.jpg",
  },
  {
    title: "Certified PoSH Trainer",
    org: "Prevention of Sexual Harassment",
    year: "",
    note: "Accredited to deliver PoSH awareness and committee training across organisations.",
  },
  {
    title: "Internationally trained facilitator",
    org: "Soft-skills & behavioural training",
    year: "",
    note: "Formal facilitation training carried into 20+ in-house programmes.",
  },
  {
    title: "15,000+ professionals & students trained",
    org: "MNCs, colleges & institutes",
    year: "Since 2013",
    note: "A decade of behavioural and soft-skills training across India and abroad.",
  },
  {
    title: "7,000+ YouTube community",
    org: "Asquared on YouTube",
    year: "",
    note: "A growing audience for learning that doesn't feel like a lecture.",
  },
  {
    title: "Founder, The Magic Book Club",
    org: "50+ readers & authors",
    year: "",
    note: "A reading community built, hosted and grown from the ground up.",
  },
];

export const magicBookClub = {
  eyebrow: "A community, not a client",
  title: "The Magic Book Club",
  tagline: "A room where readers become authors.",
  body: [
    "It began the way the best things do, quietly. A few readers, one table, a shared belief that a good book is better shared. Archana built the Magic Book Club from that first meet into a community of 50+ readers and authors who now show up for each other as much as for the books.",
    "There are on-ground circles and online sessions. There are schoolkids and CXOs in the same conversation. And every so often, a reader finds the courage to share their own writing, and becomes an author in front of the friends who got them there.",
  ],
  stats: [
    { value: "50+", label: "readers & authors" },
    { value: "Monthly", label: "meets, on-ground & online" },
    { value: "All ages", label: "schoolkids to CXOs" },
  ],
  images: [
    "/images/BookClub-Community.jpg",
    "/images/Archana-Reading.jpg",
    "/images/BookClub-Reading.jpg",
    "/images/BookClub-Host.jpg",
  ],
};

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
    text: "I came for the books and stayed for the people. The Magic Book Club is the first community that actually felt like a family.",
    author: "Reader",
    org: "The Magic Book Club",
  },
  {
    text: "My daughter still talks about that morning. I can't remember the last time an event made my family feel like that.",
    author: "Parent",
    org: "Family day",
  },
];

export const approach = [
  {
    no: "01",
    title: "Listen for the real brief",
    body: "The stated brief and the real one are rarely the same. We start by finding out why you're actually gathering people, then design to that.",
  },
  {
    no: "02",
    title: "Design the feeling first",
    body: "We decide how the room should feel at 9am, at lunch and at the close, then reverse-engineer the run-sheet, the space and the talent to get there.",
  },
  {
    no: "03",
    title: "Produce like it's live TV",
    body: "Detailed cue sheets, redundancy on everything that matters, and a crew that has seen the thing go wrong before, so it doesn't.",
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
    body: "Anyone can spend money on lights. We're interested in what the event is for, and whether it worked.",
  },
  {
    title: "Local roots, global standard",
    body: "From Madurai to Colombo to London, with production values that hold up anywhere.",
  },
  {
    title: "Presence over performance",
    body: "The best moments are the ones people are fully in, phones down, guards down. We design for those.",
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
    body: "Twenty-plus soft-skills programmes take shape, communication, presence, campus-to-corporate, refined across colleges and MNCs.",
  },
  {
    year: "2019",
    title: "Certified & in demand",
    body: "Internationally trained as a facilitator and certified as a PoSH trainer, now working across states and, increasingly, across borders.",
  },
  {
    year: "2021",
    title: "Education meets entertainment",
    body: "Asquared is born from a simple conviction, that learning and joy belong in the same room. Training grows into events.",
  },
  {
    year: "2023",
    title: "The Magic Book Club",
    body: "A reading community begins around one table and grows into 50+ readers and authors, on-ground and online.",
  },
  {
    year: "Today",
    title: "Studio, stage & screen",
    body: "Events, training, a podcast and a 7,000-strong YouTube community, working from Tamil Nadu for audiences across India and the world.",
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
    slug: "how-the-magic-book-club-began",
    title: "How the Magic Book Club began (and why it kept me up at night)",
    excerpt:
      "It started with a handful of readers and one nagging question: what if reading didn't have to be a solitary thing?",
    category: "Community",
    readTime: "5 min",
    date: "June 2024",
    cover: "/images/BookClub-Community.jpg",
    body: [
      "The first meet had barely enough people to fill a table. I remember worrying nobody would come back. Reading is such a private thing, why would anyone want to make it public?",
      "But they did come back. And they brought friends. Somewhere between the third and the tenth meet, it stopped being a book club and started being a community, 50-plus readers and authors who now show up as much for each other as for the books.",
      "The magic was never the books, really. It was watching a shy reader stand up one evening and share something they'd written themselves, and the whole room leaning in. That's the moment I built the club for, even before I knew it existed.",
      "We meet on-ground and online now, schoolkids and CXOs in the same conversation. If you love books and suspect they're better shared, there's a chair with your name on it.",
    ],
  },
  {
    slug: "the-20-minutes-your-kid-remembers",
    title: "The 20 minutes your child will actually remember",
    excerpt:
      "We design family events around one uncomfortable truth: kids don't remember the venue. They remember whether you were really there.",
    category: "Point of view",
    readTime: "4 min",
    date: "December 2024",
    cover: "/images/Christmas-Family.jpg",
    body: [
      "Ask any adult about a childhood celebration and they won't describe the décor. They'll describe a moment, a parent on the floor building something, a grandparent laughing, twenty minutes of undivided attention.",
      "Most family events accidentally design that moment out. Everyone ends up in the same room, on separate screens, watching a stage. Technically together. Actually apart.",
      "So we design the opposite. Play that needs a parent and a child. Quiet corners built as carefully as the loud ones. Programming that leaves room for feeling instead of filling every second.",
      "When did you last spend real time, phone down, with the people who matter most? If the honest answer is 'I can't remember', that's exactly the event we want to make with you.",
    ],
  },
  {
    slug: "from-madurai-to-colombo-to-london",
    title: "From Madurai to Colombo to London",
    excerpt:
      "How a trainer from a small Tamil Nadu town ended up holding rooms across India and, increasingly, the world.",
    category: "Studio",
    readTime: "5 min",
    date: "September 2024",
    cover: "/images/Podcast-Saree.jpg",
    body: [
      "I grew up in Madurai. For a long time my whole world was a few streets and a very big imagination. The idea that I'd one day train people across states, and speak to rooms in Sri Lanka and the UK, would have sounded absurd.",
      "But rooms are rooms. A nervous first-year student in Andhra and a senior manager in London are more alike than either would admit, both want to be seen, both light up when a session respects their intelligence.",
      "Hybrid changed the map entirely. A single well-run stream now reaches people from Chennai to Kolkata to Europe in the same hour. Distance stopped being a reason to miss out.",
      "The roots stay in Tamil Nadu. The reach just keeps growing.",
    ],
  },
  {
    slug: "why-your-town-hall-is-boring",
    title: "Why your town hall is boring (and it isn't the slides)",
    excerpt:
      "The problem is almost never production value. It's that nobody decided what the room was supposed to feel like.",
    category: "Craft",
    readTime: "5 min",
    date: "March 2024",
    cover: "/images/Corporate-Team.jpg",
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
    cover: "/images/Podcast-Studio.jpg",
    body: [
      "The most common hybrid setup is a single camera at the back of the room and a Zoom link. For the people in the room it's fine. For everyone at home it's a lesson in feeling second-class.",
      "Remote attendees don't need to see the room. They need to be directed, close-ups, graphics, a host who talks to them by name, moments built for the screen and not just captured off the stage.",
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
    cover: "/images/College-Training.jpg",
    body: [
      "There's a particular high at the end of a good workshop. Everyone's energised, the feedback forms glow, and by Wednesday nothing has changed.",
      "Behaviour change doesn't happen in the room. It happens in the awkward moment three days later when someone has to do the new thing for the first time. So we design for that moment, not the applause.",
      "Trained internal champions, a single behaviour to practise, a manager who knows what to reinforce. Unglamorous, and the only thing that works.",
    ],
  },
];

export const galleryImages = [
  "/images/BookClub-Community.jpg",
  "/images/Christmas-Family.jpg",
  "/images/Podcast-Studio.jpg",
  "/images/Archana-Reading.jpg",
  "/images/College-Group.jpg",
  "/images/BookClub-Reading.jpg",
  "/images/Podcast-Saree.jpg",
  "/images/Corporate-Team.jpg",
  "/images/BookClub-Family.jpg",
  "/images/Keynote.jpg",
  "/images/BookClub-Outdoor.jpg",
  "/images/Candid-Event.jpg",
  "/images/College-Training.jpg",
  "/images/Library-Books.jpg",
  "/images/BookClub-Host.jpg",
  "/images/Corporate-Training.jpg",
  "/images/BookClub-Meet1.jpg",
  "/images/Candid-Networking.jpg",
  "/images/Recognition-Speaker.jpg",
  "/images/BookClub-Meet2.jpg",
  "/images/Corporate-Visit.jpg",
  "/images/PoshTraining.jpg",
  "/images/Candid-Party.jpg",
  "/images/Archana-Candid.jpg",
];
