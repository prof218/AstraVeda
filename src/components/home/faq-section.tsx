import { astrologyFaqs } from "@/data/astrologer";
import { Accordion } from "@/components/ui/accordion";
import { Section, SectionHeading } from "@/components/common/section";

export function FaqSection() {
  return (
    <Section id="faq" labelledBy="faq-title" className="scroll-mt-20">
      <SectionHeading id="faq-title" eyebrow="FAQ" title={<>Straight answers.</>} />
      <Accordion items={astrologyFaqs} name="astrology-faq" className="mx-auto mt-12 max-w-3xl" />
    </Section>
  );
}
