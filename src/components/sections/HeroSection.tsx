"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import {
  GaneshaLineCrest,
  RoyalArchCanopy,
} from "@/components/ornaments/PalaceIllustrations";
import { WatercolorRoseCorner } from "@/components/ornaments/WatercolorRoseCorner";
import {
  GoldenEmberMotes,
  RosePetalCascade,
} from "@/components/ornaments/AmbientRoyalParticles";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { couple, hero, invitation } = WEDDING_CONFIG;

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
          [
            "[data-floral-top-left]",
            "[data-floral-top-right]",
            "[data-floral-corner-left]",
            "[data-floral-corner-right]",
          ],
          {
            opacity: 0,
            scale: 0.92,
            duration: 0.8,
            stagger: 0.06,
            ease: "power2.out",
          },
          0.08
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
          ],
          {
            opacity: 0,
            y: 16,
            duration: 0.65,
            stagger: 0.07,
          },
          0.08
        );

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

        {/* Top-Left & Top-Right Option B Watercolor Rose Corners (Flush in Top Corners) */}
        <div
          data-floral-top-left
          className="absolute top-0 left-0 opacity-95"
        >
          <WatercolorRoseCorner
            corner="top-left"
            className="h-36 w-36 sm:h-52 sm:w-52 lg:h-64 lg:w-64"
          />
        </div>
        <div
          data-floral-top-right
          className="absolute top-0 right-0 opacity-95"
        >
          <WatercolorRoseCorner
            corner="top-right"
            className="h-36 w-36 sm:h-52 sm:w-52 lg:h-64 lg:w-64"
          />
        </div>

        {/* Bottom-Left & Bottom-Right Option B Watercolor Rose Corners */}
        <div
          data-floral-corner-left
          className="absolute bottom-1.5 left-0 opacity-95"
        >
          <WatercolorRoseCorner
            corner="bottom-left"
            className="h-40 w-40 sm:h-56 sm:w-56 lg:h-72 lg:w-72"
          />
        </div>
        <div
          data-floral-corner-right
          className="absolute right-0 bottom-1.5 opacity-95"
        >
          <WatercolorRoseCorner
            corner="bottom-right"
            className="h-40 w-40 sm:h-56 sm:w-56 lg:h-72 lg:w-72"
          />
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
      </div>

      {/* Bottom Woven Zari Ribbon Seam */}
      <div aria-hidden="true" className="bg-zari-ribbon absolute inset-x-0 bottom-0 z-30 h-[6px] w-full" />
    </section>
  );
}
