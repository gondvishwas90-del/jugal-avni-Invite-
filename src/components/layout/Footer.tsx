"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, MapPin } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import { PremiumGaneshaCrest } from "@/components/ornaments/PalaceIllustrations";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import { TwilightCelestialCanvas } from "@/components/layout/footer/TwilightCelestialCanvas";
import { TypeGardenBackdrop } from "@/components/layout/footer/TypeGardenBackdrop";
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

  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const daysUntil = useSyncExternalStore(
    subscribeNoop,
    getDaysSnapshot,
    getServerDaysSnapshot
  );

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
          blessingPulse={0}
          pointerRef={pointerRef}
        />

        {/* Subtle Ambient Rotating Mandala */}
        <MandalaPattern
          reverse
          className="pointer-events-none absolute -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 opacity-[0.055]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-12 pb-6 sm:px-6 sm:pt-14 sm:pb-8 lg:px-8">
          {/* Premium Ganesh Ji Logo & Sacred Invocation */}
          <div
            data-footer-stagger
            className="flex flex-col items-center text-center"
          >
            <PremiumGaneshaCrest />
            <p className="mt-2 font-[family-name:var(--font-display-royal)] text-[11px] tracking-[0.34em] text-[#f2d694] uppercase sm:text-xs">
              Shree Ganeshay Namah
            </p>
          </div>

          {/* Heirloom Editorial Wedding Monograph with Type Garden Botanical Backdrop */}
          <div className="relative mx-auto mt-10 max-w-4xl">
            <TypeGardenBackdrop />

            <div
              data-footer-stagger
              className="relative z-10 rounded-2xl border border-[#e8cb83]/30 bg-gradient-to-b from-[#330616]/52 via-[#260410]/60 to-[#1c030b]/68 px-6 pt-10 pb-14 text-center shadow-[0_32px_70px_-24px_rgba(0,0,0,0.75)] backdrop-blur-[2px] sm:px-12 sm:pt-12 sm:pb-16"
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
              {/* Sculpted Gold-Foil Couple Signature with Pointer Sheen */}
              <div
                ref={wordmarkRef}
                onMouseMove={handleWordmarkPointerMove}
                onMouseLeave={handleWordmarkPointerLeave}
                data-footer-wordmark
                className="relative cursor-default select-none"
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

              {/* Warm Editorial Host Note (+2pt mobile & desktop) */}
              <p className="mx-auto mt-5 max-w-xl font-serif text-[17px] leading-relaxed italic text-[#f6e6d9]/90 sm:text-[18px]">
                Together with {WEDDING_CONFIG.couple.groomParents} &amp;{" "}
                {WEDDING_CONFIG.couple.brideParents},{" "}
                {WEDDING_CONFIG.invitation.host} awaits the honour of
                celebrating with you under the Jaipur twilight.
              </p>

              {/* Compact Stationery Foil Actions (Clear of Bottom Floral Corners) */}
              <div className="relative z-30 mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href="#rsvp"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d4a442] via-[#f2d694] to-[#c6963a] px-4 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#2b0512] uppercase shadow-[0_8px_22px_-6px_rgba(232,203,131,0.48)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(232,203,131,0.65)]"
                >
                  Confirm RSVP
                </a>

                <a
                  href="#venue"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/45 bg-[#2a0410]/70 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.12em] text-[#fae4a6] uppercase transition-colors duration-200 hover:border-[#fae4a6] hover:bg-[#49091e]"
                >
                  <MapPin className="h-3 w-3 text-[#e8cb83]" />
                  <span>Venue Map</span>
                </a>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* ACT III: Continuous Editorial Colophon Marquee (Positioned Cleanly Up From Bottom Edge) */}
      <div className="relative z-10 mb-3 overflow-hidden border-y border-[#e8cb83]/18 bg-[#150208] py-3.5 sm:mb-4">
        <div className="animate-royal-marquee flex w-max items-center whitespace-nowrap will-change-transform">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex shrink-0 items-center gap-8 pr-8 text-xs text-[#f5dfd3]/80 sm:gap-12 sm:pr-12"
            >
              {[0, 1, 2].map((rep) => (
                <div key={rep} className="flex items-center gap-6 sm:gap-8">
                  <p className="inline-flex items-center gap-1.5">
                    <span>
                      With love &amp; warm regards from{" "}
                      <strong className="font-medium text-[#fae4a6]">
                        {WEDDING_CONFIG.invitation.host}
                      </strong>
                    </span>
                    <Heart className="h-3.5 w-3.5 fill-[#d81e5b] text-[#d81e5b]" />
                  </p>
                  <span aria-hidden="true" className="text-[#e8cb83]/45">
                    &bull;
                  </span>
                  <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.22em] text-[#e8cb83]/85 uppercase">
                    {WEDDING_CONFIG.hero.datesLabel} &bull;{" "}
                    {WEDDING_CONFIG.venue.cityRegion}
                  </p>
                  <span aria-hidden="true" className="text-[#e8cb83]/45">
                    &bull;
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
