"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import { JharokhaGatefoldDoors } from "@/components/sections/invitation/JharokhaGatefoldDoors";
import { PatrikaBroadsheet } from "@/components/sections/invitation/PatrikaBroadsheet";

export function InvitationCardSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tiltXRef = useRef<gsap.QuickToFunc | null>(null);
  const tiltYRef = useRef<gsap.QuickToFunc | null>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const { couple, invitation } = WEDDING_CONFIG;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    tiltXRef.current = gsap.quickTo(stage, "rotationX", {
      duration: 0.55,
      ease: "power3.out",
    });
    tiltYRef.current = gsap.quickTo(stage, "rotationY", {
      duration: 0.55,
      ease: "power3.out",
    });

    // Keep inner broadsheet details completely hidden until doors swing open
    gsap.set("[data-patrika-inner]", { opacity: 0 });

    return () => {
      openTlRef.current?.kill();
      tiltXRef.current = null;
      tiltYRef.current = null;
    };
  }, []);

  const handleOpen = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);

    tiltXRef.current?.(0);
    tiltYRef.current?.(0);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set("[data-patrika-doors]", { autoAlpha: 0 });
      gsap.set("[data-patrika-inner]", { opacity: 1 });
      return;
    }

    const isDesktopWide = window.innerWidth >= 920;
    const doorSwingAngle = isDesktopWide ? 116 : 98;

    openTlRef.current?.kill();
    const tl = gsap.timeline();

    // First swing the laser-cut blush shutters open cleanly;
    // then make all Patrika details visible together once the doors open.
    tl.to(
      "[data-patrika-cover-ui]",
      { opacity: 0, duration: 0.22, ease: "power1.out" },
      0
    )
      .to(
        "[data-patrika-sheen]",
        { opacity: 0, duration: 0.25, ease: "none" },
        0.04
      )
      .to(
        "[data-door-left]",
        {
          rotationY: -doorSwingAngle,
          duration: 0.85,
          ease: "power3.inOut",
          force3D: true,
        },
        0.05
      )
      .to(
        "[data-door-right]",
        {
          rotationY: doorSwingAngle,
          duration: 0.85,
          ease: "power3.inOut",
          force3D: true,
        },
        0.05
      )
      .to(
        "[data-patrika-veil]",
        { opacity: 0, duration: 0.28, ease: "none" },
        0.5
      )
      .to(
        "[data-patrika-inner]",
        { opacity: 1, duration: 0.28, ease: "power2.out" },
        0.52
      );

    if (!isDesktopWide) {
      tl.to(
        "[data-patrika-doors]",
        { autoAlpha: 0, duration: 0.3, ease: "power1.out" },
        0.65
      );
    }

    openTlRef.current = tl;
  }, [isOpen]);

  const handleStagePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isOpen || e.pointerType === "touch" || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      stageRef.current.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
      stageRef.current.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);

      tiltXRef.current?.((0.5 - py) * 5);
      tiltYRef.current?.((px - 0.5) * 6.5);
    },
    [isOpen]
  );

  const handleStagePointerLeave = useCallback(() => {
    tiltXRef.current?.(0);
    tiltYRef.current?.(0);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="bg-ivory-cream relative overflow-x-clip px-4 pt-16 pb-24 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8"
    >
      {/* Subtle Sunlit Ambient Halo & Background Mandala */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 48% at 50% 56%, rgba(212, 169, 78, 0.15) 0%, rgba(140, 18, 56, 0.03) 50%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      >
        <MandalaPattern className="h-[620px] w-[620px] sm:h-[820px] sm:w-[820px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Title */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="pb-1 text-3xl leading-[1.2] font-semibold tracking-tight text-[#360918] sm:text-5xl md:text-[3.35rem]">
            Digital Wedding Invitation
          </h2>

          <RoyalDivider className="mt-4" />

          <p className="mt-4 text-sm leading-relaxed text-[#6c3946] sm:text-base">
            The Royal Patrika of Jugal &amp; Avni — save the auspicious dates to
            your calendar or proceed to RSVP.
          </p>
        </div>

        {/* Sculptural 3D Jharokha Palace Alcove Stage */}
        <div className="relative mx-auto mt-12 max-w-[660px] [perspective:2000px] sm:mt-16">
          {/* Floating Studio Ground Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 left-1/2 h-14 w-[80%] -translate-x-1/2 rounded-full bg-[#360918]/20 blur-2xl"
          />

          <div
            ref={stageRef}
            data-patrika-card-stage
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            className="relative rounded-t-[330px] rounded-b-[26px] p-[3px] shadow-[0_38px_95px_-26px_rgba(54,9,24,0.42),0_12px_32px_-12px_rgba(142,100,27,0.28)] [transform-style:preserve-3d]"
            style={{
              background:
                "linear-gradient(150deg, #fae3a7 0%, #c6963a 38%, #7d5414 72%, #f1d48d 100%)",
            }}
          >
            {/* Recessed Warm Ivory Palace Alcove */}
            <div className="relative rounded-t-[327px] rounded-b-[23px] bg-[#fbf4ee] p-[2px] [transform-style:preserve-3d]">
              {/* Inner Cotton-Rag Broadsheet (Always Fully Rendered — Zero Reveal Delay) */}
              <PatrikaBroadsheet isOpen={isOpen} />

              {/* Twin Double-Sided 3D Pearlescent Blush Laser-Cut Shutters (Tap to Open) */}
              <JharokhaGatefoldDoors
                isOpen={isOpen}
                onOpen={handleOpen}
                sacredInvocation={invitation.sacredInvocation}
                coupleTitle={couple.displayTitle}
                host={invitation.host}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
