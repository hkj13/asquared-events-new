/* Gallery catalogue: every photograph and poster on the site, with a title and
 * description shown beneath it in the gallery viewer. Width/height are the
 * real pixel dimensions so the masonry grid lays out without shifting.
 * To add a photo: drop it in /public/images and add an entry here. */

export const GALLERY_CATEGORIES = [
  { key: "learning", label: "Training & Learning" },
  { key: "leadership", label: "Leadership & Advisory" },
  { key: "events", label: "Events & Celebrations" },
  { key: "book-club", label: "The Magic Book Club" },
  { key: "founder", label: "The Founder" },
  { key: "posters", label: "Event Posters" },
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number]["key"];

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  category: GalleryCategory;
  title: string;
  description: string;
};

export const GALLERY: GalleryImage[] = [
  { src: "/images/FounderPortrait.jpg", width: 901, height: 1600, category: "founder", title: "Archana Chandrasekar", description: "Founder of Asquared & Co., facilitator and HR advisor." },
  { src: "/images/Keynote.jpg", width: 1066, height: 1600, category: "leadership", title: "On stage: People, Culture, Growth", description: "Archana speaking to a corporate audience on people, culture and growth." },
  { src: "/images/Auditorium-Session.jpg", width: 1600, height: 1200, category: "leadership", title: "Addressing the auditorium", description: "Archana speaking from the podium to a full auditorium of corporate professionals during a large-format session." },
  { src: "/images/BookClub-Community.jpg", width: 1600, height: 728, category: "book-club", title: "The Magic Book Club family", description: "Members of The Magic Book Club together at a community meet, surrounded by books and magazines." },
  { src: "/images/Christmas-Family.jpg", width: 1600, height: 900, category: "events", title: "Christmas celebration", description: "A festive Christmas gathering complete with Santa, Santa hats and a room full of families." },
  { src: "/images/College-Training.jpg", width: 1600, height: 900, category: "learning", title: "Campus training in session", description: "Archana with a full classroom of students during a campus training programme." },
  { src: "/images/posters/saree-brunch-vision-board.jpg", width: 1199, height: 1312, category: "posters", title: "Saree Brunch & Vision Board", description: "Upcoming: 21 December, 10:30 AM to 1:30 PM, at Saibaba Colony, Coimbatore." },
  { src: "/images/PoshTraining.jpg", width: 1066, height: 1600, category: "leadership", title: "PoSH: A Behaviour Framework", description: "Archana leading a PoSH (Prevention of Sexual Harassment) awareness session for a corporate team." },
  { src: "/images/Podcast-Studio.jpg", width: 1600, height: 1200, category: "founder", title: "In the podcast chair", description: "Archana in the studio, ready for a conversation on people and growth." },
  { src: "/images/BookClub-Reading.jpg", width: 1600, height: 900, category: "book-club", title: "A book circle in session", description: "Members reading and working through activity sheets together at a Magic Book Club meet." },
  { src: "/images/CorporateRetreat6.jpg", width: 1440, height: 1920, category: "events", title: "Lunch at the retreat", description: "Teammates sharing a long lunch table at an offsite retreat venue." },
  { src: "/images/Corporate-Training.jpg", width: 1600, height: 1200, category: "learning", title: "Corporate training programme", description: "Participants of an in-house corporate training programme gathered at their workplace." },
  { src: "/images/LeadershipSession2.jpg", width: 1600, height: 1200, category: "leadership", title: "Leadership workshop", description: "Participants of a leadership workshop gathered around the boardroom table with Archana." },
  { src: "/images/posters/magic-book-club-readers-community.jpg", width: 1024, height: 1280, category: "posters", title: "The Magic Book Club: Readers' Community", description: "Read, Connect, Belong. More than a book club." },
  { src: "/images/Archana-Reading.jpg", width: 1200, height: 1600, category: "book-club", title: "Always reading", description: "Archana with her current read on the move. Reading is the habit at the heart of The Magic Book Club." },
  { src: "/images/ThemedEvents1.jpg", width: 1600, height: 1200, category: "events", title: "SAEC Reunion 2025", description: "A reunion stage with a green floral wall and projector, set for SAEC Reunion 2025." },
  { src: "/images/NewGalleryImg12.jpg", width: 1920, height: 1080, category: "learning", title: "Hands up for learning", description: "Energetic students raise their hands during an interactive campus session." },
  { src: "/images/Founder2.jpg", width: 1278, height: 1920, category: "founder", title: "A quiet moment", description: "Archana taking a pause among the trees." },
  { src: "/images/LeadershipSession1.jpg", width: 899, height: 1599, category: "leadership", title: "Leadership team, Chennai", description: "Archana with a leadership team after a session in Chennai." },
  { src: "/images/BookClub-Outdoor.jpg", width: 1600, height: 727, category: "book-club", title: "Book club, outdoors", description: "An outdoor Magic Book Club meetup by the water, members holding up sheets from the day's activity." },
  { src: "/images/Popexpo1.jpg", width: 1280, height: 720, category: "events", title: "Madurai Influencers Meet", description: "Guests and creators together at the Madurai Influencers Meet." },
  { src: "/images/NewGalleryImg7.jpg", width: 1440, height: 1920, category: "learning", title: "Blindfold trust exercise", description: "A blindfold activity that builds trust and clear communication between teammates." },
  { src: "/images/posters/little-hand-happy-hearts.jpg", width: 1054, height: 1492, category: "posters", title: "Little Hand Happy Hearts", description: "A creative day for parents and children, 21 November, at Nungambakkam, Chennai." },
  { src: "/images/LeadershipSession3.jpg", width: 1600, height: 898, category: "leadership", title: "Boardroom session", description: "A leadership session under way in a corporate boardroom." },
  { src: "/images/BookClub-Meet1.jpg", width: 899, height: 1600, category: "book-club", title: "Hosting the circle", description: "Archana at a Magic Book Club meet, with members settling into the session behind her." },
  { src: "/images/EmployeeEngagement3.jpg", width: 1920, height: 1440, category: "events", title: "Game time", description: "A team enjoying a card game during an employee engagement session." },
  { src: "/images/College-Group.jpg", width: 1600, height: 1200, category: "learning", title: "Campus session group photo", description: "Students gather for a group photo after a campus-to-corporate training session." },
  { src: "/images/Podcast-Saree.jpg", width: 900, height: 1600, category: "founder", title: "On set", description: "Archana on set for a recorded conversation, cameras rolling." },
  { src: "/images/TrainingEvent4.jpg", width: 1080, height: 798, category: "leadership", title: "Advisory in progress", description: "Archana at work with notes and laptop during an advisory engagement." },
  { src: "/images/BookClub-Family.jpg", width: 728, height: 1600, category: "book-club", title: "A busy book circle", description: "Readers gathered around the table during a Magic Book Club session, deep in pages and conversation." },
  { src: "/images/ThemedEvents5.jpg", width: 1200, height: 1600, category: "events", title: "Reunion photo wall", description: "A 'Reunited' photo wall with fairy lights and memories pinned up for guests." },
  { src: "/images/NewGalleryImg8.jpg", width: 1080, height: 1920, category: "learning", title: "Cup-stacking challenge", description: "Blindfolded participants build a cup tower, testing teamwork and instruction-giving." },
  { src: "/images/posters/magic-book-club-membership.jpg", width: 1024, height: 1536, category: "posters", title: "The Magic Book Club membership", description: "What's in store for members, plus the ₹2,000 annual membership. Open to readers aged 7+." },
  { src: "/images/LeadershipSession4.jpg", width: 1200, height: 1600, category: "leadership", title: "Workshop in progress", description: "Managers seated around the boardroom table during a facilitated session." },
  { src: "/images/BookClub-Reader.jpg", width: 899, height: 1600, category: "book-club", title: "Reader's pick", description: "A member shows off her latest read, Rich in Peace, at a club meet." },
  { src: "/images/CorporateRetreat1.jpg", width: 1280, height: 960, category: "events", title: "Team offsite, Bengaluru", description: "A relaxed moment from a team offsite, the group gathered together on sofas." },
  { src: "/images/Corporate-Team.jpg", width: 1600, height: 1200, category: "learning", title: "Corporate cohort", description: "A corporate team photographed together after a training session at their office." },
  { src: "/images/Founder1.jpg", width: 900, height: 1600, category: "founder", title: "Mumbai waterfront", description: "Archana at the Mumbai waterfront, one of the many cities her work has taken her to." },
  { src: "/images/Recognition-Speaker.jpg", width: 1066, height: 1600, category: "posters", title: "Future Next 2026 speaker", description: "Speaker announcement for Archana at Future Next 2026 by Creya AI, Chennai." },
  { src: "/images/Popexpo2.jpg", width: 635, height: 461, category: "events", title: "Pop-up at dusk", description: "A lively rooftop pop-up as the evening lights come on." },
  { src: "/images/NewGalleryImg2.jpg", width: 1440, height: 1920, category: "learning", title: "Balloon challenge", description: "Students take on a balloon activity, one of the experiential games in a campus workshop." },
  { src: "/images/TrainingEvent2.jpg", width: 1067, height: 831, category: "leadership", title: "One-on-one session", description: "Archana in a one-on-one conversation across the table." },
  { src: "/images/BookClub-Meet2.jpg", width: 728, height: 1600, category: "book-club", title: "Readers at work", description: "Members of all ages sharing tables, books and ideas at a club meet." },
  { src: "/images/EmployeeEngagement1.jpg", width: 1920, height: 1080, category: "events", title: "Engagement day", description: "Colleagues in conversation around a long table at an employee engagement event." },
  { src: "/images/HybridVirtuals2.jpg", width: 1600, height: 1200, category: "learning", title: "Live online session", description: "A virtual training session in progress, bringing participants together from different locations." },
  { src: "/images/FounderCam.jpg", width: 720, height: 1280, category: "founder", title: "Behind the lens", description: "Archana behind the camera on a misty hillside." },
  { src: "/images/EventMoment2.jpg", width: 893, height: 1600, category: "book-club", title: "Book lovers' meet", description: "Archana with a fellow book lover at a bookstore, new read in hand." },
  { src: "/images/Partys4.jpg", width: 878, height: 1560, category: "events", title: "Taking the mic", description: "Archana addressing guests at a community celebration." },
  { src: "/images/NewGalleryImg4.jpg", width: 1440, height: 1920, category: "learning", title: "Circle activity", description: "Students join hands in a team-building circle activity." },
  { src: "/images/TrainingEvent3.jpg", width: 1080, height: 1125, category: "leadership", title: "Preparing the session", description: "Archana reviewing her material ahead of a session." },
  { src: "/images/BookClub-Host.jpg", width: 900, height: 1600, category: "book-club", title: "Hands-on reading activity", description: "A member working through a reading activity sheet at a Magic Book Club meet." },
  { src: "/images/EmployeeEngagement2.jpg", width: 1440, height: 1920, category: "events", title: "Out on the grounds", description: "Smiles all round as the team tours the venue grounds during an engagement day." },
  { src: "/images/Training-Session.jpg", width: 1200, height: 1600, category: "learning", title: "Student presentation", description: "A student presents to the class during a communication skills session." },
  { src: "/images/Archana-Candid.jpg", width: 900, height: 1600, category: "founder", title: "Off the clock", description: "Archana unwinding at a café between programmes." },
  { src: "/images/LeadershipSession5.jpg", width: 960, height: 1280, category: "leadership", title: "Induction session", description: "Archana ahead of a new-joiner induction session she facilitated." },
  { src: "/images/Library-Books.jpg", width: 728, height: 1600, category: "book-club", title: "Among the shelves", description: "Browsing the shelves for the next great read." },
  { src: "/images/CorporateRetreat2.jpg", width: 1600, height: 1200, category: "learning", title: "Training day group photo", description: "Participants gathered in the training room at the close of a corporate programme." },
  { src: "/images/ThemedEvents2.jpg", width: 1600, height: 900, category: "events", title: "Floral stage", description: "A grand floral stage set designed for a celebration." },
  { src: "/images/NewGalleryImg5.jpg", width: 1920, height: 1440, category: "learning", title: "Balloon game", description: "Participants with their balloons after a team activity." },
  { src: "/images/Partys5.jpg", width: 1920, height: 1080, category: "events", title: "A warm welcome", description: "Archana welcoming guests at an Asquared event." },
  { src: "/images/TrainingEvent1.jpg", width: 1600, height: 718, category: "learning", title: "Round-table discussion", description: "Participants around the table during an interactive training session." },
  { src: "/images/CorporateRetreat3.jpg", width: 1080, height: 1920, category: "events", title: "Retreat day out", description: "Guests set off in a buggy across the green grounds of an offsite resort." },
  { src: "/images/NewGalleryImg1.jpg", width: 1920, height: 1440, category: "learning", title: "Batch photo", description: "Students line up for a group photo at the close of a campus programme." },
  { src: "/images/Popexpo3.jpg", width: 1080, height: 334, category: "events", title: "Evening pop-up market", description: "Visitors browse stalls at a night-time pop-up." },
  { src: "/images/TrainingEvent5.jpg", width: 1600, height: 718, category: "learning", title: "Young learners", description: "Archana with a class of young children seated on the floor." },
  { src: "/images/Partys1.jpg", width: 803, height: 588, category: "events", title: "Football-themed party", description: "A football-themed celebration set-up with balloon columns and player cut-outs." },
  { src: "/images/NewGalleryImg10.jpg", width: 1920, height: 1080, category: "learning", title: "Classroom selfie", description: "Archana with a classroom of students during a campus session." },
  { src: "/images/CorporateRetreat5.jpg", width: 1200, height: 1600, category: "events", title: "Offsite hospitality", description: "A spread of refreshments laid out for guests at a corporate offsite." },
  { src: "/images/NewGalleryImg3.jpg", width: 1920, height: 1440, category: "learning", title: "Workshop group photo", description: "Participants pose together after an activity-based workshop." },
  { src: "/images/ThemedEvents3.jpg", width: 720, height: 1280, category: "events", title: "Flower wall backdrop", description: "A lush flower wall photo backdrop, lit for an event." },
  { src: "/images/Workshops2.jpg", width: 1600, height: 718, category: "learning", title: "Storytime in class", description: "Archana with a classroom of schoolchildren." },
  { src: "/images/Partys2.jpg", width: 1059, height: 608, category: "events", title: "Party décor in progress", description: "Setting up a football-themed balloon arch and backdrop for a celebration." },
  { src: "/images/NewGalleryImg11.jpg", width: 1920, height: 1080, category: "learning", title: "The whole batch", description: "Archana with a full hall of students at the end of a training day." },
  { src: "/images/Candid-Party.jpg", width: 1200, height: 1600, category: "events", title: "Single & Mingle Party", description: "Archana with the poster for an Asquared Events Single & Mingle Party." },
  { src: "/images/NewGalleryImg6.jpg", width: 1080, height: 1920, category: "learning", title: "Activity under way", description: "Students tackle a floor-based challenge during an experiential learning session." },
  { src: "/images/Popexpo4.jpg", width: 1200, height: 1600, category: "events", title: "Welcome easel", description: "Asquared welcome signage at a workshop and pop-up venue, framed by floral rangoli." },
  { src: "/images/NewGalleryImg9.jpg", width: 1920, height: 1080, category: "learning", title: "Engaged classroom", description: "Archana with students during a campus programme." },
  { src: "/images/Partys3.jpg", width: 1080, height: 1920, category: "events", title: "Hosting with heart", description: "Archana hosting a celebration, microphone in hand." },
  { src: "/images/Corporate-Visit.jpg", width: 727, height: 1600, category: "learning", title: "On-site with the team", description: "A team photo at a client office following an on-site session." },
  { src: "/images/Candid-Networking.jpg", width: 727, height: 1600, category: "events", title: "Networking evening", description: "Archana with a fellow guest at a networking event." },
  { src: "/images/NewGalleryImg13.jpg", width: 1920, height: 1080, category: "learning", title: "Campus crowd", description: "Students gather around Archana after a campus training programme." },
  { src: "/images/ThemedEvents4.jpg", width: 1080, height: 1920, category: "events", title: "Speaking to the room", description: "Archana addressing guests at a celebration." },
  { src: "/images/Workshops1.jpg", width: 1920, height: 1440, category: "learning", title: "Workshop cohort", description: "A cheerful group photo from a team workshop." },
  { src: "/images/Candid-Event.jpg", width: 899, height: 1600, category: "events", title: "Event-day smiles", description: "Archana with a guest at an Asquared gathering." },
  { src: "/images/Partys6.jpg", width: 1200, height: 1600, category: "events", title: "Hand art", description: "Young guests compare their hand art at a celebration." },
  { src: "/images/EventMoment3.jpg", width: 727, height: 1600, category: "events", title: "Making connections", description: "Archana with a fellow attendee at a community event." },
  { src: "/images/EventMoment4.jpg", width: 727, height: 1600, category: "events", title: "Friends of Asquared", description: "Archana with a guest at an Asquared community gathering." },
];

export function galleryBy(category: GalleryCategory) {
  return GALLERY.filter((g) => g.category === category);
}

export function categoryLabel(key: GalleryCategory) {
  return GALLERY_CATEGORIES.find((c) => c.key === key)?.label ?? key;
}
