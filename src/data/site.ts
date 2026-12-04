/**
 * Central site configuration for MS Astrology (Mahender Singh).
 * Contact details are from msastrologer.com.
 */
export const site = {
  name: "MS Astrology",
  tagline: "First Time, Original Intelligence Applied in Vedic Science",
  description:
    "Honest, practical astrology by Mahender Singh — 30 years of experience in Vedic Astrology, BNN, Lal Kitab, KP Astrology, Numerology and Graphology. Consultations by phone and email.",
  url: "https://astraveda-six.vercel.app",
  currency: "INR",
  locale: "en-IN",
  contact: {
    phone: "+91-9205573935",
    phoneHref: "tel:+919205573935",
    whatsapp: "+91-9205573935",
    whatsappNumber: "919205573935",
    whatsappHref: "https://wa.me/919205573935",
    email: "contactmsastrologer@gmail.com",
    hours: "By appointment — book on WhatsApp or by email",
    reach: "Consultations by phone & email, for clients in India and abroad",
  },
};

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  quick: [
    { label: "About Mahender Singh", href: "/about" },
    { label: "Services & Fees", href: "/services" },
    { label: "Book a Consultation", href: "/book-consultation" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
