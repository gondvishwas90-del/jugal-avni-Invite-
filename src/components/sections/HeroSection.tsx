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
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-start overflow-hidden bg-gradient-to-b from-[#fdfaf2] via-[#fbf0dc] to-[#f6e1c1] px-4 pt-16 pb-10 text-[#4a0d22] sm:h-[100svh] sm:min-h-[740px] sm:px-6 sm:pt-[72px] sm:pb-6 lg:px-10"
    >
      {/* Layer 1: Luminous Daylight Shiv Vilas Palace & Walking Couple Backdrop */}
      <div
        data-palace-mask
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        <div
          data-parallax-deep
          className="absolute inset-x-0 bottom-0 h-[48svh] min-h-[340px] sm:h-[62svh] lg:h-[74vh] will-change-transform [mask-image:linear-gradient(to_bottom,transparent_0%,black_24%,black_100%)]"
        >
          <Image
            src={hero.illustrationSrc}
            alt="Daylight watercolor illustration of Shiv Vilas palace courtyard with Jugal and Avni walking along the white marble pathway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_78%] sm:object-[50%_82%] lg:object-bottom"
          />
        </div>

        {/* Soft luminous ivory mist behind the upper sky typography */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-[#fdfaf2] via-[#fdf7ea]/85 to-transparent"
        />
      </div>

      {/* Layer 2: Faint Mandala Watermark & Subtle Sunlight Motes */}
      <div
        data-parallax-mid
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden pt-16 sm:pt-10"
      >
        <MandalaPattern className="h-[380px] w-[380px] opacity-[0.12] sm:h-[520px] sm:w-[520px] lg:h-[600px] lg:w-[600px]" />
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
          className="absolute bottom-0 -left-2 sm:bottom-1 sm:left-4 lg:left-10"
        >
          <CornerFloralBouquet />
        </div>
        <div
          data-floral-corner-right
          className="absolute -right-2 bottom-0 sm:right-4 sm:bottom-1 lg:right-10"
        >
          <CornerFloralBouquet flipX />
        </div>

        <RosePetalCascade />
      </div>

      {/* Layer 4: Central Editorial Royal Invitation Typography Floating in Open Sky */}
      <div
        data-hero-content
        className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center pb-[36svh] text-center sm:pb-0"
      >
        {/* Sacred Invocation & Host Crest */}
        <div data-hero-crest className="flex flex-col items-center">
          <GaneshaLineCrest
            className="h-10 w-10 sm:h-12 sm:w-12"
            strokeColor="#9f6f1f"
            accentColor="#a61b3c"
          />
          <p className="mt-1 font-serif text-xs font-semibold tracking-[0.16em] text-[#841833] sm:text-sm">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <p className="mt-0.5 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.32em] text-[#8e6218] uppercase sm:text-[11px]">
            {invitation.sacredInvocation}
          </p>
          <p className="mt-2 font-serif text-xs italic tracking-wide text-[#6b3441] sm:text-sm">
            {invitation.host} cordially invites you to celebrate
          </p>
        </div>

        {/* Couple Names in Warm Copper-Crimson Calligraphy */}
        <h1
          data-hero-names
          className="font-calligraphy mt-2 text-[clamp(3.15rem,8.4vw,6.4rem)] leading-[1.06] font-normal tracking-normal text-[#7a122b] drop-shadow-[0_2px_14px_rgba(253,248,238,0.95)]"
        >
          <span className="inline-block">{couple.groomFirst}</span>
          <span className="mx-3 inline-block text-[0.72em] text-[#b37c20] sm:mx-5">
            &amp;
          </span>
          <span className="inline-block">{couple.brideFirst}</span>
        </h1>

        {/* Main Heading */}
        <p
          data-hero-heading
          className="mt-0.5 font-serif text-xl font-medium italic tracking-wide text-[#672132] sm:text-2xl md:text-3xl"
        >
          {hero.heading}
        </p>

        <div data-hero-divider className="my-3.5 w-full sm:my-4">
          <RoyalDivider />
        </div>

        {/* Engraved Wedding Dates & Venue (Editorial Letterpress Format) */}
        <div
          data-hero-meta
          className="flex flex-col items-center gap-1 border-y border-[#c6963a]/45 bg-[#fdf8ee]/70 px-5 py-2 sm:flex-row sm:gap-5 sm:px-9"
        >
          <span className="font-[family-name:var(--font-display-royal)] text-[11px] font-semibold tracking-[0.22em] text-[#6a152b] uppercase sm:text-xs">
            {hero.datesLabel}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-1.5 w-1.5 rotate-45 bg-[#c6963a] sm:inline-block"
          />
          <span className="font-[family-name:var(--font-display-royal)] text-[11px] font-medium tracking-[0.18em] text-[#592431] uppercase sm:text-xs">
            {hero.locationLabel}
          </span>
        </div>

        {/* Interactive Actions: Explore Invitation + Music ON/OFF */}
        <div
          data-hero-actions
          className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-3.5"
        >
          <motion.button
            type="button"
            onClick={handleExploreClick}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
            className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden border border-[#d6aa50] bg-gradient-to-r from-[#7e1131] via-[#a81a44] to-[#7e1131] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#fdf9f3] uppercase shadow-[0_12px_28px_rgba(122,18,43,0.28)] transition-colors hover:border-[#f2d694] sm:px-7"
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
              variant="compact"
              className="rounded-none border-[#c6963a]/70 bg-[#fffcf7]/92 px-4 py-2.5 tracking-[0.12em] uppercase shadow-sm"
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle Bottom-Right Scroll Indicator (leaves walking couple unobstructed) */}
      <motion.button
        data-hero-scroll
        type="button"
        onClick={handleExploreClick}
        aria-label="Scroll to invitation details"
        whileHover={{ y: 2 }}
        className="absolute right-4 bottom-4 z-20 flex cursor-pointer flex-col items-center gap-1 border border-[#c6963a]/55 bg-[#fdf8ee]/90 px-3.5 py-1.5 text-[#6d142b] shadow-sm transition-colors hover:bg-[#fffcf7] sm:right-8 sm:bottom-6"
      >
        <span className="font-[family-name:var(--font-display-royal)] text-[9px] font-semibold tracking-[0.28em] uppercase">
          Scroll to Enter
        </span>
        <span className="relative h-3.5 w-px overflow-hidden bg-[#c6963a]/40">
          <motion.span
            aria-hidden="true"
            animate={{ y: ["-100%", "120%"] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-2 bg-[#8c1238]"
          />
        </span>
      </motion.button>
    </section>
  );
}
