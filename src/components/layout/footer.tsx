import Link from "next/link";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { footerLinks, site } from "@/data/site";
import { Logo } from "./logo";
import { CopyrightYear } from "./copyright-year";

export function Footer() {
  return (
    <footer className="border-t border-line bg-abyss">
      <div className="container-cosmic grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Honest astrology by Mahender Singh. 30 years. Six disciplines. No false promises.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-sans text-sm font-medium text-star/60">Quick links</h3>
          <ul className="space-y-3 text-sm">
            {footerLinks.quick.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-muted transition-colors hover:text-star">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-sans text-sm font-medium text-star/60">Contact</h3>
          <ul className="space-y-4 text-sm text-muted">
            <li className="flex gap-3"><MessageCircle className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden />
              <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-star">WhatsApp {site.contact.whatsapp}</a></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden />
              <a href={site.contact.phoneHref} className="hover:text-star">{site.contact.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden />
              <a href={`mailto:${site.contact.email}`} className="break-all hover:text-star">{site.contact.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden />{site.contact.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-cosmic flex flex-col gap-4 border-t border-line py-7 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© <CopyrightYear /> {site.name}. Astrology offers guidance, not guarantees.</p>
        <ul className="flex gap-6">
          {footerLinks.legal.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-lavender">{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
