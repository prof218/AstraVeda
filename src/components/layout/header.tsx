"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, MessageCircle, X } from "lucide-react";
import { mainNav, site } from "@/data/site";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(href + "/");
}

const ctaCls =
  "hidden h-10 rounded-full bg-[linear-gradient(100deg,var(--cta-from),var(--cta-to))] px-5 text-white shadow-[0_8px_24px_-8px_color-mix(in_srgb,var(--cta-from)_80%,transparent)] hover:opacity-90 sm:inline-flex";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  // Transparent over the dark home hero → keep dark styling there in both themes.
  const overHero = pathname === "/" && !scrolled;

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50", overHero && "theme-dark")}>
      <div
        className={cn(
          "transition-[background-color,border-color,padding] duration-500",
          scrolled ? "border-b border-line bg-void/80 py-3 backdrop-blur-xl" : "border-b border-transparent py-5",
        )}
      >
        <div className="container-cosmic flex items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("relative rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors hover:text-star", active ? "text-star" : "text-star/70")}
                    >
                      {item.label}
                      {active && <span aria-hidden className="absolute bottom-0 left-1/2 size-1 -translate-x-1/2 rounded-full bg-lavender" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <ButtonLink href="/book-consultation" size="sm" className={ctaCls}>Book Consultation</ButtonLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-star lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <MobileNav open={open} onClose={() => setOpen(false)} pathname={pathname} />
    </header>
  );
}

function MobileNav({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (open) closeRef.current?.focus(); }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Site navigation">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-line bg-abyss"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <Logo onClick={onClose} />
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-star">
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5">
              <ul className="divide-y divide-line">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onClose}
                      className={cn("block py-4 font-display text-2xl transition-colors hover:text-lavender", isActive(pathname, item.href) ? "text-lavender" : "text-star")}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-3 border-t border-line p-5">
              <ButtonLink href="/book-consultation" className="w-full" onClick={onClose}>Book Consultation</ButtonLink>
              <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm text-muted hover:text-star">
                <MessageCircle className="size-4" aria-hidden /> WhatsApp {site.contact.whatsapp}
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
