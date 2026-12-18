"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import { JharokhaGatefoldDoors } from "@/components/sections/invitation/JharokhaGatefoldDoors";
import { PatrikaBroadsheet } from "@/components/sections/invitation/PatrikaBroadsheet";

gsap.registerPlugin(ScrollTrigger);

export function InvitationCardSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tiltXRef = useRef<gsap.QuickToFunc | null>(null);
  const tiltYRef = useRef<gsap.QuickToFunc | null>(null);

  const { couple, invitation } = WEDDING_CONFIG;

  useEffect(() => {
    const root = sectionRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set("[data-patrika-cover-ui]", { opacity: 0 });
        gsap.set(["[data-patrika-sheen]", "[data-patrika-veil]"], { opacity: 0 });
        gsap.set("[data-door-left]", { rotationY: -105 });
        gsap.set("[data-door-right]", { rotationY: 105 });
        gsap.set("[data-patrika-inner]", { opacity: 1 });
        return;
      }

      tiltXRef.current = gsap.quickTo(stage, "rotationX", {
        duration: 0.55,
        ease: "power3.out",
      });
      tiltYRef.current = gsap.quickTo(stage, "rotationY", {
        duration: 0.55,
        ease: "power3.out",
      });

      mm.add(
        {
          isDesktop: "(min-width: 920px)",
          isMobile: "(max-width: 919px)",
        },
        (context) => {
          const { isDesktop } = context.conditions ?? { isDesktop: false };
          const doorSwingAngle = isDesktop ? 105 : 98;

          gsap.set("[data-patrika-inner]", { opacity: 0 });
          gsap.set(["[data-door-left]", "[data-door-right]"], {
            rotationY: 0,
            force3D: true,
          });
          gsap.set(["[data-patrika-cover-ui]", "[data-patrika-veil]"], {
            opacity: 1,
          });
          gsap.set("[data-patrika-sheen]", { opacity: 0.75 });

          // True scroll-scrubbed opening across both PC and Phone:
          // Stays closed until scrolling onto the Patrika card, then swings open
          // cleanly over a short ~32–36vh scroll travel as the card enters view.
          const doorTl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: isDesktop ? "top 66%" : "top 72%",
              end: isDesktop ? "top 28%" : "top 34%",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          });

          doorTl
            .to(
              "[data-patrika-cover-ui]",
              { opacity: 0, duration: 0.22, ease: "power1.out" },
              0
            )
            .to(
              "[data-patrika-sheen]",
              { opacity: 0, duration: 0.22, ease: "none" },
              0
            )
            .to(
              "[data-door-left]",
              {
                rotationY: -doorSwingAngle,
                duration: 0.9,
                ease: "power2.inOut",
                force3D: true,
              },
              0.05
            )
            .to(
              "[data-door-right]",
              {
                rotationY: doorSwingAngle,
                duration: 0.9,
                ease: "power2.inOut",
                force3D: true,
              },
              0.05
            )
            .to(
              "[data-patrika-veil]",
              { opacity: 0, duration: 0.36, ease: "none" },
              0.38
            )
            .to(
              "[data-patrika-inner]",
              { opacity: 1, duration: 0.42, ease: "power2.out" },
              0.42
            );
        }
      );
    }, sectionRef);

    return () => {
      tiltXRef.current = null;
      tiltYRef.current = null;
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleStagePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch" || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      stageRef.current.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
      stageRef.current.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);

      tiltXRef.current?.((0.5 - py) * 5);
      tiltYRef.current?.((px - 0.5) * 6.5);
    },
    []
  );

  const handleStagePointerLeave = useCallback(() => {
    tiltXRef.current?.(0);
    tiltYRef.current?.(0);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="bg-ivory-cream relative overflow-x-clip px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8"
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
            The Royal Patrika of Jugal &amp; Avni
          </p>
        </div>

        {/* Sculptural 3D Jharokha Palace Alcove Stage */}
        <div className="relative mx-auto mt-10 max-w-[660px] [perspective:2000px] sm:mt-16">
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
            className="relative rounded-t-[173px] rounded-b-[26px] p-[3px] shadow-[0_38px_95px_-26px_rgba(54,9,24,0.42),0_12px_32px_-12px_rgba(142,100,27,0.28)] [transform-style:preserve-3d] sm:rounded-t-[330px]"
            style={{
              background:
                "linear-gradient(150deg, #fae3a7 0%, #c6963a 38%, #7d5414 72%, #f1d48d 100%)",
            }}
          >
            {/* Recessed Warm Ivory Palace Alcove */}
            <div className="relative rounded-t-[170px] rounded-b-[23px] bg-[#fbf4ee] p-[2px] [transform-style:preserve-3d] sm:rounded-t-[327px]">
              {/* Inner Cotton-Rag Broadsheet (Hidden Until Scroll Swings Doors Open) */}
              <PatrikaBroadsheet isOpen />

              {/* Twin Double-Sided 3D Pearlescent Blush Laser-Cut Shutters (Scroll-Opened) */}
              <JharokhaGatefoldDoors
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
