"use client";

import { useCallback, useRef } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import { EngagementCanvas3D } from "./engagement3d/EngagementCanvas3D";
import { EngagementInvitationCard } from "./engagement3d/EngagementInvitationCard";
import type { CelebrationChapter } from "../types";

export function SceneEngagement({ chapter }: { chapter: CelebrationChapter }) {
  const timeRef = useRef(0);
  const dirtyTickRef = useRef(0);

  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const card = stage.querySelector("[data-story-card='engagement']");
    const clockProxy = { t: 0 };

    const syncClock = () => {
      timeRef.current = clockProxy.t;
      dirtyTickRef.current += 1;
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

    // 13.4s - 15.5s: Upright ivory invitation rises gently between the couple
    // (or cleanly below them on mobile portrait), settling still by 16s.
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

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[600px] sm:min-h-[540px] lg:min-h-[560px]"
      hideDefaultDecor
    >
      {/* Real-time Stylized PBR 3D Courtyard & Continuous Skinned Couple */}
      <EngagementCanvas3D
        timeRef={timeRef}
        dirtyTickRef={dirtyTickRef}
        className="absolute inset-0 h-full w-full"
      />

      {/* Live Selectable HTML Invitation Card rising in final 13.4-16s beat */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-3 sm:bottom-5 sm:px-6">
        <div
          data-story-card="engagement"
          className="w-full max-w-[325px] sm:max-w-[340px]"
        >
          <EngagementInvitationCard event={chapter.event} />
        </div>
      </div>
    </CelebrationStage>
  );
}
