import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Asquared & Co. collects, uses and protects the information you share with us.",
};

const sections = [
  {
    id: "collect",
    heading: "What we collect",
    body: [
      "When you submit an enquiry or register for a programme, we collect the details you provide: your name, email address, and optionally your phone number, organization, city, timeline, budget range and message. For paid registrations, payments are processed by Razorpay, which receives the information needed to complete the transaction. We never see or store your card or bank credentials.",
    ],
  },
  {
    id: "use",
    heading: "How we use it",
    body: [
      "We use your information only to respond to your enquiry, route it to the relevant Learning, Consulting or Events team, manage your registration, send confirmations and receipts, and share joining details. We do not sell your information or use it for unrelated marketing without your consent.",
    ],
  },
  {
    id: "share",
    heading: "Who we share it with",
    body: [
      "Your details are accessible to the Asquared & Co. team members who handle your request, and to service providers who help us operate the website (hosting, secure data storage, transactional email and payment processing), solely for that purpose.",
    ],
  },
  {
    id: "retain",
    heading: "Retention & your rights",
    body: [
      "We keep enquiry and registration records for as long as needed to serve you and meet our legal and accounting obligations. You may ask us at any time to access, correct or delete the personal information we hold about you, or withdraw consent to be contacted, in line with India's Digital Personal Data Protection Act, 2023.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies",
    body: [
      "This website does not use advertising or tracking cookies. A strictly necessary cookie is used only for signed-in administrators.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Privacy policy"
      title="Your information, handled with care."
      intro="A clear account of what we collect when you contact us or register, why, and how you stay in control."
      sections={sections}
    />
  );
}
