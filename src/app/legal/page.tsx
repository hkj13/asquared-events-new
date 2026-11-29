import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Terms & Credits",
  description: "Terms of use, workshop registration terms, image usage and intellectual property for Asquared & Co.",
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
    heading: "Workshop registrations & payments",
    body: [
      "Seats are confirmed once registration is complete and, for paid programmes, once payment has been successfully processed. Online payments are processed securely by Razorpay; Asquared & Co. does not store your card or bank details.",
      "Seat reservations made before online payment is available are held subject to payment confirmation by our team.",
      "If you are unable to attend, write to us at least 72 hours before the session to transfer your seat to a colleague or to a future date. Where Asquared & Co. reschedules or cancels a programme, registered participants may transfer to the new date or receive a full refund to the original payment method.",
      "Session schedules, facilitators and venues may change for reasons beyond our control; registered participants will be informed by email.",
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
