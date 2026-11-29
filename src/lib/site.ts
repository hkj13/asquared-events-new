export const SITE_URL = "https://asquared.co.in";

export const BRAND = {
  name: "Asquared & Co.",
  tagline: "People. Possibilities. Progress.",
  positioning:
    "A boutique executive platform driven by founder Archana Chandrasekar, integrating high-impact leadership development, strategic HR consulting, and experiential corporate gatherings.",
  founder: "Archana Chandrasekar",
};

export const CONTACT = {
  phone: "+91 82208 40689",
  phoneRaw: "+918220840689",
  email: "enquiry.asquared@gmail.com",
  whatsapp: "918220840689",
  location: "Chennai, India · Delivering across India, Southeast Asia & beyond",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  youtube: "https://youtube.com/",
};

export const NAV = [
  { label: "Learning", href: "/learning" },
  { label: "Consulting", href: "/consulting" },
  { label: "Events", href: "/events" },
  { label: "Magic Book Club", href: "/magic-book-club" },
  { label: "Founder's Desk", href: "/founders-desk" },
  { label: "Gallery", href: "/gallery" },
];

export const ENQUIRE_HREF = "/enquire";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${CONTACT.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
