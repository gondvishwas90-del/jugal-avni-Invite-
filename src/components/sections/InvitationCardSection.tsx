"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import { JharokhaGatefoldDoors } from "@/components/sections/invitation/JharokhaGatefoldDoors";
import { PatrikaBroadsheet } from "@/components/sections/invitation/PatrikaBroadsheet";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const UNSEAL_SPARKS = Array.from({ length: 18 }).map((_, idx) => {
  const angle = (idx / 18) * Math.PI * 2;
  const distance = 88 + (idx % 3) * 44;
  return {
    dx: Math.round(Math.cos(angle) * distance),
    dy: Math.round(Math.sin(angle) * distance),
    size: idx % 3 === 0 ? 6 : idx % 2 === 0 ? 4.5 : 3.5,
  };
});

export function InvitationCardSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const tiltXRef = useRef<gsap.QuickToFunc | null>(null);
  const tiltYRef = useRef<gsap.QuickToFunc | null>(null);
  const isAnimatingRef = useRef(false);
  const isOpenRef = useRef(false);
  const hasAutoOpenedRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const { couple, invitation } = WEDDING_CONFIG;

  const handleUnseal = useCallback(() => {
    if (isOpenRef.current || isAnimatingRef.current) return;
    isOpenRef.current = true;
    isAnimatingRef.current = true;
    hasAutoOpenedRef.current = true;
    setIsOpen(true);

    tiltXRef.current?.(0);
    tiltYRef.current?.(0);

    const root = sectionRef.current;
    if (!root) {
      isAnimatingRef.current = false;
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set("[data-inv-stage-reveal]", { opacity: 1, y: 0, clearProps: "opacity,transform" });
      gsap.set("[data-patrika-doors]", { autoAlpha: 0 });
      gsap.set("[data-patrika-inner]", { opacity: 1, scale: 1, y: 0 });
      gsap.set("[data-patrika-stagger]", { opacity: 1, y: 0 });
      gsap.set("[data-patrika-inner] [data-draw-path]", { strokeDashoffset: 0 });
      isAnimatingRef.current = false;
      return;
    }

    openTlRef.current?.kill();

    const isDesktopWide = window.innerWidth >= 920;
    const doorSwingAngle = isDesktopWide ? 116 : 98;
    const sparks = root.querySelectorAll<HTMLElement>("[data-unseal-spark]");
    const drawPaths = root.querySelectorAll<SVGGeometryElement>(
      "[data-patrika-inner] [data-draw-path]"
    );

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });

    // Ensure stage reveal is at full opacity before 3D shutters rotate
    tl.to(
      "[data-inv-stage-reveal]",
      {
        opacity: 1,
        y: 0,
        duration: 0.14,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "opacity,transform",
      },
      0
    );

    // 1. Gold-leaf ember burst from seal center
    tl.fromTo(
      sparks,
      { opacity: 0.95, scale: 1, x: 0, y: 0 },
      {
        opacity: 0,
        scale: 0.2,
        x: (i) => UNSEAL_SPARKS[i]?.dx ?? 0,
        y: (i) => UNSEAL_SPARKS[i]?.dy ?? 0,
        duration: 0.85,
        ease: "power2.out",
      },
      0
    );

    // 2. Unlatch brass clasp & glide Zari silk ribbons apart
    tl.to(
      "[data-ribbon-left]",
      {
        x: -80,
        opacity: 0,
        duration: 0.48,
        ease: "power2.inOut",
      },
      0.02
    )
      .to(
        "[data-ribbon-right]",
        {
          x: 80,
          opacity: 0,
          duration: 0.48,
          ease: "power2.inOut",
        },
        0.02
      )
      .to(
        "[data-patrika-cover-ui]",
        {
          opacity: 0,
          y: -12,
          scale: 0.96,
          duration: 0.4,
          ease: "power2.out",
        },
        0.04
      );

    // 3. Swing double-sided 3D Jharokha doors outward (revealing gold brocade interior)
    tl.to(
      "[data-door-left]",
      {
        rotationY: -doorSwingAngle,
        duration: 1.35,
        ease: "power3.inOut",
        force3D: true,
      },
      0.14
    ).to(
      "[data-door-right]",
      {
        rotationY: doorSwingAngle,
        duration: 1.35,
        ease: "power3.inOut",
        force3D: true,
      },
      0.14
    );

    // On narrower screens, softly clear swung-out shutters after crossing 90 deg
    if (!isDesktopWide) {
      tl.to(
        "[data-patrika-doors]",
        {
          autoAlpha: 0,
          duration: 0.4,
          ease: "power1.out",
        },
        0.95
      );
    }

    // 4. Emerge cotton-rag Patrika broadsheet from the recessed palace alcove
    tl.to(
      "[data-patrika-inner]",
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
      },
      0.45
    );

    // 5. Gold-ink stroke draw on Ganesha crest
    if (drawPaths.length > 0) {
      tl.to(
        drawPaths,
        {
          strokeDashoffset: 0,
          duration: 0.95,
          stagger: 0.055,
          ease: "power2.out",
        },
        0.62
      );
    }

    // 6. Stagger editorial typography & keepsake actions
    tl.to(
      "[data-patrika-stagger]",
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "power3.out",
      },
      0.72
    );

    openTlRef.current = tl;
  }, []);

  useEffect(() => {
    const root = sectionRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const drawPaths = root.querySelectorAll<SVGGeometryElement>(
        "[data-patrika-inner] [data-draw-path]"
      );
      drawPaths.forEach((path) => {
        try {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        } catch {
          // Ignore if geometry length unavailable
        }
      });

      if (prefersReduced) {
        gsap.set("[data-inv-reveal]", { opacity: 1, y: 0 });
        gsap.set("[data-inv-stage-reveal]", { opacity: 1, y: 0 });
        gsap.set("[data-inv-rule]", { scaleX: 1 });
        gsap.set("[data-patrika-stagger]", { opacity: 1, y: 0 });
        gsap.set(drawPaths, { strokeDashoffset: 0 });
        ScrollTrigger.create({
          trigger: stage,
          start: "top 65%",
          end: "bottom 20%",
          onEnter: (self) => {
            if (!hasAutoOpenedRef.current && !isOpenRef.current) {
              hasAutoOpenedRef.current = true;
              self.kill();
              handleUnseal();
            }
          },
          onEnterBack: (self) => {
            if (!hasAutoOpenedRef.current && !isOpenRef.current) {
              hasAutoOpenedRef.current = true;
              self.kill();
              handleUnseal();
            }
          },
        });
        return;
      }

      gsap.set("[data-patrika-inner]", { opacity: 0, scale: 0.94, y: 14 });
      gsap.set("[data-patrika-stagger]", { opacity: 0, y: 16 });
      gsap.set("[data-unseal-spark]", { opacity: 0, scale: 0, x: 0, y: 0 });

      tiltXRef.current = gsap.quickTo(stage, "rotationX", {
        duration: 0.6,
        ease: "power3.out",
      });
      tiltYRef.current = gsap.quickTo(stage, "rotationY", {
        duration: 0.6,
        ease: "power3.out",
      });

      gsap.fromTo(
        "[data-inv-rule]",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-inv-reveal]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-inv-stage-reveal]",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: stage,
            start: "top 92%",
            once: true,
          },
        }
      );

      // Automatically unseal & swing open the Jharokha doors smoothly upon reaching the card
      ScrollTrigger.create({
        trigger: stage,
        start: "top 62%",
        end: "bottom 20%",
        onEnter: (self) => {
          if (!hasAutoOpenedRef.current && !isOpenRef.current) {
            hasAutoOpenedRef.current = true;
            self.kill();
            handleUnseal();
          }
        },
        onEnterBack: (self) => {
          if (!hasAutoOpenedRef.current && !isOpenRef.current) {
            hasAutoOpenedRef.current = true;
            self.kill();
            handleUnseal();
          }
        },
      });

      gsap.to("[data-inv-mandala]", {
        y: -52,
        rotation: 18,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      openTlRef.current?.kill();
      tiltXRef.current = null;
      tiltYRef.current = null;
      ctx.revert();
    };
  }, [handleUnseal]);

  const handleStagePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isOpen || e.pointerType === "touch" || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      stageRef.current.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
      stageRef.current.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);

      tiltXRef.current?.((0.5 - py) * 6.5);
      tiltYRef.current?.((px - 0.5) * 8.5);
    },
    [isOpen]
  );

  const handleStagePointerLeave = useCallback(() => {
    tiltXRef.current?.(0);
    tiltYRef.current?.(0);
  }, []);

  const handleReplay = useCallback(() => {
    if (!isOpenRef.current || isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const root = sectionRef.current;
    if (!root) {
      isOpenRef.current = false;
      setIsOpen(false);
      isAnimatingRef.current = false;
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set("[data-patrika-doors]", { autoAlpha: 1 });
      gsap.set(["[data-door-left]", "[data-door-right]"], { rotationY: 0 });
      gsap.set(["[data-ribbon-left]", "[data-ribbon-right]"], {
        x: 0,
        opacity: 1,
      });
      gsap.set("[data-patrika-cover-ui]", { opacity: 1, y: 0, scale: 1 });
      isOpenRef.current = false;
      setIsOpen(false);
      isAnimatingRef.current = false;
      return;
    }

    openTlRef.current?.kill();

    const drawPaths = root.querySelectorAll<SVGGeometryElement>(
      "[data-patrika-inner] [data-draw-path]"
    );

    const closeTl = gsap.timeline({
      onComplete: () => {
        drawPaths.forEach((path) => {
          try {
            gsap.set(path, { strokeDashoffset: path.getTotalLength() });
          } catch {
            // Ignore
          }
        });
        isOpenRef.current = false;
        setIsOpen(false);
        isAnimatingRef.current = false;
      },
    });

    closeTl
      .to("[data-patrika-stagger]", {
        opacity: 0,
        y: 12,
        duration: 0.25,
        stagger: 0.02,
        ease: "power2.in",
      })
      .to(
        "[data-patrika-inner]",
        {
          opacity: 0,
          scale: 0.94,
          y: 14,
          duration: 0.34,
          ease: "power2.in",
        },
        0.08
      )
      .set("[data-patrika-doors]", { autoAlpha: 1 }, 0.16)
      .to(
        ["[data-door-left]", "[data-door-right]"],
        {
          rotationY: 0,
          duration: 0.9,
          ease: "power3.inOut",
        },
        0.18
      )
      .to(
        ["[data-ribbon-left]", "[data-ribbon-right]"],
        {
          x: 0,
          opacity: 1,
          duration: 0.48,
          ease: "power3.out",
        },
        0.72
      )
      .to(
        "[data-patrika-cover-ui]",
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          ease: "power2.out",
        },
        0.76
      );

    openTlRef.current = closeTl;
  }, []);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="bg-atelier-ivory relative overflow-x-clip px-4 pt-16 pb-24 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8"
    >
      {/* Subtle Sunlit Ambient Halo & Parallax Mandala */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-1000",
          isOpen ? "opacity-100" : "opacity-75"
        )}
        style={{
          background:
            "radial-gradient(ellipse 56% 48% at 50% 56%, rgba(212, 169, 78, 0.15) 0%, rgba(140, 18, 56, 0.03) 50%, transparent 78%)",
        }}
      />
      <div
        data-inv-mandala
        aria-hidden="true"
        className="pointer-events-none absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      >
        <MandalaPattern className="h-[620px] w-[620px] sm:h-[820px] sm:w-[820px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Awwwards Editorial Atelier Index Bar */}
        <div className="mb-10 flex items-center gap-4 text-[10px] font-semibold tracking-[0.3em] text-[#8e641b] uppercase sm:text-xs">
          <span
            data-inv-reveal
            className="font-[family-name:var(--font-display-royal)] shrink-0 text-[#8c1238]"
          >
            02 / Royal Patrika
          </span>

          <span
            data-inv-rule
            className="h-px flex-1 bg-gradient-to-r from-[#c6963a]/70 via-[#c6963a]/25 to-[#c6963a]/70"
          />

          <span
            data-inv-reveal
            className="font-[family-name:var(--font-display-royal)] inline-flex shrink-0 items-center gap-2 rounded-full border border-[#c6963a]/40 bg-[#fffcf7]/75 px-3 py-1 text-[9px] tracking-[0.24em] text-[#6c3946] backdrop-blur-xs sm:text-[10px]"
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors duration-500",
                isOpen
                  ? "bg-[#c6963a] shadow-[0_0_8px_#c6963a]"
                  : "animate-pulse bg-[#8c1238]"
              )}
            />
            {isOpen ? "Unsealed · Jaipur" : "Sealed Folio"}
          </span>

          <span
            data-inv-reveal
            className="font-[family-name:var(--font-display-royal)] hidden shrink-0 lg:inline"
          >
            26.9124° N · 75.7873° E
          </span>
        </div>

        {/* Kinetic Editorial Section Title */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="overflow-hidden">
            <h2
              data-inv-reveal
              className="text-3xl font-semibold tracking-tight text-[#360918] sm:text-5xl md:text-[3.35rem]"
            >
              Digital Wedding Invitation
            </h2>
          </div>

          <div data-inv-reveal>
            <RoyalDivider className="mt-4" />
          </div>

          <p
            data-inv-reveal
            className="mt-4 text-sm leading-relaxed text-[#6c3946] sm:text-base"
          >
            {isOpen
              ? "The Royal Patrika of Jugal & Avni — save the auspicious dates to your calendar or proceed to RSVP."
              : "Tap or press and hold the royal wax signet to unlatch the Zari ribbon and open the Patrika."}
          </p>
        </div>

        {/* Sculptural 3D Jharokha Palace Alcove Stage */}
        <div
          data-inv-stage-reveal
          className="relative mx-auto mt-12 max-w-[660px] [perspective:2000px] sm:mt-16"
        >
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
            {/* Recessed Dark-Mahogany Palace Alcove */}
            <div className="relative rounded-t-[327px] rounded-b-[23px] bg-[#24030e] p-[2px] [transform-style:preserve-3d]">
              {/* Inner Cotton-Rag Broadsheet (Revealed inside alcove) */}
              <PatrikaBroadsheet isOpen={isOpen} onReplay={handleReplay} />

              {/* Twin Double-Sided 3D Crimson Velvet & Gold Brocade Doors */}
              <JharokhaGatefoldDoors
                isOpen={isOpen}
                sacredInvocation={invitation.sacredInvocation}
                coupleTitle={couple.displayTitle}
                host={invitation.host}
                monogram={couple.monogram}
                onUnseal={handleUnseal}
              />

              {/* Celebratory Gold-Leaf Ember Sparks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center [transform:translateZ(40px)]"
              >
                {UNSEAL_SPARKS.map((spark, idx) => (
                  <span
                    key={idx}
                    data-unseal-spark
                    style={{
                      width: spark.size,
                      height: spark.size,
                      background:
                        "radial-gradient(circle, #fff8dc 0%, #f2d694 55%, #c6963a 100%)",
                    }}
                    className="absolute rounded-full shadow-[0_0_12px_rgba(242,214,148,0.95)]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
