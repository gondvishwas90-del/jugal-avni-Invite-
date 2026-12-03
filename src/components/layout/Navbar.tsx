"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MusicToggleButton } from "./MusicProvider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[#c6963a]/30 bg-[#fdf9f3]/94 py-2.5 shadow-[0_10px_30px_-14px_rgba(54,9,24,0.18)] backdrop-blur-md"
          : "bg-gradient-to-b from-[#fdf8ef]/88 via-[#fdf8ef]/55 to-transparent py-3.5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Royal Couple Monogram */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 rounded-full focus:outline-none"
        >
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border font-[family-name:var(--font-display-royal)] text-xs font-semibold tracking-wider transition-colors",
              scrolled
                ? "border-[#c6963a] bg-gradient-to-br from-[#8c1238] to-[#d81e5b] text-[#fdf9f3]"
                : "border-[#c6963a]/80 bg-[#fffcf7]/90 text-[#7f1030] shadow-sm"
            )}
          >
            J&amp;A
          </span>
          <span className="hidden font-serif text-lg font-semibold tracking-wide text-[#4a0d22] sm:inline-block">
            {WEDDING_CONFIG.couple.displayTitle}
          </span>
        </a>

        {/* Desktop Section Navigation */}
        <nav
          aria-label="Wedding sections"
          className="hidden items-center gap-1 lg:flex"
        >
          {WEDDING_CONFIG.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-colors",
                scrolled
                  ? "text-[#54182a] hover:bg-[#f3e4d2] hover:text-[#8c1238]"
                  : "text-[#4a0d22]/90 hover:bg-[#f4e5cd]/70 hover:text-[#8c1238]"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Music Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <MusicToggleButton variant="compact" />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle section navigation menu"
            className={cn(
              "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden",
              scrolled
                ? "border-[#c6963a]/50 bg-[#fffcf7] text-[#360918] hover:bg-[#f6eadb]"
                : "border-[#c6963a]/60 bg-[#fffcf7]/90 text-[#4a0d22] shadow-sm hover:bg-[#f6eadb]"
            )}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-[#c6963a]/30 bg-[#fdf9f3]/98 px-4 py-4 shadow-xl backdrop-blur-lg lg:hidden">
          <nav aria-label="Mobile wedding sections" className="grid grid-cols-3 gap-2">
            {WEDDING_CONFIG.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[#c6963a]/25 bg-[#fffcf7] px-2.5 py-2 text-center text-xs font-medium text-[#4a1023] transition-colors hover:border-[#d81e5b]/50 hover:bg-[#f8efe2]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
