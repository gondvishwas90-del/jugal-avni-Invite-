"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MusicToggleButton } from "@/components/layout/MusicProvider";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import {
  CornerFloralBouquet,
  GaneshaLineCrest,
  HangingFloralToran,
  RoyalArchCanopy,
} from "@/components/ornaments/PalaceIllustrations";
import {
  GoldenEmberMotes,
  RosePetalCascade,
} from "@/components/ornaments/AmbientRoyalParticles";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { couple, hero, invitation } = WEDDING_CONFIG;

  const handleExploreClick = useCallback(() => {
    const target = document.getElementById("invitation");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        return;
      }

      const drawPaths = root.querySelectorAll<SVGGeometryElement>("[data-draw-path]");
      drawPaths.forEach((path) => {
        try {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        } catch {
          // Safe fallback if geometry length is unavailable
        }
      });

      // Immediate, lightweight entrance choreography without any blocking intro overlay
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-parallax-deep]", {
        scale: 1.05,
        duration: 1.1,
        ease: "power2.out",
      }, 0)
        .from(
          ["[data-toran-left]", "[data-toran-right]"],
          {
            opacity: 0,
            y: -18,
            duration: 0.75,
            stagger: 0.08,
            ease: "back.out(1.2)",
          },
          0.05
        )
        .from(
          ["[data-floral-corner-left]", "[data-floral-corner-right]"],
          {
            opacity: 0,
            y: 16,
            scale: 0.94,
            duration: 0.75,
            stagger: 0.06,
          },
          0.1
        )
        .to(
          drawPaths,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.04,
            ease: "power2.inOut",
          },
          0.05
        )
        .from(
          [
            "[data-hero-crest]",
            "[data-hero-names]",
            "[data-hero-heading]",
            "[data-hero-divider]",
            "[data-hero-meta]",
            "[data-hero-actions]",
            "[data-hero-scroll]",
          ],
          {
            opacity: 0,
            y: 16,
            duration: 0.65,
            stagger: 0.07,
          },
          0.08
        );

      // Gentle swaying motion on the hanging temple bells & floral garlands
      gsap.to("[data-toran-left]", {
        rotation: 1.5,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.8,
      });
      gsap.to("[data-toran-right]", {
        rotation: -1.5,
        duration: 3.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.0,
      });

      // ScrollTrigger: gentle palace walkthrough depth glide into #invitation
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
        animation: gsap
          .timeline()
          .to("[data-parallax-deep]", { scale: 1.07, yPercent: 6, ease: "none" }, 0)
          .to("[data-parallax-front]", { y: -22, opacity: 0.65, ease: "none" }, 0)
          .to("[data-hero-content]", { y: -42, opacity: 0.25, ease: "none" }, 0),
      });

      // Desktop-only mouse movement 3D parallax
      const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;
      let onPointerMove: ((event: PointerEvent) => void) | null = null;
      let onPointerLeave: (() => void) | null = null;

      if (supportsFinePointer) {
        const deepX = gsap.quickTo("[data-parallax-deep]", "x", {
          duration: 0.9,
          ease: "power3.out",
        });
        const deepY = gsap.quickTo("[data-parallax-deep]", "y", {
          duration: 0.9,
          ease: "power3.out",
        });
        const midX = gsap.quickTo("[data-parallax-mid]", "x", {
          duration: 0.8,
          ease: "power3.out",
        });
        const midY = gsap.quickTo("[data-parallax-mid]", "y", {
          duration: 0.8,
          ease: "power3.out",
        });
        const frontX = gsap.quickTo("[data-parallax-front]", "x", {
          duration: 0.75,
          ease: "power3.out",
        });
        const frontY = gsap.quickTo("[data-parallax-front]", "y", {
          duration: 0.75,
          ease: "power3.out",
        });

        onPointerMove = (event: PointerEvent) => {
          const rect = root.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;

          deepX(nx * -14);
          deepY(ny * -10);
          midX(nx * 9);
          midY(ny * 7);
          frontX(nx * 18);
          frontY(ny * 12);
        };

        onPointerLeave = () => {
          deepX(0);
          deepY(0);
          midX(0);
          midY(0);
          frontX(0);
          frontY(0);
        };

        root.addEventListener("pointermove", onPointerMove);
        root.addEventListener("pointerleave", onPointerLeave);
      }

      return () => {
        if (onPointerMove) root.removeEventListener("pointermove", onPointerMove);
        if (onPointerLeave) root.removeEventListener("pointerleave", onPointerLeave);
      };
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-start overflow-hidden bg-[linear-gradient(180deg,#162340_0%,#243966_26%,#2e4476_52%,#161e34_100%)] px-4 pt-16 pb-10 text-[#fdf9f3] sm:h-[100svh] sm:min-h-[740px] sm:px-6 sm:pt-[68px] sm:pb-6 lg:px-10"
    >
      {/* Layer 1: Crisp Full-Resolution Original Shiv Vilas Resort Palace Backdrop */}
      <div
        data-palace-mask
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        <div
          data-parallax-deep
          className="absolute inset-x-0 bottom-0 h-[58svh] min-h-[380px] will-change-transform [mask-image:linear-gradient(to_bottom,transparent_0%,black_15%,black_84%,transparent_100%)] sm:h-[70svh] lg:h-[78vh]"
        >
          <Image
            src={hero.illustrationSrc}
            alt="Original architectural photograph of Shiv Vilas Resort palace facade and illuminated reflecting fountain courtyard in Kukas, Jaipur"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[50%_72%] sm:object-[50%_76%] lg:object-bottom"
          />
        </div>

        {/* Subtle natural twilight vignette in upper sky and soft bottom edge blend */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-[#121c34]/65 via-[#1a294d]/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#12192c] via-[#161e34]/60 to-transparent"
        />
      </div>

      {/* Layer 2: Faint Mandala Watermark & Subtle Sunlight Motes */}
      <div
        data-parallax-mid
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden pt-16 sm:pt-10"
      >
        <MandalaPattern className="h-[380px] w-[380px] opacity-[0.11] sm:h-[520px] sm:w-[520px] lg:h-[580px] lg:w-[580px]" />
        <GoldenEmberMotes />
      </div>

      {/* Layer 3: Engraved Arch Hairline, Corner Floral Garlands, Temple Bells & Rose Petals */}
      <div
        data-parallax-front
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden will-change-transform"
      >
        <div data-arch-frame className="absolute inset-0">
          <RoyalArchCanopy />
        </div>

        {/* Top-Left & Top-Right Floral Brackets + Hanging Golden Bells */}
        <div
          data-toran-left
          className="absolute top-11 -left-2 origin-top sm:top-12 sm:left-2 lg:left-6"
        >
          <HangingFloralToran side="left" />
        </div>
        <div
          data-toran-right
          className="absolute top-11 -right-2 origin-top sm:top-12 sm:right-2 lg:right-6"
        >
          <HangingFloralToran side="right" />
        </div>

        <div
          data-floral-corner-left
          className="absolute bottom-1.5 -left-2 opacity-90 sm:bottom-2 sm:left-4 lg:left-10"
        >
          <CornerFloralBouquet />
        </div>
        <div
          data-floral-corner-right
          className="absolute -right-2 bottom-1.5 opacity-90 sm:right-4 sm:bottom-2 lg:right-10"
        >
          <CornerFloralBouquet flipX />
        </div>

        <RosePetalCascade />
      </div>

      {/* Layer 4: Central Editorial Royal Invitation Typography in Open Twilight Sky */}
      <div
        data-hero-content
        className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center pb-[32svh] text-center sm:pb-0"
      >
        {/* Sacred Invocation & Host Crest */}
        <div data-hero-crest className="flex flex-col items-center">
          <GaneshaLineCrest
            className="h-9 w-9 sm:h-11 sm:w-11"
            strokeColor="#f2d694"
            accentColor="#fae6ab"
          />
          <p className="mt-1 font-serif text-xs font-semibold tracking-[0.16em] text-[#fae4a6] drop-shadow-[0_2px_10px_rgba(12,18,36,0.65)] sm:text-sm">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <p className="mt-0.5 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.32em] text-[#e8cb83]/90 uppercase sm:text-[11px]">
            {invitation.sacredInvocation}
          </p>
          <p className="mt-1.5 font-serif text-xs italic tracking-wide text-[#f6e8d6]/90 sm:text-sm">
            {invitation.host} cordially invites you to celebrate
          </p>
        </div>

        {/* Couple Names in Luminous Ivory & Champagne Gold Calligraphy */}
        <h1
          data-hero-names
          className="font-calligraphy mt-1.5 text-[clamp(3.1rem,8vw,6rem)] leading-[1.04] font-normal tracking-normal text-[#fdf9f3] drop-shadow-[0_4px_22px_rgba(10,16,32,0.75)]"
        >
          <span className="inline-block">{couple.groomFirst}</span>
          <span className="mx-3 inline-block text-[0.72em] text-[#f2d694] sm:mx-5">
            &amp;
          </span>
          <span className="inline-block">{couple.brideFirst}</span>
        </h1>

        {/* Main Heading */}
        <p
          data-hero-heading
          className="mt-0.5 font-serif text-xl font-medium italic tracking-wide text-[#f5e7d6] drop-shadow-[0_2px_12px_rgba(10,16,32,0.65)] sm:text-2xl md:text-[1.75rem]"
        >
          {hero.heading}
        </p>

        <div data-hero-divider className="my-3 w-full sm:my-3.5">
          <RoyalDivider light />
        </div>

        {/* Engraved Wedding Dates & Venue (Editorial Letterpress Format) */}
        <div
          data-hero-meta
          className="flex flex-col items-center gap-1 border-y border-[#e8cb83]/45 bg-[#131e38]/55 px-5 py-2 backdrop-blur-sm sm:flex-row sm:gap-5 sm:px-9"
        >
          <span className="font-[family-name:var(--font-display-royal)] text-[11px] font-semibold tracking-[0.22em] text-[#fae4a6] uppercase sm:text-xs">
            {hero.datesLabel}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-1.5 w-1.5 rotate-45 bg-[#e8cb83] sm:inline-block"
          />
          <span className="font-[family-name:var(--font-display-royal)] text-[11px] font-medium tracking-[0.18em] text-[#fdf9f3]/90 uppercase sm:text-xs">
            {hero.locationLabel}
          </span>
        </div>

        {/* Interactive Actions: Explore Invitation + Music ON/OFF */}
        <div
          data-hero-actions
          className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:mt-5 sm:gap-3.5"
        >
          <motion.button
            type="button"
            onClick={handleExploreClick}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
            className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden border border-[#e8cb83] bg-gradient-to-r from-[#7e1131] via-[#a81a44] to-[#7e1131] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#fdf9f3] uppercase shadow-[0_14px_30px_rgba(10,14,28,0.45)] transition-colors hover:border-[#fae4a6] sm:px-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] border border-[#f2d694]/35"
            />
            <span className="relative z-10">Explore Invitation</span>
            <ArrowDown className="relative z-10 h-4 w-4 text-[#f2d694] transition-transform duration-300 group-hover:translate-y-0.5" />
          </motion.button>

          <motion.div
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
          >
            <MusicToggleButton
              variant="hero"
              className="rounded-none border-[#e8cb83]/60 bg-[#131e38]/65 px-4 py-2.5 tracking-[0.12em] uppercase shadow-sm"
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle Bottom-Right Scroll Indicator */}
      <motion.button
        data-hero-scroll
        type="button"
        onClick={handleExploreClick}
        aria-label="Scroll to invitation details"
        whileHover={{ y: 2 }}
        className="absolute right-4 bottom-5 z-20 flex cursor-pointer flex-col items-center gap-1 border border-[#e8cb83]/55 bg-[#150812]/75 px-3.5 py-1.5 text-[#fae4a6] shadow-md backdrop-blur-md transition-colors hover:bg-[#2a0b1d]/85 sm:right-8 sm:bottom-7"
      >
        <span className="font-[family-name:var(--font-display-royal)] text-[9px] font-semibold tracking-[0.28em] uppercase">
          Scroll to Enter
        </span>
        <span className="relative h-3.5 w-px overflow-hidden bg-[#e8cb83]/35">
          <motion.span
            aria-hidden="true"
            animate={{ y: ["-100%", "120%"] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-2 bg-[#fae4a6]"
          />
        </span>
      </motion.button>

      {/* Bottom Woven Zari Ribbon Seam */}
      <div aria-hidden="true" className="bg-zari-ribbon absolute inset-x-0 bottom-0 z-30 h-[6px] w-full" />
    </section>
  );
}
