"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./baraat.css";
import { GroomOnHorse } from "./GroomOnHorse";
import { BandMember, DholPlayer } from "./DholAndBand";
import {
  CelebratingGuest,
  FemaleDancer,
  MaleDancer,
  UmbrellaBearer,
} from "./DancersAndGuests";

const TRACK_WIDTH = 2480;

const COURTYARD_PETALS = [
  { left: "6%", size: 10, duration: "11s", delay: "-1s", color: "#d81e5b" },
  { left: "15%", size: 8, duration: "13s", delay: "-5s", color: "#e59a28" },
  { left: "26%", size: 11, duration: "12s", delay: "-3s", color: "#e97b9c" },
  { left: "38%", size: 9, duration: "14s", delay: "-8s", color: "#d81e5b" },
  { left: "49%", size: 10, duration: "11.5s", delay: "-2s", color: "#e59a28" },
  { left: "61%", size: 8, duration: "13.5s", delay: "-6s", color: "#e97b9c" },
  { left: "73%", size: 11, duration: "12.5s", delay: "-4s", color: "#d81e5b" },
  { left: "84%", size: 9, duration: "14.5s", delay: "-9s", color: "#e59a28" },
  { left: "93%", size: 10, duration: "12s", delay: "-7s", color: "#e97b9c" },
] as const;

function BaraatCastTrack({ trackKey }: { trackKey: string }) {
  return (
    <div
      key={trackKey}
      className="relative h-[232px] w-[2480px] shrink-0 select-none"
      aria-hidden={trackKey === "clone"}
    >
      {/* CLUSTER 1: Vanguard Chhatri & Brass Band (staggered depth) */}
      <div
        data-baraat-actor
        data-drift-x="10"
        data-drift-dur="7.2"
        data-drift-delay="0"
        className="absolute bottom-[12px] left-[24px] z-20 h-[200px]"
      >
        <UmbrellaBearer variant="crimson" strideDuration={1.68} phaseDelay={0} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="-12"
        data-drift-dur="8.4"
        data-drift-delay="1.1"
        className="absolute bottom-[19px] left-[158px] z-10 h-[172px]"
      >
        <BandMember instrument="trumpet" strideDuration={1.48} phaseDelay={-0.15} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="12"
        data-drift-dur="6.7"
        data-drift-delay="0.5"
        className="absolute bottom-[9px] left-[278px] z-20 h-[180px]"
      >
        <BandMember instrument="cymbal" strideDuration={1.34} phaseDelay={-0.4} />
      </div>

      {/* CLUSTER 2: Dhol & Bhangra Circle */}
      <div
        data-baraat-actor
        data-drift-x="14"
        data-drift-dur="7.9"
        data-drift-delay="0.8"
        className="absolute bottom-[11px] left-[495px] z-20 h-[186px]"
      >
        <DholPlayer variant="ustad" beatDuration={1.06} phaseDelay={0} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="-11"
        data-drift-dur="6.3"
        data-drift-delay="1.7"
        className="absolute bottom-[20px] left-[620px] z-10 h-[170px]"
      >
        <DholPlayer variant="youth" beatDuration={1.22} phaseDelay={-0.46} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="-16"
        data-drift-dur="5.8"
        data-drift-delay="0.3"
        className="absolute bottom-[9px] left-[768px] z-30 h-[186px]"
      >
        <MaleDancer pose="bhangra" duration={1.18} phaseDelay={-0.2} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="13"
        data-drift-dur="7.4"
        data-drift-delay="1.4"
        className="absolute bottom-[16px] left-[898px] z-20 h-[174px]"
      >
        <FemaleDancer pose="dupatta-twirl" duration={1.52} phaseDelay={-0.6} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="-12"
        data-drift-dur="8.8"
        data-drift-delay="2.1"
        className="absolute bottom-[12px] left-[1015px] z-20 h-[176px]"
      >
        <CelebratingGuest variant="cheering" duration={1.35} phaseDelay={-0.9} />
      </div>

      {/* CLUSTER 3: Prominent Royal Centerpiece — Groom Jugal on White Ghodi */}
      <div
        data-baraat-actor
        data-drift-x="8"
        data-drift-dur="9.6"
        data-drift-delay="0.4"
        className="absolute bottom-[7px] left-[1210px] z-30 h-[218px]"
      >
        <GroomOnHorse />
      </div>

      <div
        data-baraat-actor
        data-drift-x="11"
        data-drift-dur="7.6"
        data-drift-delay="1.9"
        className="absolute bottom-[18px] left-[1445px] z-10 h-[198px]"
      >
        <UmbrellaBearer variant="ivory" strideDuration={1.7} phaseDelay={-0.55} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="-13"
        data-drift-dur="6.9"
        data-drift-delay="0.7"
        className="absolute bottom-[11px] left-[1585px] z-20 h-[178px]"
      >
        <CelebratingGuest variant="clapping" duration={1.42} phaseDelay={-0.18} />
      </div>

      {/* CLUSTER 4: Rear Family Celebration & Dance Group */}
      <div
        data-baraat-actor
        data-drift-x="15"
        data-drift-dur="6.5"
        data-drift-delay="1.2"
        className="absolute bottom-[10px] left-[1790px] z-20 h-[178px]"
      >
        <FemaleDancer pose="garba-clap" duration={1.38} phaseDelay={-0.32} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="-14"
        data-drift-dur="7.1"
        data-drift-delay="2.4"
        className="absolute bottom-[18px] left-[1925px] z-10 h-[172px]"
      >
        <MaleDancer pose="rumal" duration={1.28} phaseDelay={-0.75} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="12"
        data-drift-dur="8.2"
        data-drift-delay="0.9"
        className="absolute bottom-[11px] left-[2075px] z-20 h-[174px]"
      >
        <CelebratingGuest variant="saree-guest" duration={1.54} phaseDelay={-0.45} />
      </div>

      <div
        data-baraat-actor
        data-drift-x="-10"
        data-drift-dur="7.7"
        data-drift-delay="1.6"
        className="absolute bottom-[15px] left-[2225px] z-20 h-[176px]"
      >
        <CelebratingGuest variant="clapping" duration={1.48} phaseDelay={-0.95} />
      </div>
    </div>
  );
}

/**
 * Humanized Royal Baraat Procession traveling continuously from RIGHT to LEFT.
 * Combines GSAP base traversal, independent per-character micro-surge GSAP timelines
 * for organic cluster spacing, multi-joint CSS limb/fabric animations, and
 * IntersectionObserver viewport pausing.
 */
export function BaraatProcession() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      stage.classList.add("baraat-paused");
      return;
    }

    const activeTweens: gsap.core.Tween[] = [];

    const conveyorTween = gsap.fromTo(
      track,
      { x: 0 },
      {
        x: -TRACK_WIDTH,
        duration: 40,
        ease: "none",
        repeat: -1,
      }
    );
    conveyorTween.progress(0.32);
    activeTweens.push(conveyorTween);

    // Subtle independent horizontal speed variation per character so spacing breathes organically
    const actorEls = track.querySelectorAll<HTMLElement>("[data-baraat-actor]");
    actorEls.forEach((actor) => {
      const driftX = Number(actor.dataset.driftX || 10);
      const dur = Number(actor.dataset.driftDur || 7);
      const delay = Number(actor.dataset.driftDelay || 0);
      const driftTween = gsap.to(actor, {
        x: driftX,
        duration: dur,
        delay,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
      activeTweens.push(driftTween);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          stage.classList.remove("baraat-paused");
          activeTweens.forEach((t) => t.play());
        } else {
          stage.classList.add("baraat-paused");
          activeTweens.forEach((t) => t.pause());
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(stage);

    gsap.registerPlugin(ScrollTrigger);
    let resetTimer: number | null = null;
    const velocityTrigger = ScrollTrigger.create({
      trigger: stage,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const speedBoost = Math.min(2.4, 1 + Math.abs(self.getVelocity()) / 1200);
        gsap.to(conveyorTween, {
          timeScale: speedBoost,
          duration: 0.25,
          overwrite: true,
        });
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          gsap.to(conveyorTween, {
            timeScale: 1,
            duration: 0.85,
            ease: "power2.out",
          });
        }, 140);
      },
    });

    return () => {
      if (resetTimer) window.clearTimeout(resetTimer);
      velocityTrigger.kill();
      observer.disconnect();
      activeTweens.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={stageRef}
      aria-label="Animated Royal Baraat Procession of Jugal"
      className="baraat-stage relative overflow-hidden border-y border-[#c6963a]/40 bg-gradient-to-b from-[#fdf9f3] via-[#faf0df] to-[#f1e0c4]"
    >
      {/* Subtle Heritage Palace Arch Relief Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-3 h-32 w-full opacity-[0.15] sm:h-44"
        fill="none"
      >
        <path
          d="M0 160 L0 120 Q80 86 160 120 L160 160 M160 160 L160 120 Q240 86 320 120 L320 160 M320 160 L320 120 Q400 86 480 120 L480 160 M480 160 L480 120 Q560 86 640 120 L640 160 M640 160 L640 105 Q720 48 800 105 L800 160 M800 160 L800 120 Q880 86 960 120 L960 160 M960 160 L960 120 Q1040 86 1120 120 L1120 160 M1120 160 L1120 120 Q1200 86 1280 120 L1280 160 M1280 160 L1280 120 Q1360 86 1440 120 L1440 160"
          stroke="#9e6d1c"
          strokeWidth="1.8"
          fill="#d9b77c"
          fillOpacity="0.22"
        />
      </svg>

      {/* Warm Courtyard Ground Perspective Band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-3 h-10 bg-gradient-to-t from-[#dfcaa7]/55 to-transparent"
      />

      {/* Subtle Drifting Rose & Marigold Petals */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {COURTYARD_PETALS.map((petal, idx) => (
          <span
            key={idx}
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.25,
              backgroundColor: petal.color,
              animation: `baraatPetalFloat ${petal.duration} linear ${petal.delay} infinite`,
            }}
            className="absolute -top-4 rounded-[65%_35%_60%_40%] opacity-0"
          />
        ))}
      </div>

      {/* Editorial Baraat Header Ribbon */}
      <div className="relative z-10 flex items-center justify-center pt-4 pb-1 text-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c6963a]/40 bg-[#fffcf7]/88 px-4 py-1 shadow-xs backdrop-blur-xs">
          <span className="h-1.5 w-1.5 rotate-45 bg-[#d81e5b]" aria-hidden="true" />
          <span className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.26em] text-[#7f1030] uppercase sm:text-[11px]">
            Royal Baraat Procession &bull; 28 February 2027
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#d81e5b]" aria-hidden="true" />
        </div>
      </div>

      {/* Procession Stage Viewport */}
      <div className="relative h-[188px] w-full overflow-hidden sm:h-[218px] lg:h-[240px]">
        <div className="absolute bottom-0 left-0 w-[132%] origin-bottom-left scale-[0.76] sm:w-[112%] sm:scale-[0.9] lg:w-full lg:scale-100">
          <div ref={trackRef} className="flex w-[4960px] will-change-transform">
            <BaraatCastTrack trackKey="primary" />
            <BaraatCastTrack trackKey="clone" />
          </div>
        </div>

        {/* Soft Ivory Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f6e8d4] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f6e8d4] to-transparent sm:w-20"
        />
      </div>

      {/* Royal Sandstone Promenade Ground Border transitioning into Twilight Sanctum */}
      <div
        aria-hidden="true"
        className="relative z-10 h-4 w-full border-t border-[#c6963a]/55 bg-gradient-to-b from-[#6e0f2d] via-[#4b091e] to-[#41071a]"
      >
        <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#fae4a6]/80 to-transparent" />
      </div>
    </section>
  );
}
