"use client";

import { useCallback, useRef, useState } from "react";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import { EngagementCanvas3D } from "./engagement3d/EngagementCanvas3D";
import { EngagementInvitationCard } from "./engagement3d/EngagementInvitationCard";
import type { CelebrationChapter } from "../types";

type EngagementAct = 0 | 1 | 2 | 3 | 4;

const ACT_LABELS: Record<EngagementAct, string> = {
  0: "Act I • Courtyard Arrival",
  1: "Act II • Jugal Places the Ring",
  2: "Act III • Avni Places the Ring",
  3: "Act IV • Blessings & Rose Petals",
  4: "",
};

function resolveAct(t: number): EngagementAct {
  if (t < 3.0) return 0;
  if (t < 7.0) return 1;
  if (t < 11.0) return 2;
  if (t < 13.4) return 3;
  return 4;
}

export function SceneEngagement({ chapter }: { chapter: CelebrationChapter }) {
  const timeRef = useRef(0);
  const dirtyTickRef = useRef(0);
  const actRef = useRef<EngagementAct>(0);
  const [act, setAct] = useState<EngagementAct>(0);

  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const card = stage.querySelector("[data-story-card='engagement']");
    const clockProxy = { t: 0 };

    const syncClock = () => {
      timeRef.current = clockProxy.t;
      dirtyTickRef.current += 1;
      const nextAct = resolveAct(clockProxy.t);
      if (nextAct !== actRef.current) {
        actRef.current = nextAct;
        setAct(nextAct);
      }
    };

    // Reset all state to t=0 at timeline start (including on Replay)
    tl.set(clockProxy, { t: 0, onUpdate: syncClock })
      .set(card, { y: 42, scale: 0.94, opacity: 0, pointerEvents: "none" });

    // Drive the full 16-second deterministic 3D ring exchange choreography
    tl.to(clockProxy, {
      t: 16,
      duration: 16,
      ease: "none",
      onUpdate: syncClock,
    });

    // 13.4s - 15.5s: Upright ivory invitation rises gently, settling still by 16s
    tl.to(
      card,
      {
        y: 0,
        scale: 1,
        opacity: 1,
        pointerEvents: "auto",
        duration: 2.0,
        ease: "power2.out",
      },
      13.4
    );
  }, []);

  const actLabel = ACT_LABELS[act];

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[600px] sm:min-h-[560px] lg:min-h-[620px] xl:min-h-[650px]"
      hideDefaultDecor
    >
      {/* Real-time Stylized PBR 3D Courtyard, Dusk Sky, Bloom & Continuous Skinned Couple */}
      <EngagementCanvas3D
        timeRef={timeRef}
        dirtyTickRef={dirtyTickRef}
        className="absolute inset-0 h-full w-full"
      />

      {/* Subtle Filmic Royal Framing Vignette & Antique-Gold Corner Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_90px_rgba(45,6,18,0.34)]"
      />
      <RoyalCornerOrnament className="pointer-events-none absolute top-2.5 left-2.5 z-10 h-9 w-9 opacity-65 sm:h-11 sm:w-11" />
      <RoyalCornerOrnament
        flipX
        className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-9 w-9 opacity-65 sm:h-11 sm:w-11"
      />
      <RoyalCornerOrnament
        flipY
        className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-9 w-9 opacity-65 sm:h-11 sm:w-11"
      />
      <RoyalCornerOrnament
        flipX
        flipY
        className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 h-9 w-9 opacity-65 sm:h-11 sm:w-11"
      />

      {/* Live Act Caption Pill (fades cleanly when invitation card appears) */}
      <div
        aria-live="off"
        className={`pointer-events-none absolute top-4 left-4 z-20 transition-opacity duration-500 sm:top-5 sm:left-5 ${
          actLabel ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e8cb83]/55 bg-[#2f0512]/72 px-3.5 py-1.5 font-[family-name:var(--font-display-royal)] text-[10px] font-semibold tracking-[0.22em] text-[#fae5aa] uppercase shadow-md backdrop-blur-md sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e8cb83]" />
          {actLabel || ACT_LABELS[3]}
        </span>
      </div>

      {/* Live Selectable HTML Invitation Card rising in final 13.4-16s beat */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-3 sm:bottom-5 sm:px-6">
        <div
          data-story-card="engagement"
          className="w-full max-w-[325px] sm:max-w-[350px]"
        >
          <EngagementInvitationCard event={chapter.event} />
        </div>
      </div>
    </CelebrationStage>
  );
}
