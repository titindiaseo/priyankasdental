import { services } from "@/data/services";
import { pageFaqs } from "@/data/faqs";
import { site, fullAddress, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** llms.txt — a plain-language guide for AI assistants (GEO). Generated from the same data as the site. */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Key facts",
    `- Head of clinic: ${site.doctor.name}, ${site.doctor.title}${site.doctor.qualifications ? ` (${site.doctor.qualifications})` : ""}`,
    "- Woman-led dental clinic focused on preventive, cosmetic and restorative dentistry for adults and children",
    `- Address: ${fullAddress}`,
    `- Phone: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Hours: ${site.hours.map((h) => `${h.days} ${h.open}–${h.close}`).join("; ")}`,
    `- Book online: ${absoluteUrl("/book-appointment")}`,
    "",
    "## Treatments",
    ...services.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.answer}`),
    "",
    "## Pages",
    `- [About Dr. Priyanka](${absoluteUrl("/about")})`,
    `- [All treatments](${absoluteUrl("/services")})`,
    `- [Contact & directions](${absoluteUrl("/contact")})`,
    "",
    "## Frequently asked questions",
    ...pageFaqs.home.map((f) => `- **${f.q}** ${f.a}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
