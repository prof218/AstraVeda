import { PricingCards } from "@/components/common/pricing-cards";
import { Section, SectionHeading } from "@/components/common/section";

export function PricingSection() {
  return (
    <Section id="pricing" labelledBy="pricing-title">
      <SectionHeading
        id="pricing-title"
        eyebrow="Fees"
        title={<>Clear fees. <em>No surprises.</em></>}
      />
      <div className="mt-20">
        <PricingCards />
      </div>
    </Section>
  );
}
