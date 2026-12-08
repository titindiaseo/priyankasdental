import { site, absoluteUrl } from "./site";
import type { Faq } from "@/data/faqs";
import type { Service } from "@/data/services";

const clinicId = absoluteUrl("/#clinic");
const doctorId = absoluteUrl("/about#dr-priyanka");
const websiteId = absoluteUrl("/#website");

export function clinicSchema() {
  return {
    "@type": ["Dentist", "MedicalClinic"],
    "@id": clinicId,
    name: site.name,
    alternateName: site.shortName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: absoluteUrl("/logo.svg"),
    image: absoluteUrl("/images/dr-priyanka-dentaleze-dental-clinic.jpg"),
    telephone: site.phone,
    email: site.email,
    priceRange: site.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    ...(site.geo.lat ? { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } } : {}),
    hasMap: site.mapLink,
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schema,
      opens: h.open,
      closes: h.close,
    })),
    founder: { "@id": doctorId },
    employee: { "@id": doctorId },
    medicalSpecialty: "Dentistry",
    availableService: [
      ...["Dental check-up", "Tooth-coloured fillings", "Tooth extraction", "Gum treatment", "Dentures", "Crowns and bridges"].map((n) => ({
        "@type": "MedicalProcedure",
        name: n,
      })),
    ],
    sameAs: Object.values(site.social).filter(Boolean),
  };
}

export function doctorSchema() {
  return {
    "@type": "Person",
    "@id": doctorId,
    name: site.doctor.name,
    jobTitle: site.doctor.title,
    gender: "Female",
    honorificPrefix: "Dr.",
    hasCredential: site.doctor.qualifications
      ? { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: site.doctor.qualifications }
      : undefined,
    image: absoluteUrl("/images/dr-priyanka-dental-surgeon.jpg"),
    worksFor: { "@id": clinicId },
    knowsAbout: ["Preventive dentistry", "Root canal treatment", "Dental implants", "Cosmetic dentistry", "Paediatric dentistry"],
    url: absoluteUrl("/about"),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    publisher: { "@id": clinicId },
    inLanguage: "en-IN",
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function webPageSchema(opts: { path: string; name: string; description: string; type?: string }) {
  return {
    "@type": opts.type || "MedicalWebPage",
    "@id": absoluteUrl(opts.path) + "#webpage",
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": clinicId },
    reviewedBy: { "@id": doctorId },
    lastReviewed: "2026-12-08",
    inLanguage: "en-IN",
  };
}

export function procedureSchema(s: Service) {
  return {
    "@type": "MedicalProcedure",
    "@id": absoluteUrl(`/services/${s.slug}`) + "#procedure",
    name: s.name,
    description: s.answer,
    howPerformed: s.steps.map((st) => `${st.title}: ${st.text}`).join(" "),
    followup: s.aftercare.join(" "),
    url: absoluteUrl(`/services/${s.slug}`),
    provider: { "@id": clinicId },
  };
}

/** Wrap several nodes in one @graph document */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
