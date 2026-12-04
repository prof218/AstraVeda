import type { IconName } from "@/types";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeading } from "@/components/common/section";
import { ZodiacWheel } from "@/components/cosmic/zodiac-wheel";
import { cn } from "@/lib/utils";

export const trustFactors: { title: string; text: string; icon: IconName }[] = [
  { title: "30 Years", text: "Three decades of reading charts.", icon: "star" },
  { title: "Six Disciplines", text: "Vedic, BNN, Lal Kitab, KP, Numerology, Graphology.", icon: "book" },
  { title: "Honest. Always.", text: "No fear. No false promises.", icon: "lightbulb" },
  { title: "No Hidden Agenda", text: "Simple remedies before costly gemstones.", icon: "gem" },
  { title: "Strictly Private", text: "Your details stay confidential.", icon: "shield" },
  { title: "Anywhere", text: "Phone or email — India and abroad.", icon: "orbit" },
];

function Factor({ f, align }: { f: (typeof trustFactors)[number]; align: "left" | "right" }) {
  return (
    <li data-reveal className={cn("group flex gap-5", align === "right" && "lg:flex-row-reverse lg:text-right")}>
      <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-lavender transition-colors duration-500 group-hover:border-lavender/40 group-hover:text-star">
        <Icon name={f.icon} className="size-5" />
      </span>
      <div>
        <h3 className="font-display text-2xl leading-tight">{f.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
      </div>
    </li>
  );
}

export function WhyChooseUs() {
  return (
    <Section labelledBy="why-title" className="overflow-hidden bg-abyss">
      <SectionHeading
        id="why-title"
        eyebrow="Why Mahender Singh"
        title={<>Trust, <em>earned over 30 years.</em></>}
      />
      <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,26rem)_1fr] lg:gap-10">
        <ul className="order-2 space-y-10 lg:order-1">
          {trustFactors.slice(0, 3).map((f) => <Factor key={f.title} f={f} align="right" />)}
        </ul>
        <div data-reveal="scale" className="order-1 mx-auto w-full max-w-[22rem] lg:order-2 lg:max-w-none">
          <div className="text-brass"><ZodiacWheel color="currentColor" /></div>
        </div>
        <ul className="order-3 space-y-10">
          {trustFactors.slice(3).map((f) => <Factor key={f.title} f={f} align="left" />)}
        </ul>
      </div>
    </Section>
  );
}
