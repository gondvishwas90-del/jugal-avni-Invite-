"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import { TwilightCelestialCanvas } from "@/components/layout/footer/TwilightCelestialCanvas";
import { PalaceTwilightSkyline } from "@/components/layout/footer/PalaceTwilightSkyline";
import { RoyalBlessingSeal } from "@/components/layout/footer/RoyalBlessingSeal";
import { KeepsakePassCard } from "@/components/layout/footer/KeepsakePassCard";
import { ChaptersIndex } from "@/components/layout/footer/ChaptersIndex";
import { PalaceAmbienceCard } from "@/components/layout/footer/PalaceAmbienceCard";
import { BaraatProcession } from "@/components/layout/footer/baraat/BaraatProcession";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  "Shubh Vivah",
  "Jugal & Avni",
  "26–28 February 2027",
  "Shiv Vilas Resort, Kukas, Jaipur",
  "The Beginning of Forever",
  "The Panchal Family",
] as const;

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const sanctumRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  const [blessingCount, setBlessingCount] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleBlessing = useCallback(() => {
    setBlessingCount((prev) => prev + 1);
  }, []);

  const handleSanctumPointerMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const el = sanctumRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      pointerRef.current = {
        x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
        y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
        active: true,
      };
    },
    []
  );

  const handleSanctumPointerLeave = useCallback(() => {
    pointerRef.current.active = false;
  }, []);

  const handleWordmarkPointerMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const el = wordmarkRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      setSpotlight({ x, y, active: true });
    },
    []
  );

  const handleWordmarkPointerLeave = useCallback(() => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  }, []);

  useEffect(() => {
    const root = footerRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const drawPaths =
        root.querySelectorAll<SVGGeometryElement>("[data-footer-draw]");

      if (prefersReducedMotion) {
        gsap.set("[data-footer-stagger]", { opacity: 1, y: 0 });
        gsap.set("[data-footer-wordmark]", {
          opacity: 1,
          y: 0,
          letterSpacing: "-0.02em",
          clipPath: "inset(0% 0% 0% 0%)",
        });
        return;
      }

      drawPaths.forEach((geometry) => {
        try {
          const length = geometry.getTotalLength();
          gsap.set(geometry, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        } catch {
          // Ignore non-measurable geometry
        }
      });

      gsap.fromTo(
        "[data-skyline-far]",
        { y: 28 },
        {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        "[data-skyline-mid]",
        { y: 16 },
        {
          y: -4,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.9,
          },
        }
      );

      // Scroll-scrubbed kinetic letter-spacing compression on monumental signature
      gsap.fromTo(
        "[data-footer-wordmark-text]",
        { letterSpacing: "0.08em" },
        {
          letterSpacing: "-0.02em",
          ease: "none",
          scrollTrigger: {
            trigger: "[data-footer-wordmark]",
            start: "top 95%",
            end: "bottom 92%",
            scrub: 0.8,
          },
        }
      );

      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });

      revealTl
        .fromTo(
          "[data-footer-stagger]",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: "power3.out",
          }
        )
        .to(
          drawPaths,
          {
            strokeDashoffset: 0,
            duration: 1.25,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.65"
        )
        .fromTo(
          "[data-footer-wordmark]",
          {
            opacity: 0.15,
            y: 44,
            clipPath: "inset(100% 0% 0% 0%)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power4.out",
          },
          "-=0.7"
        );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-royal-twilight-velvet relative overflow-hidden border-t border-[#e8cb83]/40 text-[#fdf9f3]"
    >
      {/* ACT I: Scroll-Velocity-Reactive Royal Baraat Courtyard Promenade */}
      <BaraatProcession />

      {/* ACT II & III: Celestial Twilight Sanctum */}
      <div
        ref={sanctumRef}
        onMouseMove={handleSanctumPointerMove}
        onMouseLeave={handleSanctumPointerLeave}
        className="relative overflow-hidden"
      >
        {/* Interactive Canvas Starlight, Embers & Blessing Shockwaves */}
        <TwilightCelestialCanvas
          blessingPulse={blessingCount}
          pointerRef={pointerRef}
        />

        {/* Ambient Rotating Mandala */}
        <MandalaPattern
          reverse
          className="pointer-events-none absolute -top-44 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 opacity-[0.08]"
        />

        {/* ACT II: Sacred Invocation, Magnetic Blessing Seal & Illuminated Palace Skyline */}
        <div className="relative pt-14 sm:pt-16">
          {/* Subtle Architectural Jharokha Corner Reticles */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto hidden max-w-6xl justify-between px-8 opacity-45 md:flex"
          >
            <span className="h-3 w-3 border-t border-l border-[#e8cb83]" />
            <span className="font-[family-name:var(--font-display-royal)] text-[9px] tracking-[0.34em] text-[#e8cb83]/75 uppercase">
              Shiv Vilas Sanctum &bull; Jaipur
            </span>
            <span className="h-3 w-3 border-t border-r border-[#e8cb83]" />
          </div>

          <div
            data-footer-stagger
            className="relative z-10 mx-auto mt-2 flex max-w-5xl flex-col items-center px-4 text-center sm:px-6"
          >
            <p className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display-royal)] text-[11px] tracking-[0.36em] text-[#f2d694] uppercase sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#e8cb83]" />
              <span>{WEDDING_CONFIG.invitation.sacredInvocation}</span>
              <Sparkles className="h-3.5 w-3.5 text-[#e8cb83]" />
            </p>

            <div className="mt-5">
              <RoyalBlessingSeal
                blessingCount={blessingCount}
                onBlessing={handleBlessing}
              />
            </div>
          </div>

          {/* Multi-layer Palace Twilight Horizon (windows illuminate with blessings) */}
          <PalaceTwilightSkyline
            className="-mt-8 sm:-mt-12"
            blessingCount={blessingCount}
          />
        </div>

        {/* ACT III: Architectural Hairline-Ruled 12-Col Royal Almanac Bento Grid */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-4 pb-8 sm:px-6 lg:px-8">
          <div className="relative border-y border-[#e8cb83]/22 bg-[#23030e]/45 backdrop-blur-[2px]">
            {/* Corner Diamond Architectural Nodes */}
            <span
              aria-hidden="true"
              className="absolute -top-[4px] -left-[4px] hidden h-2 w-2 rotate-45 border border-[#e8cb83]/70 bg-[#320514] lg:block"
            />
            <span
              aria-hidden="true"
              className="absolute -top-[4px] -right-[4px] hidden h-2 w-2 rotate-45 border border-[#e8cb83]/70 bg-[#320514] lg:block"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-[4px] -left-[4px] hidden h-2 w-2 rotate-45 border border-[#e8cb83]/70 bg-[#1e030c] lg:block"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[4px] -bottom-[4px] hidden h-2 w-2 rotate-45 border border-[#e8cb83]/70 bg-[#1e030c] lg:block"
            />

            <div className="grid grid-cols-1 divide-y divide-[#e8cb83]/18 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Left Cell: Numbered Chapters Index */}
              <div
                data-footer-stagger
                className="order-2 p-6 sm:p-7 lg:order-1 lg:col-span-4 lg:p-8"
              >
                <ChaptersIndex />
              </div>

              {/* Center Cell: Collector's Perforated 3D Keepsake Pass */}
              <div
                data-footer-stagger
                className="order-1 flex items-center justify-center p-6 sm:p-8 lg:order-2 lg:col-span-5"
              >
                <div className="w-full max-w-md">
                  <KeepsakePassCard />
                </div>
              </div>

              {/* Right Cell: Soundwave Ambience & Orbital Return Seal */}
              <div
                data-footer-stagger
                className="order-3 p-6 sm:p-7 lg:col-span-3 lg:p-8"
              >
                <PalaceAmbienceCard />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACT IV: Monumental Kinetic Signature with Cursor-Tracked Molten Gold Foil */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-between text-[9.5px] font-[family-name:var(--font-display-royal)] tracking-[0.26em] text-[#e8cb83]/55 uppercase">
          <span>26.9124&deg; N &bull; Kukas, Jaipur</span>
          <span className="hidden sm:inline">Shubh Vivah Chronicle</span>
          <span>{WEDDING_CONFIG.hero.datesLabel}</span>
        </div>

        <RoyalDivider light className="mb-4 opacity-70" />

        <div
          ref={wordmarkRef}
          onMouseMove={handleWordmarkPointerMove}
          onMouseLeave={handleWordmarkPointerLeave}
          data-footer-wordmark
          className="relative cursor-default py-3 text-center select-none"
        >
          {/* Base Sculpted Antique-Gold Display Typography */}
          <h2
            data-footer-wordmark-text
            className="bg-gradient-to-b from-[#fae6ab] via-[#d7a94b] to-[#8b5e18] bg-clip-text font-serif text-[clamp(3.25rem,11.5vw,9.4rem)] leading-[0.94] font-semibold text-transparent"
          >
            {WEDDING_CONFIG.couple.groomFirst}{" "}
            <span className="font-calligraphy px-1 text-[0.82em] font-normal text-[#f2d694]">
              &amp;
            </span>{" "}
            {WEDDING_CONFIG.couple.brideFirst}
          </h2>

          {/* Interactive Pointer-Tracked Molten Gold Foil Spotlight Layer */}
          <span
            aria-hidden="true"
            data-footer-wordmark-text
            style={{
              opacity: spotlight.active ? 1 : 0,
              maskImage: `radial-gradient(circle 210px at ${spotlight.x}% ${spotlight.y}%, #000 0%, transparent 72%)`,
              WebkitMaskImage: `radial-gradient(circle 210px at ${spotlight.x}% ${spotlight.y}%, #000 0%, transparent 72%)`,
            }}
            className="pointer-events-none absolute inset-x-0 top-3 bg-gradient-to-r from-[#fff9e6] via-[#ffe699] to-[#fff9e6] bg-clip-text font-serif text-[clamp(3.25rem,11.5vw,9.4rem)] leading-[0.94] font-semibold text-transparent drop-shadow-[0_0_26px_rgba(255,232,163,0.48)] transition-opacity duration-300"
          >
            {WEDDING_CONFIG.couple.groomFirst}{" "}
            <span className="font-calligraphy px-1 text-[0.82em] font-normal">
              &amp;
            </span>{" "}
            {WEDDING_CONFIG.couple.brideFirst}
          </span>
        </div>
      </div>

      {/* Colophon & Hover-Pausable Celebratory Marquee Ribbon */}
      <div
        data-footer-stagger
        className="relative z-10 mt-4 border-t border-[#e8cb83]/20 bg-[#170209]/75"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-[#f5dfd3]/80 sm:flex-row sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5">
            <span>
              With love &amp; warm regards from{" "}
              <strong className="font-medium text-[#fae4a6]">
                {WEDDING_CONFIG.invitation.host}
              </strong>
            </span>
            <Heart className="h-3.5 w-3.5 fill-[#d81e5b] text-[#d81e5b]" />
          </p>

          <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.22em] text-[#e8cb83]/85 uppercase">
            {WEDDING_CONFIG.hero.datesLabel} &bull;{" "}
            {WEDDING_CONFIG.venue.cityRegion}
          </p>
        </div>

        {/* Dual-Direction Architectural Marquee Strip */}
        <div className="group overflow-hidden border-t border-[#e8cb83]/15 py-2.5">
          <div className="animate-royal-marquee flex w-max items-center whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[0, 1].map((loopIdx) => (
              <div key={loopIdx} className="flex items-center">
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${loopIdx}-${item}`}
                    className="inline-flex items-center gap-4 px-4 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.28em] text-[#e8cb83]/60 uppercase"
                  >
                    <span>{item}</span>
                    <span aria-hidden="true" className="text-[#d81e5b]">
                      &#10022;
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
