import { ArrowRight } from "lucide-react";
import { lifeAreas } from "@/data/astrologer";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeading } from "@/components/common/section";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The life areas Mahender Singh guides on — compact grid. */
export function LifeAreasGrid({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4", className)}>
      {lifeAreas.map((a) => (
        <li key={a.title} data-reveal className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-lavender/40 sm:p-6">
          <span className="flex size-10 items-center justify-center rounded-xl bg-surface-2 text-lavender">
            <Icon name={a.icon} className="size-5" />
          </span>
          <h3 className="mt-4 text-xl leading-tight sm:text-2xl">{a.title}</h3>
          <p className="mt-1.5 text-sm text-muted">{a.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function ServicesSection() {
  return (
    <Section id="services" labelledBy="services-title">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          id="services-title"
          align="left"
          eyebrow="How I can help"
          title={<>Bring the question <em>that matters most.</em></>}
        />
        <ButtonLink href="/services" variant="secondary" className="shrink-0">
          Services &amp; fees <ArrowRight className="size-4" />
        </ButtonLink>
      </div>
      <LifeAreasGrid className="mt-12" />
    </Section>
  );
}
