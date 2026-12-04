import type { Metadata } from "next";
import { astrologer } from "@/data/astrologer";
import { PageHero } from "@/components/common/page-hero";
import { Portrait } from "@/components/common/portrait";
import { Section, SectionHeading } from "@/components/common/section";
import { CtaBand } from "@/components/common/cta-band";

export const metadata: Metadata = {
  title: "About Mahender Singh",
  description: `Mahender Singh — ${astrologer.experienceYears} years of practice across Vedic Astrology, BNN, Lal Kitab, KP Astrology, Numerology and Graphology.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={<>Mahender Singh</>}
        description={astrologer.shortBio}
        crumbs={[{ label: "About" }]}
      />

      <Section className="pt-4 sm:pt-6">
        <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal="scale" className="mx-auto w-full max-w-sm">
            <Portrait className="aspect-[4/5]" />
          </div>
          <div>
            <p className="text-sm font-medium text-lavender">{astrologer.title}</p>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              {astrologer.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
              {[
                [`${astrologer.experienceYears}+`, "Years"],
                ["6", "Disciplines"],
                ["100%", "Confidential"],
              ].map(([v, k]) => (
                <div key={k} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-muted">{k}</dt>
                  <dd className="font-display text-4xl text-star">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section className="bg-abyss">
        <SectionHeading eyebrow="The method" title={<>Six disciplines. <em>One reading.</em></>} />
        <ul className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {astrologer.disciplines.map((d) => (
            <li key={d.name} data-reveal className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-2xl">{d.name}</h3>
              <p className="mt-2 text-sm text-muted">{d.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow="The promise" title={<>How he works.</>} />
        <ul className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
          {astrologer.philosophy.map((p, i) => (
            <li key={p.title} data-reveal className="flex gap-5 rounded-2xl border border-line bg-surface p-6">
              <span className="font-display text-4xl leading-none text-brass">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
