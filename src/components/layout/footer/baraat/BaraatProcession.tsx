"use client";

import { useEffect, useRef } from "react";
import "./baraat.css";
import { GroomOnHorse } from "./GroomOnHorse";
import { BridePalkiDoli } from "./BridePalkiDoli";
import {
  ProcessionEscort,
  ShehnaiPlayer,
  TutariPlayer,
} from "./TutariAndShehnaiBand";
import { UmbrellaBearer } from "./DancersAndGuests";

function BaraatCastTrack({ trackKey }: { trackKey: string }) {
  return (
    <div
      key={trackKey}
      className="relative h-[232px] w-[1860px] shrink-0 select-none"
      aria-hidden={trackKey === "clone"}
    >
      {/* 1. Leading Musicians (Curved Tutari Brass Horn + Shehnai) */}
      <div className="absolute bottom-[10px] left-[20px] z-20 h-[182px]">
        <TutariPlayer
          turban="#e66a1c"
          jacket="#1e498a"
          strideDuration={1.1}
          phaseDelay={0}
        />
      </div>

      <div className="absolute bottom-[12px] left-[132px] z-10 h-[178px]">
        <ShehnaiPlayer
          turban="#e66a1c"
          jacket="#f07822"
          strideDuration={1.08}
          phaseDelay={-0.3}
        />
      </div>

      {/* 2. Groom Jugal on Decorated White Stallion + Ceremonial Chhatri Parasol */}
      <div className="absolute bottom-[8px] left-[250px] z-30 h-[212px]">
        <GroomOnHorse />
      </div>

      <div className="absolute bottom-[14px] left-[430px] z-10 h-[204px]">
        <UmbrellaBearer variant="crimson" strideDuration={1.1} phaseDelay={-0.2} />
      </div>

      {/* 3. Bride Avni in Saffron-Gold Domed Palanquin (Palki) Carried by 4 Bearers */}
      <div className="absolute bottom-[8px] left-[545px] z-30 h-[222px]">
        <BridePalkiDoli />
      </div>

      {/* 4. Trailing Royal Musicians (Tutari with Waist Drum + Shehnai Trio + Trailing Sash) */}
      <div className="absolute bottom-[10px] left-[970px] z-20 h-[182px]">
        <TutariPlayer
          turban="#1a746c"
          jacket="#1e498a"
          hasDrum
          strideDuration={1.1}
          phaseDelay={-0.45}
        />
      </div>

      <div className="absolute bottom-[14px] left-[1105px] z-10 h-[178px]">
        <ShehnaiPlayer
          turban="#d93872"
          jacket="#f07822"
          strideDuration={1.08}
          phaseDelay={-0.18}
        />
      </div>

      <div className="absolute bottom-[10px] left-[1240px] z-20 h-[180px]">
        <ShehnaiPlayer
          turban="#d93872"
          jacket="#3c8cc9"
          strideDuration={1.12}
          phaseDelay={-0.54}
        />
      </div>

      <div className="absolute bottom-[14px] left-[1375px] z-10 h-[178px]">
        <ShehnaiPlayer
          turban="#5ba4d6"
          jacket="#f5ead9"
          strideDuration={1.1}
          phaseDelay={-0.28}
        />
      </div>

      <div className="absolute bottom-[10px] left-[1515px] z-20 h-[180px]">
        <ShehnaiPlayer
          turban="#d93872"
          jacket="#f5ead9"
          hasTrailingSash
          strideDuration={1.1}
          phaseDelay={-0.65}
        />
      </div>

      {/* 5. Rear Escort in Royal-Blue Turban & Bright Orange Bandi Vest */}
      <div className="absolute bottom-[10px] left-[1685px] z-20 h-[180px]">
        <ProcessionEscort strideDuration={1.1} phaseDelay={-0.38} />
      </div>
    </div>
  );
}

/**
 * Continuous Royal Baraat & Doli Procession marching smoothly from RIGHT to LEFT
 * across a clean studio floor: leading Tutari & Shehnai musicians, Groom Jugal
 * on white stallion beneath a Chhatri parasol, Bride Avni in a saffron-gold
 * domed Palki carried by four bearers, and trailing band with escort.
 */
export function BaraatProcession() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      stage.classList.add("baraat-paused");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          stage.classList.remove("baraat-paused");
        } else {
          stage.classList.add("baraat-paused");
        }
      },
      { rootMargin: "120px 0px", threshold: 0 }
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={stageRef}
      aria-label="Animated Royal Baraat & Doli Procession of Jugal & Avni"
      className="baraat-stage relative overflow-hidden border-y border-[#c6963a]/40 bg-gradient-to-b from-[#ffffff] via-[#faf9f7] to-[#ece9e4]"
    >
      {/* Subtle Clean Studio Floor Horizon Shading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 h-12 bg-gradient-to-t from-[#dcd8d1]/60 to-transparent"
      />

      {/* Editorial Baraat Header Ribbon */}
      <div className="relative z-10 flex items-center justify-center pt-4 pb-1 text-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c6963a]/40 bg-[#fffcf7]/92 px-4 py-1 shadow-xs backdrop-blur-xs">
          <span className="h-1.5 w-1.5 rotate-45 bg-[#d81e5b]" aria-hidden="true" />
          <span className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.26em] text-[#7f1030] uppercase sm:text-[11px]">
            Royal Baraat &amp; Doli Procession &bull; 28 February 2027
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#d81e5b]" aria-hidden="true" />
        </div>
      </div>

      {/* Continuous Procession Stage Viewport */}
      <div className="relative h-[188px] w-full overflow-hidden sm:h-[218px] lg:h-[240px]">
        <div className="absolute bottom-0 left-0 w-[132%] origin-bottom-left scale-[0.76] sm:w-[112%] sm:scale-[0.9] lg:w-full lg:scale-100">
          <div className="baraat-track-conveyor flex w-[3720px]">
            <BaraatCastTrack trackKey="primary" />
            <BaraatCastTrack trackKey="clone" />
          </div>
        </div>

        {/* Soft Studio Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f8f7f4] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f8f7f4] to-transparent sm:w-20"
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
