"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MusicToggleButton } from "./MusicProvider";
import { RoyalMonogramLogo } from "./RoyalMonogramLogo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);
    const heroEl = document.getElementById("hero");

    const computeInHero = (currentY: number) => {
      if (heroEl) {
        return heroEl.getBoundingClientRect().bottom > 72;
      }
      return currentY <= 40;
    };

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setScrolled(!computeInHero(currentY));

      if (currentY <= 40) {
        setHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 6) {
        return;
      }

      if (delta > 0 && currentY > 80 && !mobileOpen) {
        setHidden(true);
      } else if (delta < 0) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 py-3 transition-transform duration-200 ease-out",
        hidden ? "-translate-y-full pointer-events-none" : "translate-y-0"
      )}
    >
      {/* Solid Cream Bar Layer (Fades Out Instantly & Smoothly When Navbar Enters Hero) */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 border-b border-[#c6963a]/30 bg-[#fdf9f3]/94 shadow-[0_10px_30px_-14px_rgba(54,9,24,0.18)] backdrop-blur-md transition-opacity duration-150 ease-out",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Transparent Hero Atmospheric Scrim Layer */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#0e162a]/70 via-[#131e38]/32 to-transparent transition-opacity duration-150 ease-out",
          scrolled ? "opacity-0" : "opacity-100"
        )}
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Bespoke Royal Couple Wordmark Strictly Locked in Position (Never Shifts on Scroll) */}
        <a
          href="#hero"
          aria-label={`${WEDDING_CONFIG.couple.displayTitle} — Back to top`}
          className="group ml-12 flex items-center rounded-full focus:outline-none sm:ml-16 lg:ml-14 xl:ml-24"
        >
          <RoyalMonogramLogo scrolled={scrolled} />
        </a>

        {/* Desktop Section Navigation + Music Toggle Aside Help Desk */}
        <nav
          aria-label="Wedding sections"
          className="hidden items-center gap-1 lg:flex"
        >
          {WEDDING_CONFIG.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-colors duration-150",
                scrolled
                  ? "text-[#54182a] hover:bg-[#f3e4d2] hover:text-[#8c1238]"
                  : "text-[#fdf9f3]/95 hover:bg-white/10 hover:text-[#fae4a6]"
              )}
            >
              {item.label}
            </a>
          ))}
          <MusicToggleButton
            variant="navbar"
            scrolled={scrolled}
            className="ml-2 shrink-0"
          />
        </nav>

        {/* Mobile Music Toggle & Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <MusicToggleButton
            variant="navbar"
            scrolled={scrolled}
            className="px-2.5 py-1 text-[11px]"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle section navigation menu"
            className={cn(
              "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden",
              scrolled
                ? "border-[#c6963a]/50 bg-[#fffcf7] text-[#360918] hover:bg-[#f6eadb]"
                : "border-[#e8cb83]/60 bg-[#15223e]/80 text-[#fae4a6] shadow-sm backdrop-blur-sm hover:bg-[#1e2f54]"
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
