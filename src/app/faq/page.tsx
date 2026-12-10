import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { section } from "@/lib/ui";

export const metadata = pageMeta(
  "BDC outsourcing FAQ",
  "Answers to common questions about outsourced BDC services for car dealerships: what a BDC is, how it works, reporting and pricing.",
  "/faq",
);

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHero title="Frequently asked questions" intro="The things dealers ask us before they book a call." />
      <section className={`bg-cream ${section}`}>
        <div className="wrap max-w-3xl">
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Ask us on a call or by email. We are happy to go through it." />
      <JsonLd data={schema} />
    </>
  );
}
