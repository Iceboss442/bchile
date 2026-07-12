export const siteConfig = {
  name: "B'chile Fashion World",
  shortName: "B'chile",
  tagline: "Precision. Creativity. Style.",
  subTagline: "Where Enugu Meets Timeless Fashion",
  description:
    "B'chile Fashion World is Enugu's premier custom tailoring and fashion design studio, based in Emene. We craft bespoke garments, expert alterations, and personalised style consultations for clients who want elegant, perfectly-fitted clothing.",
  url: "https://bchilefashionworld.com",
  phoneDisplay: "0803 629 6578",
  phoneRaw: "08036296578",
  phoneIntl: "+2348036296578",
  whatsappNumber: "2348036296578",
  email: "hello@bchilefashionworld.com",
  address: {
    line1: "#25 Chief Oliver Agbo Lane",
    line2: "Emene, Enugu East",
    city: "Enugu",
    state: "Enugu State",
    country: "Nigeria",
    full: "#25 Chief Oliver Agbo Lane, Emene, Enugu East, Enugu State, Nigeria",
  },
  mapEmbedSrc:
    "https://www.google.com/maps?q=Chief+Oliver+Agbo+Lane+Emene+Enugu+East+Enugu+State+Nigeria&output=embed",
  mapLinkSrc:
    "https://www.google.com/maps/search/?api=1&query=Chief+Oliver+Agbo+Lane+Emene+Enugu+East+Enugu+State+Nigeria",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 6:00 PM" },
    { days: "Sunday", time: "By Appointment" },
  ],
  social: {
    instagram: "https://instagram.com/bchilefashionworld",
    facebook: "https://facebook.com/bchilefashionworld",
    tiktok: "https://tiktok.com/@bchilefashionworld",
  },
  founded: 2014,
  stats: [
    { value: "10+", label: "Years of Craftsmanship" },
    { value: "1,200+", label: "Happy Clients" },
    { value: "3,000+", label: "Garments Delivered" },
    { value: "100%", label: "Perfect Fit Guarantee" },
  ],
} as const;

export function waLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage =
  "Hello B'chile Fashion World! I'd like to book a style consultation.";

export function telLink() {
  return `tel:${siteConfig.phoneIntl}`;
}

export function mailLink(subject?: string) {
  return `mailto:${siteConfig.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}
