import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { pageFaqs } from "@/data/faqs";
import { PageHero, JsonLd } from "@/components/ui";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const path = "/privacy-policy";
const title = "Privacy Policy | Dentaleze Dental Clinic";
const description = "How Dentaleze Dental Clinic collects, uses and protects the personal information you share through our website forms.";
const crumbs = [{ name: "Home", path: "/" }, { name: "Privacy Policy", path }];

export const metadata = pageMeta({ title, description, path });

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path, name: title, description, type: "WebPage" }), breadcrumbSchema(crumbs))} />
      <PageHero crumbs={crumbs} h1="Privacy Policy" lead="Dentaleze Dental Clinic collects only the information needed to respond to your enquiry and arrange your care, and never sells your personal data." />
      <section className="section pt-6">
        <div className="container-x max-w-3xl space-y-6 text-lg leading-relaxed text-ink-soft">
          <p><strong className="text-ink">Last updated:</strong> 8 December 2026</p>
          <p>
            This policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;) handles information submitted through this website. The detailed answers
            below cover what we collect, why, how it is stored and how you can ask us to delete it. For any privacy question, contact us at{" "}
            <a href={`mailto:${site.email}`} className="text-aqua-700 underline">{site.email}</a>.
          </p>
        </div>
      </section>
      <FaqSection faqs={pageFaqs.privacy} title="Your privacy questions, answered" />
      <CtaSection />
    </>
  );
}
