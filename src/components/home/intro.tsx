import { ArrowRight } from "lucide-react";
import { astrologer } from "@/data/astrologer";
import { ButtonLink } from "@/components/ui/button";
import { Portrait } from "@/components/common/portrait";
import { Section } from "@/components/common/section";

export function Intro() {
  return (
    <Section labelledBy="intro-title" className="overflow-hidden">
      <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div data-reveal="scale" className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <Portrait className="relative aspect-[4/5]" />
          <div className="glass absolute -bottom-6 -right-2 rounded-2xl px-5 py-4 sm:-right-8">
            <p className="font-display text-4xl leading-none text-brass">{astrologer.experienceYears}+</p>
            <p className="mt-1 text-xs text-muted">Years of practice</p>
          </div>
        </div>

        <div>
          <div data-reveal>
            <p className="eyebrow mb-5">Meet {astrologer.name}</p>
            <h2 id="intro-title" className="text-4xl leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
              Six lenses. <em>One clear answer.</em>
            </h2>
          </div>
          <div data-reveal className="mt-7 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {astrologer.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <ul data-reveal className="mt-8 flex flex-wrap gap-2" aria-label="Disciplines">
            {astrologer.disciplines.map((d) => (
              <li key={d.name} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-star/80">{d.name}</li>
            ))}
          </ul>
          <div data-reveal className="mt-10">
            <ButtonLink href="/about" variant="secondary">
              About {astrologer.name} <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
