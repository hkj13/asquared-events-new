import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Terms & Credits",
  description: "Terms of use, event and membership registrations, image usage and intellectual property for Asquared & Co.",
};

const sections = [
  {
    id: "use",
    heading: "Use of this website",
    body: [
      "This website is operated by Asquared & Co. Content is provided for general information about our learning, consulting and event services and does not constitute professional, legal or compliance advice for any specific situation.",
    ],
  },
  {
    id: "registrations",
    heading: "Event & membership registrations",
    body: [
      "RSVPs and membership requests made through this website are confirmed personally by our team, who will share joining details and, where applicable, payment instructions. A place is held once our team has confirmed it.",
      "Session schedules, facilitators and venues may occasionally change; registered participants will be informed directly.",
    ],
  },
  {
    id: "images",
    heading: "Photography & image usage",
    body: [
      "Photographs on this website are drawn from Asquared & Co.'s own programmes, training sessions, community meets and events, and are shared with the consent of those involved. If you appear in a photograph and would prefer it not be used, write to us and we will remove it promptly.",
    ],
  },
  {
    id: "ip",
    heading: "Name, monogram & content",
    body: [
      "“Asquared & Co.”, the AA monogram, and all original text, programme designs and imagery on this site are the intellectual property of Asquared & Co. and may not be reproduced without written permission. The Magic Book Club is a community initiative founded by Archana Chandrasekar.",
      "Names of organizations, events and platforms referenced on this site remain the property of their respective owners and are used for identification only.",
    ],
  },
];

export default function LegalPage() {
  return (
    <LegalDoc
      eyebrow="Terms & credits"
      title="Terms, in plain language."
      intro="How registrations work, what belongs to whom, and how to reach us if something needs changing."
      sections={sections}
    />
  );
}
