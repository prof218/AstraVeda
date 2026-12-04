"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
};
const isLight = () => document.documentElement.classList.contains("light");

/** Light / dark switch. The choice is remembered; the default follows the device. */
export function ThemeToggle({ className }: { className?: string }) {
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  const toggle = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("light");
    root.classList.add("theme-switching");
    root.classList.toggle("light", next);
    try { localStorage.setItem("ms-theme", next ? "light" : "dark"); } catch {}
    window.setTimeout(() => root.classList.remove("theme-switching"), 350);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      title={light ? "Dark theme" : "Light theme"}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-star transition-colors hover:border-lavender/60",
        className,
      )}
    >
      {light ? <Moon className="size-4" aria-hidden /> : <Sun className="size-4" aria-hidden />}
    </button>
  );
}
