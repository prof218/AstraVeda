import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import { PageHero } from "@/components/common/page-hero";
import { Section } from "@/components/common/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mahender Singh on WhatsApp +91-9205573935 or email contactmsastrologer@gmail.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    { icon: MessageCircle, label: "WhatsApp", value: site.contact.whatsapp, href: site.contact.whatsappHref, note: "Fastest way to book" },
    { icon: Phone, label: "Call", value: site.contact.phone, href: site.contact.phoneHref, note: "For booked consultations" },
    { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, note: "Questions & email consultations" },
    { icon: Clock, label: "Hours", value: "By appointment", href: "", note: site.contact.reach },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s talk.</>}
        description="Message on WhatsApp or send an email. Mahender Singh replies personally."
        crumbs={[{ label: "Contact" }]}
      />
      <Section className="pt-2 sm:pt-4">
        <ul className="grid gap-4 sm:grid-cols-2">
          {channels.map(({ icon: I, label, value, href, note }) => (
            <li key={label} className="flex gap-5 rounded-2xl border border-line bg-surface p-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-lavender"><I className="size-5" aria-hidden /></span>
              <div className="min-w-0">
                <p className="text-sm text-muted">{label}</p>
                {href ? (
                  <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-0.5 inline-block break-all font-display text-2xl text-star hover:text-lavender">{value}</a>
                ) : (
                  <p className="mt-0.5 font-display text-2xl text-star">{value}</p>
                )}
                <p className="mt-1 text-sm text-faint">{note}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-center gap-4 rounded-[20px] border border-line bg-abyss p-8 text-center sm:p-12">
          <h2 className="text-3xl sm:text-4xl">Ready to book?</h2>
          <p className="max-w-md text-muted">Choose your consultation and send your birth details in one step.</p>
          <ButtonLink href="/book-consultation" size="lg">Book Consultation <ArrowRight className="size-4" /></ButtonLink>
        </div>
      </Section>
    </>
  );
}
