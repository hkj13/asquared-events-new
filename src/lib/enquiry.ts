/* Enquiry form schema, validation and routing (spec Page 6: Enquire). */

import { CONTACT } from "./site";

export const SERVICE_CATEGORIES = [
  { value: "learning", label: "Learning" },
  { value: "consulting", label: "Consulting" },
  { value: "events", label: "Events" },
  { value: "partnerships", label: "Strategic Partnerships" },
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]["value"];

/* "Nature of Requirement": dynamic sub-category per service category. */
export const REQUIREMENTS: Record<ServiceCategory, string[]> = {
  learning: [
    "Leadership & Behavioural Development",
    "Corporate Training Programme",
    "Train-the-Trainer (TTT) Certification",
    "AI-Enabled Learning Design",
    "Interactive Workshop",
    "Other learning requirement",
  ],
  consulting: [
    "Organizational Development (OD) Strategy",
    "Change Management",
    "EVP & Culture Transformation",
    "PoSH Compliance & IC Training",
    "People & Culture Policy / Documentation Audit",
    "Organizational Effectiveness Review",
    "Learning Architecture & Competency Matrix",
    "Training Needs Analysis & ROI Evaluation",
    "Other advisory requirement",
  ],
  events: [
    "Corporate Event / Offsite",
    "Workshop & Team Building",
    "Pop-Up / Community Gathering",
    "Brand Activation",
    "Author Event / Fireside Chat",
    "RSVP for an Upcoming Asquared Event",
    "Other event requirement",
  ],
  partnerships: [
    "Corporate Book Circle Sponsorship",
    "The Magic Book Club Membership",
    "Speaking Engagement / Keynote",
    "Co-hosted Programme",
    "Media & Content Collaboration",
    "Other partnership",
  ],
};

export const TIMELINES = ["Immediate", "Within 1 Month", "1–3 Months", "Planning Phase"];

export const BUDGETS = [
  "Under ₹50,000",
  "₹50,000 – ₹2 Lakh",
  "₹2 Lakh – ₹5 Lakh",
  "₹5 Lakh – ₹10 Lakh",
  "Above ₹10 Lakh",
  "Yet to be defined",
];

/* Routing logic. Each division has its own desk and inbox; the email subject
 * is tagged with the desk (and PRIORITY for founder review) so enquiries can
 * be filtered on arrival. Point `email` at a dedicated inbox per division
 * when available. */
export const ROUTING: Record<ServiceCategory, { desk: string; priority: boolean; email: string }> = {
  learning: { desk: "Training Desk", priority: false, email: CONTACT.email },
  consulting: { desk: "Founder / Senior Advisory Review", priority: true, email: CONTACT.email },
  events: { desk: "Event Planning & Logistics", priority: false, email: CONTACT.email },
  partnerships: { desk: "Founder's Office · Partnerships", priority: true, email: CONTACT.email },
};

export type EnquiryInput = {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  city: string;
  category: string;
  requirement: string;
  timeline: string;
  budget: string;
  message: string;
  consent: boolean;
};

export const EMPTY_ENQUIRY: EnquiryInput = {
  fullName: "",
  email: "",
  phone: "",
  organization: "",
  city: "",
  category: "",
  requirement: "",
  timeline: "",
  budget: "",
  message: "",
  consent: false,
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isCategory(v: string): v is ServiceCategory {
  return SERVICE_CATEGORIES.some((c) => c.value === v);
}

export function validateEnquiry(d: EnquiryInput): Partial<Record<keyof EnquiryInput, string>> {
  const e: Partial<Record<keyof EnquiryInput, string>> = {};
  if (!d.fullName.trim()) e.fullName = "Please share your full name.";
  else if (d.fullName.length > 120) e.fullName = "That name looks too long.";
  if (!d.email.trim()) e.email = "An email address is required.";
  else if (!EMAIL_RE.test(d.email.trim())) e.email = "Please enter a valid email address.";
  if (d.phone && !/^[+\d][\d\s()-]{6,19}$/.test(d.phone.trim()))
    e.phone = "Please enter a valid phone number.";
  if (!isCategory(d.category)) e.category = "Please choose a service category.";
  else if (!REQUIREMENTS[d.category].includes(d.requirement))
    e.requirement = "Please choose the nature of your requirement.";
  if (d.timeline && !TIMELINES.includes(d.timeline)) e.timeline = "Please choose a timeline.";
  if (d.budget && !BUDGETS.includes(d.budget)) e.budget = "Please choose a budget range.";
  if (!d.message.trim()) e.message = "Tell us a little about the scope.";
  else if (d.message.trim().length < 15) e.message = "A few more details will help us route this well.";
  else if (d.message.length > 4000) e.message = "Please keep this under 4,000 characters.";
  if (!d.consent) e.consent = "Please confirm consent so we can respond.";
  for (const k of ["organization", "city"] as const)
    if (d[k].length > 160) e[k] = "Please shorten this field.";
  return e;
}

export function categoryLabel(v: string) {
  return SERVICE_CATEGORIES.find((c) => c.value === v)?.label ?? v;
}
