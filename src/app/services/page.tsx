import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceRows } from "@/components/sections";
import { pageMeta } from "@/lib/seo";
import { section } from "@/lib/ui";

export const metadata = pageMeta(
  "Automotive BDC services",
  "Sales BDC, service BDC and outbound campaigns for car dealerships. Remote agents follow up on leads, book appointments and bring customers back.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="BDC services for car dealerships"
        intro="Pick the part of your business where leads or customers slip through. We handle the calls and texts, and you see every conversation in your CRM."
      />
      <section className={`bg-cream ${section}`}>
        <div className="wrap">
          <ServiceRows />
        </div>
      </section>
      <CtaBand title="Not sure where to start?" text="Tell us about your leads and your store. We will suggest the service that makes the biggest difference first." />
    </>
  );
}
