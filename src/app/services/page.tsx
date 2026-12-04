import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { Section, SectionHeading } from "@/components/common/section";
import { PricingCards } from "@/components/common/pricing-cards";
import { CtaBand } from "@/components/common/cta-band";
import { LifeAreasGrid } from "@/components/home/services-section";
import { HowItWorks } from "@/components/home/how-it-works";

export const metadata: Metadata = {
  title: "Services & Fees",
  description: "Phone and email astrology consultations with Mahender Singh — wealth, health, marriage, children, career, going abroad, signature correction and gemstones.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Real problems. <em>Clear answers.</em></>}
        description="Consult by phone or email — from anywhere in India or abroad."
        crumbs={[{ label: "Services" }]}
      />
      <Section id="areas" className="scroll-mt-20 pt-2 sm:pt-4">
        <LifeAreasGrid />
      </Section>
      <Section className="bg-abyss">
        <SectionHeading eyebrow="Fees" title={<>Pick your consultation.</>} />
        <div className="mt-20"><PricingCards /></div>
      </Section>
      <HowItWorks />
      <CtaBand />
    </>
  );
}
