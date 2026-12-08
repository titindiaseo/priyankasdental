/**
 * ─────────────────────────────────────────────────────────────
 *  CLINIC DETAILS — EDIT THIS FILE FIRST
 *  Every value marked  // TODO  is a placeholder. Replace it with the
 *  clinic's real details. These values feed the header, footer, contact
 *  page, Schema.org JSON-LD, sitemap and llms.txt — keep them identical
 *  to the Google Business Profile (exact same NAP = name/address/phone).
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Dentaleze Dental Clinic",
  shortName: "Dentaleze",
  tagline: "Healthy Smile... Happy You...",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.dentaleze.com", // TODO: real domain
  description:
    "Dentaleze Dental Clinic is a woman-led dental clinic headed by Dr. Priyanka, Dental Surgeon, offering gentle preventive, cosmetic and restorative dentistry for adults and children.",

  doctor: {
    name: "Dr. Priyanka",
    title: "Dental Surgeon & Head of Clinic",
    qualifications: "BDS", // TODO: e.g. "BDS, MDS (Prosthodontics)"
    experienceYears: "", // TODO: e.g. "10" — leave empty to hide
    registration: "", // TODO: Dental Council registration number (optional)
  },

  phone: "+91-00000-00000", // TODO
  phoneHref: "tel:+910000000000", // TODO
  whatsapp: "910000000000", // TODO: number with country code, digits only
  email: "hello@dentaleze.com", // TODO

  address: {
    street: "Clinic street address", // TODO
    locality: "Your City", // TODO
    region: "Your State", // TODO
    postalCode: "000000", // TODO
    country: "IN",
  },
  geo: { lat: 0, lng: 0 }, // TODO: from Google Maps
  mapEmbedUrl: "", // TODO: Google Maps "Embed a map" src URL
  mapLink: "https://maps.google.com", // TODO: link to the clinic on Google Maps

  hours: [
    { days: "Monday – Saturday", open: "10:00", close: "20:00", schema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] }, // TODO
    { days: "Sunday", open: "10:00", close: "14:00", schema: ["Sunday"] }, // TODO
  ],

  social: {
    instagram: "", // TODO
    facebook: "", // TODO
    google: "", // TODO: Google Business Profile URL
  },
  priceRange: "₹₹",
};

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`;

export const whatsappLink = (text = "Hello Dentaleze, I'd like to book a dental appointment.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const absoluteUrl = (path = "/") => `${site.url.replace(/\/$/, "")}${path}`;
