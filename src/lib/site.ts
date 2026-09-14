export const CONTACT = {
  phone: "+91 82208 40689",
  phoneRaw: "918220840689",
  email: "enquiry.asquared@gmail.com",
  whatsapp: "918220840689",
  location: "Chennai · Madurai · Tamil Nadu & beyond",
  youtubeCount: "7K+",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  youtube: "https://youtube.com/",
};

export const NAV = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${CONTACT.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
