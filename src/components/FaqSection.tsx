import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { SectionHeading, JsonLd } from "./ui";
import { faqSchema, graph } from "@/lib/schema";

function FaqItem({ faq }: { faq: Faq }) {
  return (
    <details className="faq-item group">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 text-left">
        <h3 className="font-medium leading-snug text-ink">{faq.q}</h3>
        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-aqua-50 text-aqua-600 transition-transform duration-300 group-open:rotate-45 group-open:bg-gold-400 group-open:text-white">
          <Plus className="h-4 w-4" aria-hidden />
        </span>
      </summary>
      <p className="px-5 pb-5 leading-relaxed text-ink-soft">{faq.a}</p>
    </details>
  );
}

/** Exactly 12 FAQs: 6 in the left column, 6 in the right. Answers are in the HTML for crawlers & AI engines. */
export function FaqSection({ faqs, title, intro }: { faqs: Faq[]; title: string; intro?: string }) {
  if (faqs.length !== 12) throw new Error(`FaqSection expects 12 FAQs, received ${faqs.length}`);
  const left = faqs.slice(0, 6);
  const right = faqs.slice(6, 12);
  return (
    <section aria-labelledby="faq-heading" className="section bg-gradient-to-b from-white to-mist-50" data-faq-count={faqs.length}>
      <JsonLd data={graph(faqSchema(faqs))} />
      <div className="container-x">
        <SectionHeading id="faq-heading" eyebrow="Questions & Answers" title={title} intro={intro} center />
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
          <div className="space-y-4">{left.map((f) => <FaqItem key={f.q} faq={f} />)}</div>
          <div className="space-y-4">{right.map((f) => <FaqItem key={f.q} faq={f} />)}</div>
        </div>
      </div>
    </section>
  );
}
