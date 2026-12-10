"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, CalendarPlus, ExternalLink, Heart, MapPin, Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { downloadWeddingIcs } from "@/lib/calendar";
import { MusicToggleButton } from "@/components/layout/MusicProvider";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import { TwilightCelestialCanvas } from "@/components/layout/footer/TwilightCelestialCanvas";
import { PalaceTwilightSkyline } from "@/components/layout/footer/PalaceTwilightSkyline";
import { RoyalBlessingSeal } from "@/components/layout/footer/RoyalBlessingSeal";
import { BaraatProcession } from "@/components/layout/footer/baraat/BaraatProcession";

gsap.registerPlugin(ScrollTrigger);

const subscribeNoop = () => () => {};
let cachedDaysUntil: number | null = null;
const getDaysSnapshot = (): number => {
  if (cachedDaysUntil === null) {
    const target = new Date(WEDDING_CONFIG.countdown.targetIso).getTime();
    cachedDaysUntil = Math.max(
      0,
      Math.ceil((target - Date.now()) / (1000 * 60 * 60 * 24))
    );
  }
  return cachedDaysUntil;
};
const getServerDaysSnapshot = (): number | null => null;

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const sanctumRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  const [blessingCount, setBlessingCount] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const daysUntil = useSyncExternalStore(
    subscribeNoop,
    getDaysSnapshot,
    getServerDaysSnapshot
  );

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
        { y: 20 },
        {
          y: -8,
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
        { y: 12 },
        {
          y: -2,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.9,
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
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
          }
        )
        .to(
          drawPaths,
          {
            strokeDashoffset: 0,
            duration: 1.25,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.6"
        )
        .fromTo(
          "[data-footer-wordmark]",
          {
            opacity: 0.15,
            y: 22,
            clipPath: "inset(100% 0% 0% 0%)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.0,
            ease: "power4.out",
          },
          "-=0.75"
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

      {/* ACT II: Celestial Twilight Sanctum */}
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

        {/* Subtle Ambient Rotating Mandala */}
        <MandalaPattern
          reverse
          className="pointer-events-none absolute -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 opacity-[0.055]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-14 pb-4 sm:px-6 sm:pt-16 lg:px-8">
          {/* Sacred Invocation & Heirloom Wax Blessing Seal */}
          <div
            data-footer-stagger
            className="flex flex-col items-center text-center"
          >
            <p className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display-royal)] text-[11px] tracking-[0.34em] text-[#f2d694]/90 uppercase sm:text-xs">
              <Sparkles className="h-3 w-3 text-[#e8cb83]" />
              <span>{WEDDING_CONFIG.invitation.sacredInvocation}</span>
              <Sparkles className="h-3 w-3 text-[#e8cb83]" />
            </p>

            <div className="mt-5">
              <RoyalBlessingSeal
                blessingCount={blessingCount}
                onBlessing={handleBlessing}
              />
            </div>
          </div>

          {/* Heirloom Editorial Wedding Monograph */}
          <div
            data-footer-stagger
            className="relative mx-auto mt-10 max-w-4xl rounded-2xl border border-[#e8cb83]/30 bg-gradient-to-b from-[#330616]/60 via-[#260410]/70 to-[#1c030b]/80 px-6 py-10 text-center shadow-[0_32px_70px_-24px_rgba(0,0,0,0.75)] backdrop-blur-[3px] sm:px-12 sm:py-12"
          >
            {/* Inner Engraved Hairline Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#e8cb83]/15"
            />

            {/* Corner Rajasthani Floral Filigree */}
            <RoyalCornerOrnament className="absolute top-3 left-3 h-9 w-9 text-[#e8cb83]/45 sm:h-11 sm:w-11" />
            <RoyalCornerOrnament
              flipX
              className="absolute top-3 right-3 h-9 w-9 text-[#e8cb83]/45 sm:h-11 sm:w-11"
            />
            <RoyalCornerOrnament
              flipY
              className="absolute bottom-3 left-3 h-9 w-9 text-[#e8cb83]/45 sm:h-11 sm:w-11"
            />
            <RoyalCornerOrnament
              flipX
              flipY
              className="absolute right-3 bottom-3 h-9 w-9 text-[#e8cb83]/45 sm:h-11 sm:w-11"
            />

            <div className="relative z-10">
              <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.34em] text-[#e8cb83]/75 uppercase">
                The Royal Union Of
              </p>

              {/* Sculpted Gold-Foil Couple Signature with Pointer Sheen */}
              <div
                ref={wordmarkRef}
                onMouseMove={handleWordmarkPointerMove}
                onMouseLeave={handleWordmarkPointerLeave}
                data-footer-wordmark
                className="relative mt-2 cursor-default select-none"
              >
                <h2 className="bg-gradient-to-b from-[#fae6ab] via-[#dbb056] to-[#986a1f] bg-clip-text font-serif text-[clamp(2.75rem,6.5vw,4.75rem)] leading-[1.02] font-semibold tracking-tight text-transparent">
                  {WEDDING_CONFIG.couple.groomFirst}{" "}
                  <span className="font-calligraphy px-1.5 text-[0.86em] font-normal text-[#f2d694]">
                    &amp;
                  </span>{" "}
                  {WEDDING_CONFIG.couple.brideFirst}
                </h2>

                <span
                  aria-hidden="true"
                  style={{
                    opacity: spotlight.active ? 1 : 0,
                    maskImage: `radial-gradient(circle 160px at ${spotlight.x}% ${spotlight.y}%, #000 0%, transparent 72%)`,
                    WebkitMaskImage: `radial-gradient(circle 160px at ${spotlight.x}% ${spotlight.y}%, #000 0%, transparent 72%)`,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-r from-[#fff9e6] via-[#ffe699] to-[#fff9e6] bg-clip-text font-serif text-[clamp(2.75rem,6.5vw,4.75rem)] leading-[1.02] font-semibold tracking-tight text-transparent drop-shadow-[0_0_20px_rgba(255,232,163,0.45)] transition-opacity duration-300"
                >
                  {WEDDING_CONFIG.couple.groomFirst}{" "}
                  <span className="font-calligraphy px-1.5 text-[0.86em] font-normal">
                    &amp;
                  </span>{" "}
                  {WEDDING_CONFIG.couple.brideFirst}
                </span>
              </div>

              <RoyalDivider light className="my-5 opacity-75" />

              {/* Dates, Venue & Quiet Countdown */}
              <p className="font-serif text-xl font-medium tracking-wide text-[#fdf9f3] sm:text-2xl">
                {WEDDING_CONFIG.invitation.datesLine}
              </p>

              <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs tracking-wide text-[#f3dfd5]/80 sm:text-sm">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#e8cb83]/85" />
                <span>
                  {WEDDING_CONFIG.venue.name}, {WEDDING_CONFIG.venue.addressLine}
                </span>
              </p>

              {daysUntil !== null && (
                <p className="mt-3 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.26em] text-[#e8cb83]/80 uppercase">
                  {daysUntil === 0
                    ? "Celebrations Live in Jaipur"
                    : `${daysUntil} Days Until the Sacred Union`}
                </p>
              )}

              {/* Warm Editorial Host Note */}
              <p className="mx-auto mt-5 max-w-xl font-serif text-[15px] leading-relaxed italic text-[#f6e6d9]/85 sm:text-base">
                Together with {WEDDING_CONFIG.couple.groomParents} &amp;{" "}
                {WEDDING_CONFIG.couple.brideParents},{" "}
                {WEDDING_CONFIG.invitation.host} awaits the honour of
                celebrating with you under the Jaipur twilight.
              </p>

              {/* Stationery Foil Action Trio */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#rsvp"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4a442] via-[#f2d694] to-[#c6963a] px-6 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#2b0512] uppercase shadow-[0_10px_28px_-8px_rgba(232,203,131,0.48)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(232,203,131,0.65)]"
                >
                  Confirm RSVP
                </a>

                <a
                  href={WEDDING_CONFIG.venue.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/45 bg-[#2a0410]/65 px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#fae4a6] uppercase transition-colors duration-200 hover:border-[#fae4a6] hover:bg-[#49091e]"
                >
                  <span>Venue Map</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <button
                  type="button"
                  onClick={downloadWeddingIcs}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e8cb83]/35 bg-transparent px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#f3dfd5]/90 uppercase transition-colors duration-200 hover:border-[#e8cb83] hover:bg-[#49091e]/60 hover:text-[#fae4a6]"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#e8cb83]" />
                  <span>Save the Date</span>
                </button>
              </div>

              {/* Clean Horizontal Chapter Navigation Ribbon */}
              <nav
                aria-label="Footer wedding chapters"
                className="mt-9 border-t border-[#e8cb83]/15 pt-6"
              >
                <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 sm:gap-x-7">
                  {WEDDING_CONFIG.navigation.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group relative inline-block py-0.5 font-[family-name:var(--font-display-royal)] text-[10.5px] tracking-[0.2em] text-[#f3dfd5]/80 uppercase transition-colors duration-200 hover:text-[#fae4a6]"
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-[#e8cb83]/80 transition-transform duration-300 group-hover:scale-x-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        {/* Atmospheric Rajasthani Palace Horizon Anchoring the Sanctum */}
        <PalaceTwilightSkyline
          className="-mt-4 sm:-mt-8"
          blessingCount={blessingCount}
        />
      </div>

      {/* ACT III: Quiet Luxury Colophon */}
      <div className="relative z-10 border-t border-[#e8cb83]/18 bg-[#150208]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-[#f5dfd3]/75 sm:flex-row sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-center sm:text-left">
            <span>
              With love &amp; warm regards from{" "}
              <strong className="font-medium text-[#fae4a6]">
                {WEDDING_CONFIG.invitation.host}
              </strong>
            </span>
            <Heart className="h-3.5 w-3.5 fill-[#d81e5b] text-[#d81e5b]" />
          </p>

          <div className="flex items-center gap-4">
            <MusicToggleButton
              variant="hero"
              className="border-[#e8cb83]/40 bg-[#26040f]/80 px-3.5 py-1.5 text-[10.5px] shadow-none sm:px-4 sm:py-1.5"
            />
            <a
              href="#hero"
              aria-label="Return to top of wedding invitation"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/30 px-3.5 py-1.5 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.18em] text-[#f2d694]/90 uppercase transition-colors hover:border-[#fae4a6] hover:bg-[#320514] hover:text-[#fae4a6]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.22em] text-[#e8cb83]/80 uppercase">
            {WEDDING_CONFIG.hero.datesLabel} &bull;{" "}
            {WEDDING_CONFIG.venue.cityRegion}
          </p>
        </div>
      </div>
    </footer>
  );
}
