import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FaqPreview, FinalCta, HowItWorks, Problem, ServicesOverview, Trust, Why } from "@/components/sections";

export const metadata: Metadata = {
  title: { absolute: "Outsourced BDC for car dealerships | Proxy BDC" },
  description:
    "Proxy BDC is a virtual BDC for dealerships. Remote agents follow up on every lead, set appointments and re-engage past customers, with no hiring or training.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <ServicesOverview />
      <HowItWorks />
      <Why />
      <Trust />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
