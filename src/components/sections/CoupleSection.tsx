"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WEDDING_CONFIG } from "@/data/wedding";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import {
  CoupleUnionEmblem,
  RoyalCoupleArch,
} from "@/components/sections/couple/RoyalCoupleOrnaments";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type CoupleProfile = (typeof WEDDING_CONFIG.coupleProfiles)[number];
type CoupleVariant = "groom" | "bride";

interface FabricDrapeConfig {
  attr: string;
  originClass: string;
  clipPath: string;
}

const CHARACTER_STAGE_CONFIG: Record<
  CoupleVariant,
  {
    archClassName: string;
    cutoutContainerClass: string;
    shadowWidthClass: string;
    imageSizes: string;
    primaryClipPath: string;
    drapes: FabricDrapeConfig[];
  }
> = {
  groom: {
    archClassName:
      "h-[360px] w-[250px] sm:h-[415px] sm:w-[290px] lg:h-[475px] lg:w-[330px] xl:h-[515px] xl:w-[358px]",
    cutoutContainerClass:
      "aspect-[401/1145] h-[340px] sm:h-[398px] lg:h-[455px] xl:h-[495px]",
    shadowWidthClass: "w-36 sm:w-44",
    imageSizes: "(max-width: 640px) 150px, (max-width: 1024px) 170px, 210px",
    primaryClipPath:
      "polygon(0% 0%, 100% 0%, 100% 42%, 78.5% 42%, 78.5% 65.5%, 100% 65.5%, 100% 100%, 0% 100%, 0% 82%, 14% 82%, 21.5% 77%, 21.5% 43%, 0% 43%)",
    drapes: [
      {
        attr: "data-stole-left",
        originClass: "origin-[21%_41%]",
        clipPath: "polygon(0% 42%, 25% 42%, 25% 78%, 16% 83%, 0% 83%)",
      },
      {
        attr: "data-stole-right",
        originClass: "origin-[76%_41%]",
        clipPath: "polygon(74% 41%, 100% 41%, 100% 66%, 74% 66%)",
      },
    ],
  },
  bride: {
    archClassName:
      "h-[360px] w-[250px] sm:h-[415px] sm:w-[290px] lg:h-[475px] lg:w-[330px] xl:h-[515px] xl:w-[358px]",
    cutoutContainerClass:
      "aspect-[573/1116] h-[330px] sm:h-[385px] lg:h-[440px] xl:h-[480px]",
    shadowWidthClass: "w-44 sm:w-52",
    imageSizes: "(max-width: 640px) 190px, (max-width: 1024px) 230px, 275px",
    primaryClipPath:
      "polygon(0% 0%, 100% 0%, 100% 6%, 65% 6%, 72% 19%, 75.5% 38%, 76.8% 64.5%, 96% 71%, 100% 76%, 100% 100%, 0% 100%, 0% 72.5%, 7.5% 72%, 14.5% 68%, 18% 52%, 22.5% 32%, 0% 32%)",
    drapes: [
      {
        attr: "data-dupatta-right",
        originClass: "origin-[68%_12%]",
        clipPath:
          "polygon(62% 6%, 100% 6%, 100% 77%, 92% 77%, 72% 66%, 70% 38%, 67% 19%)",
      },
      {
        attr: "data-dupatta-left",
        originClass: "origin-[24%_32%]",
        clipPath: "polygon(0% 31%, 25% 31%, 19% 54%, 15% 73%, 0% 73%)",
      },
    ],
  },
};

export function CoupleSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const groomStageRef = useRef<HTMLDivElement | null>(null);
  const brideStageRef = useRef<HTMLDivElement | null>(null);
  const ornamentStageRef = useRef<HTMLDivElement | null>(null);

  const [groom, bride] = WEDDING_CONFIG.coupleProfiles;

  useEffect(() => {
    const root = sectionRef.current;
    const groomStage = groomStageRef.current;
    const brideStage = brideStageRef.current;
    const ornamentStage = ornamentStageRef.current;

    if (!root || !groomStage || !brideStage || !ornamentStage) return;

    const mm = gsap.matchMedia();

    // 1. Reduced Motion: Static full-opacity composition with zero motion
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(
        [
          "[data-couple-header]",
          "[data-groom-arch-reveal]",
          "[data-bride-arch-reveal]",
          "[data-groom-reveal]",
          "[data-bride-reveal]",
          "[data-groom-shadow]",
          "[data-bride-shadow]",
          "[data-ornament-reveal]",
          "[data-groom-text-item]",
          "[data-bride-text-item]",
        ],
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          clearProps: "transform",
        }
      );
    });

    // 2. Full Motion Choreography (Desktop vs Mobile responsive tuning)
    mm.add(
      {
        isDesktop:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile:
          "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as {
          isDesktop: boolean;
          isMobile: boolean;
        };

        // --- Layer 1: Background Cream Gradient & Mandala Parallax ---
        gsap.fromTo(
          "[data-couple-bg-layer]",
          { yPercent: -5, force3D: true },
          {
            yPercent: 5,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          }
        );

        // --- Section Header Entrance ---
        gsap.fromTo(
          "[data-couple-header]",
          { opacity: 0, y: 26, force3D: true },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );

        // --- Layer 2: Decorative Royal Gold Arches (Distinct Parallax Speed) ---
        const stagePairs: Array<{
          variant: CoupleVariant;
          trigger: HTMLElement;
          archYStart: number;
          archYEnd: number;
          charYStart: number;
          charYEnd: number;
          dirSign: number;
          textYStart: number;
          textYEnd: number;
        }> = [
          {
            variant: "groom",
            trigger: groomStage,
            archYStart: isDesktop ? 42 : 20,
            archYEnd: isDesktop ? -34 : -16,
            charYStart: isDesktop ? 46 : 24,
            charYEnd: isDesktop ? -22 : -12,
            dirSign: -1,
            textYStart: isDesktop ? 18 : 10,
            textYEnd: isDesktop ? -14 : -6,
          },
          {
            variant: "bride",
            trigger: brideStage,
            archYStart: isDesktop ? 50 : 20,
            archYEnd: isDesktop ? -38 : -16,
            charYStart: isDesktop ? 56 : 24,
            charYEnd: isDesktop ? -28 : -12,
            dirSign: 1,
            textYStart: isDesktop ? 22 : 10,
            textYEnd: isDesktop ? -16 : -6,
          },
        ];

        for (const cfg of stagePairs) {
          // Layer 2: Arch Parallax
          gsap.fromTo(
            `[data-${cfg.variant}-arch-parallax]`,
            {
              y: cfg.archYStart,
              x: isDesktop ? cfg.dirSign * 16 : 0,
              scale: isDesktop ? 0.92 : 0.95,
              force3D: true,
            },
            {
              y: cfg.archYEnd,
              x: isDesktop ? cfg.dirSign * -8 : 0,
              scale: isDesktop ? 1.04 : 1.02,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: cfg.trigger,
                start: "top 95%",
                end: "bottom 15%",
                scrub: 1.25,
              },
            }
          );

          // Layer 3: Character Zoom Parallax (Opposite Horizontal Depth)
          gsap.fromTo(
            `[data-${cfg.variant}-parallax]`,
            {
              scale: isDesktop ? 0.84 : 0.89,
              y: cfg.charYStart,
              x: isDesktop ? cfg.dirSign * 32 : cfg.dirSign * 8,
              force3D: true,
            },
            {
              scale: isDesktop ? 1.05 : 1.03,
              y: cfg.charYEnd,
              x: isDesktop ? cfg.dirSign * -14 : cfg.dirSign * -4,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: cfg.trigger,
                start: "top 94%",
                end: "bottom 14%",
                scrub: 1.05,
              },
            }
          );

          // Layer 5: Text & Family Details Parallax
          gsap.fromTo(
            `[data-${cfg.variant}-text-parallax]`,
            { y: cfg.textYStart, force3D: true },
            {
              y: cfg.textYEnd,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: cfg.trigger,
                start: "top 90%",
                end: "bottom 15%",
                scrub: 1.0,
              },
            }
          );
        }

        // --- Layer 4: Central Wedding Symbol (Scale, Opacity & Parallax) ---
        gsap.fromTo(
          "[data-ornament-parallax]",
          {
            scale: isDesktop ? 0.82 : 0.88,
            opacity: 0.25,
            y: isDesktop ? 34 : 16,
            force3D: true,
          },
          {
            scale: isDesktop ? 1.05 : 1.02,
            opacity: 1,
            y: isDesktop ? -26 : -10,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: ornamentStage,
              start: "top 92%",
              end: "bottom 18%",
              scrub: 1.15,
            },
          }
        );

        // =====================================================================
        // SEPARATE CHARACTER ENTRANCE TIMELINES (Groom & Bride)
        // =====================================================================
        const createCharacterRevealTimeline = (
          variant: CoupleVariant,
          trigger: HTMLElement,
          startOffset: number,
          horizontalStart: number
        ) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger,
              start: isDesktop ? "top 78%" : "top 82%",
              once: true,
            },
          });

          tl.fromTo(
            `[data-${variant}-arch-reveal]`,
            { opacity: 0, scale: 0.93, y: 18, force3D: true },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 1.1,
              ease: "power3.out",
              force3D: true,
            },
            startOffset
          )
            .fromTo(
              `[data-${variant}-reveal]`,
              {
                opacity: 0,
                y: 34,
                x: horizontalStart,
                scale: 0.93,
                force3D: true,
              },
              {
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1,
                duration: 1.25,
                ease: "power3.out",
                force3D: true,
              },
              startOffset + 0.14
            )
            .fromTo(
              `[data-${variant}-shadow]`,
              { opacity: 0, scaleX: 0.55, force3D: true },
              {
                opacity: 1,
                scaleX: 1,
                duration: 0.9,
                ease: "power2.out",
                force3D: true,
              },
              startOffset + 0.3
            )
            .fromTo(
              `[data-${variant}-text-item]`,
              { opacity: 0, y: 20, force3D: true },
              {
                opacity: 1,
                y: 0,
                duration: 0.85,
                stagger: 0.09,
                ease: "power2.out",
                force3D: true,
              },
              startOffset + 0.58
            );

          return tl;
        };

        // Separate Groom & Bride timelines
        createCharacterRevealTimeline(
          "groom",
          groomStage,
          0,
          isDesktop ? -20 : -10
        );
        createCharacterRevealTimeline(
          "bride",
          brideStage,
          isDesktop ? 0.16 : 0,
          isDesktop ? 20 : 10
        );

        // Central Emblem Reveal
        gsap.fromTo(
          "[data-ornament-reveal]",
          { opacity: 0, scale: 0.82, force3D: true },
          {
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: ornamentStage,
              start: "top 84%",
              once: true,
            },
          }
        );

        // =====================================================================
        // SUBTLE SERENE ROYAL FLOAT & STOLE / DUPATTA SILK BREEZE
        // =====================================================================
        gsap.to("[data-groom-float]", {
          y: -5,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          force3D: true,
        });

        gsap.to("[data-bride-float]", {
          y: -6,
          duration: 3.8,
          delay: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          force3D: true,
        });

        gsap.to("[data-stole-left]", {
          rotation: 1.1,
          skewY: 0.4,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          force3D: true,
        });

        gsap.to("[data-stole-right]", {
          rotation: -1.05,
          skewY: -0.35,
          duration: 3.9,
          delay: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          force3D: true,
        });

        gsap.to("[data-dupatta-right]", {
          rotation: -1.2,
          skewY: 0.4,
          duration: 4.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          force3D: true,
        });

        gsap.to("[data-dupatta-left]", {
          rotation: 1.1,
          skewY: -0.35,
          duration: 4.4,
          delay: 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          force3D: true,
        });
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="couple"
      className="bg-ivory-cream relative overflow-x-clip px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
    >
      {/* LAYER 1: Background Cream Gradient, Soft Sunlit Halo & Subtle Jali */}
      <div
        data-couple-bg-layer
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(ellipse 68% 54% at 50% 48%, rgba(232, 203, 131, 0.2) 0%, rgba(216, 30, 91, 0.04) 48%, transparent 78%)",
          }}
        />
        <div className="bg-royal-jali absolute inset-0 opacity-35" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.045]">
          <MandalaPattern className="h-[520px] w-[520px] sm:h-[740px] sm:w-[740px]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Title */}
        <div ref={headerRef} data-couple-header>
          <SectionHeader
            eyebrow="Dulha &amp; Dulhan"
            title="Meet the Couple"
            subtitle="Two hearts, two cherished families, stepping into forever amidst the royal splendour of Jaipur."
          />
        </div>

        {/* Multi-Layer Royal Couple Stage */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 xl:gap-10">
          {/* GROOM — JUGAL */}
          <CoupleCharacterColumn
            variant="groom"
            profile={groom}
            stageRef={groomStageRef}
          />

          {/* LAYER 4: CENTRAL WEDDING ORNAMENT */}
          <div
            ref={ornamentStageRef}
            className="flex justify-center py-2 lg:self-center lg:pb-24"
          >
            <div data-ornament-parallax className="will-change-transform">
              <div data-ornament-reveal className="will-change-transform">
                <CoupleUnionEmblem />
              </div>
            </div>
          </div>

          {/* BRIDE — AVNI */}
          <CoupleCharacterColumn
            variant="bride"
            profile={bride}
            stageRef={brideStageRef}
          />
        </div>
      </div>
    </section>
  );
}

function CoupleCharacterColumn({
  variant,
  profile,
  stageRef,
}: {
  variant: CoupleVariant;
  profile: CoupleProfile;
  stageRef: RefObject<HTMLDivElement | null>;
}) {
  const stageCfg = CHARACTER_STAGE_CONFIG[variant];

  const archParallaxProps = { [`data-${variant}-arch-parallax`]: true };
  const archRevealProps = { [`data-${variant}-arch-reveal`]: true };
  const charParallaxProps = { [`data-${variant}-parallax`]: true };
  const charRevealProps = { [`data-${variant}-reveal`]: true };
  const charFloatProps = { [`data-${variant}-float`]: true };
  const shadowProps = { [`data-${variant}-shadow`]: true };
  const textParallaxProps = { [`data-${variant}-text-parallax`]: true };
  const textItemProps = { [`data-${variant}-text-item`]: true };

  return (
    <div ref={stageRef} className="flex flex-col items-center">
      {/* Layered Visual Stage: Gold Arch (Layer 2) + Full-Body Cutout (Layer 3) */}
      <div className="relative flex h-[385px] w-full max-w-[340px] items-end justify-center sm:h-[445px] sm:max-w-[380px] lg:h-[510px] lg:max-w-[400px] xl:h-[550px]">
        {/* Layer 2: Decorative Royal Gold Arch */}
        <div
          {...archParallaxProps}
          className="pointer-events-none absolute inset-x-0 bottom-2 z-0 flex justify-center will-change-transform"
        >
          <div {...archRevealProps} className="will-change-transform">
            <RoyalCoupleArch
              variant={variant}
              className={stageCfg.archClassName}
            />
          </div>
        </div>

        {/* Layer 3: Full-Body Transparent Cutout */}
        <div
          {...charParallaxProps}
          className="relative z-10 flex flex-col items-center will-change-transform"
        >
          <div {...charRevealProps} className="will-change-transform">
            <div
              {...charFloatProps}
              className={cn(
                "relative will-change-transform",
                stageCfg.cutoutContainerClass
              )}
            >
              {/* Subtle Floating Stole / Dupatta Breeze Layers */}
              {stageCfg.drapes.map((drape) => {
                const drapeAttr = { [drape.attr]: true };
                return (
                  <div
                    key={drape.attr}
                    {...drapeAttr}
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 z-[1] will-change-transform",
                      drape.originClass
                    )}
                    style={{ clipPath: drape.clipPath }}
                  >
                    <Image
                      src={profile.imageSrc}
                      alt=""
                      fill
                      loading="eager"
                      sizes={stageCfg.imageSizes}
                      className="object-contain drop-shadow-[0_14px_24px_rgba(54,9,24,0.16)]"
                    />
                  </div>
                );
              })}

              {/* Primary Crisp Transparent Cutout */}
              <div
                className="relative z-[2] h-full w-full"
                style={{ clipPath: stageCfg.primaryClipPath }}
              >
                <Image
                  src={profile.imageSrc}
                  alt={profile.imageAlt}
                  fill
                  loading="eager"
                  sizes={stageCfg.imageSizes}
                  className="object-contain drop-shadow-[0_18px_28px_rgba(54,9,24,0.18)]"
                />
              </div>
            </div>
          </div>

          {/* Soft Grounded Floor Shadow */}
          <div
            {...shadowProps}
            aria-hidden="true"
            className={cn(
              "-mt-2 h-3.5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(54,9,24,0.24)_0%,rgba(140,18,56,0.08)_48%,transparent_76%)]",
              stageCfg.shadowWidthClass
            )}
          />
        </div>
      </div>

      {/* Layer 5: Name & Family Details (Below Cutout, Zero Overlap) */}
      <div
        {...textParallaxProps}
        className="mt-5 text-center will-change-transform"
      >
        <div className="flex flex-col items-center px-2">
          <p
            {...textItemProps}
            className="font-[family-name:var(--font-display-royal)] text-xs font-semibold tracking-[0.28em] text-[#9b1641] uppercase"
          >
            {profile.role}
          </p>
          <h3
            {...textItemProps}
            className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#360918] sm:text-4xl"
          >
            {profile.name}
          </h3>
          <div
            {...textItemProps}
            aria-hidden="true"
            className="my-2.5 h-px w-16 bg-gradient-to-r from-transparent via-[#c6963a]/75 to-transparent"
          />
          <p
            {...textItemProps}
            className="text-xs font-medium text-[#7f1030] sm:text-sm"
          >
            {profile.lineage}
          </p>
          <p
            {...textItemProps}
            className="mt-2.5 max-w-xs text-xs leading-relaxed text-[#6b3946] sm:text-sm"
          >
            {profile.note}
          </p>
        </div>
      </div>
    </div>
  );
}
