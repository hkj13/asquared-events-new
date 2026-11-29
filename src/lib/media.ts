/* Image placeholder system (spec §2 "Imagery Standard").
 *
 * Every photographic slot on the site is listed here. A slot holds either the
 * path of an authentic photograph in /public/images, or `null`, in which case
 * an elegant champagne placeholder (with the slot's label) is rendered until
 * live photography is supplied. Swapping a photo is a one-line change.
 *
 * Only real Asquared photography is allowed here: no stock, no generic
 * corporate graphics, no AI-generated visuals. */

export type MediaSlot = { src: string | null; label: string; position?: string };

const m = (src: string | null, label: string, position?: string): MediaSlot => ({
  src,
  label,
  position,
});

export const MEDIA = {
  // Home
  hero: m("/images/FounderPortrait.jpg", "Executive portrait · Archana Chandrasekar", "center 20%"),
  pillarLearning: m("/images/Keynote.jpg", "Leadership workshop in session", "center 30%"),
  pillarConsulting: m("/images/TrainingEvent4.jpg", "Policy & documentation review", "center 30%"),
  pillarEvents: m("/images/CorporateRetreat6.jpg", "Executive retreat"),
  founderPreview: m("/images/Podcast-Studio.jpg", "Archana in conversation", "center 40%"),

  // Learning
  learningHero: m("/images/LeadershipSession2.jpg", "Facilitation · leadership cohort"),
  learningDelivery: m("/images/Corporate-Training.jpg", "Corporate training programme"),
  learningWorkshop: m("/images/Workshops1.jpg", "Cross-functional workshop"),
  learningCampus: m("/images/College-Training.jpg", "Live training session"),

  // Consulting
  consultingHero: m("/images/PoshTraining.jpg", "PoSH & HR advisory session", "center 35%"),
  consultingAdvisory: m("/images/LeadershipSession3.jpg", "Leadership advisory session"),

  // Events
  eventsHero: m("/images/EmployeeEngagement1.jpg", "Corporate offsite"),
  eventCorporate: m("/images/CorporateRetreat1.jpg", "Leadership retreat"),
  eventWorkshops: m("/images/EmployeeEngagement3.jpg", "Team-building session"),
  eventPopups: m("/images/Popexpo2.jpg", "Community pop-up at dusk"),
  eventBrand: m("/images/ThemedEvents1.jpg", "Brand activation set"),
  eventAuthor: m("/images/EventMoment2.jpg", "Author interaction", "center 30%"),

  // Founder's Desk
  founderProfile: m("/images/FounderPortrait.jpg", "Executive portrait · Archana Chandrasekar", "center 15%"),
  founderStage: m("/images/Keynote.jpg", "Keynote speaking engagement", "center 30%"),
  founderCandid: m("/images/Founder2.jpg", "Archana, off the clock", "center 30%"),
  bookClubLead: m("/images/BookClub-Community.jpg", "The Magic Book Club"),
  bookClubReading: m("/images/BookClub-Reading.jpg", "A book circle in session"),
  bookClubHost: m("/images/Archana-Reading.jpg", "Archana reading", "center 25%"),
} satisfies Record<string, MediaSlot>;

/* Authentic photography for the Events gallery grid. */
export const EVENT_GALLERY: MediaSlot[] = [
  m("/images/CorporateRetreat2.jpg", "Leadership offsite"),
  m("/images/Popexpo3.jpg", "Evening pop-up"),
  m("/images/ThemedEvents2.jpg", "Event stage design"),
  m("/images/CorporateRetreat5.jpg", "Retreat hospitality"),
  m("/images/Christmas-Family.jpg", "Festive community gathering"),
  m("/images/EmployeeEngagement2.jpg", "Engagement day outdoors"),
  m("/images/Partys1.jpg", "Themed celebration set-up"),
  m("/images/ThemedEvents5.jpg", "Reunion photo wall"),
  m("/images/Workshops1.jpg", "Workshop cohort"),
  m("/images/Popexpo4.jpg", "Activation welcome"),
  m("/images/BookClub-Outdoor.jpg", "Community outing"),
  m("/images/Candid-Networking.jpg", "Networking evening"),
];
