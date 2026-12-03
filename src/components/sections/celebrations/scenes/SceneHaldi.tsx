"use client";

import { useCallback } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import {
  RiggedBride,
  RiggedGroom,
  RiggedGuest,
} from "../CharacterRigPrimitives";
import { ScenePetals } from "../ScenePetals";
import { StoryCardVessel } from "../StoryCardFrames";
import type { CelebrationChapter } from "../types";

export function SceneHaldi({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const groom = stage.querySelector("[data-actor='hal-groom']");
    const bride = stage.querySelector("[data-actor='hal-bride']");
    const elderL = stage.querySelector("[data-actor='hal-elder-l']");
    const elderR = stage.querySelector("[data-actor='hal-elder-r']");
    const elderArmL = stage.querySelector("[data-actor='hal-elder-l'] [data-rig='arm-near']");
    const elderArmR = stage.querySelector("[data-actor='hal-elder-r'] [data-rig='arm-near']");
    const trayBearer = stage.querySelector("[data-actor='hal-tray-bearer']");
    const card = stage.querySelector("[data-story-card='haldi']");

    tl.set([groom, bride], { y: 20, opacity: 0 })
      .set(elderL, { x: -130, opacity: 0 })
      .set(elderR, { x: 130, opacity: 0 })
      .set(trayBearer, { x: -120, opacity: 0 })
      .set(card, { y: 36, scale: 0.86, opacity: 0 });

    // 1. Jugal & Avni enter turmeric courtyard
    tl.to([groom, bride], {
      y: 0,
      opacity: 1,
      stagger: 0.15,
      duration: 0.85,
      ease: "power2.out",
    })
      // 2. Family members enter individually carrying haldi thalis
      .to(elderL, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out" }, "-=0.35")
      .to(elderR, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out" }, "<+0.15")
      // 3. Natural hand gesture applying haldi to Jugal & Avni
      .to(elderArmL, { rotation: -24, duration: 0.55, yoyo: true, repeat: 1, ease: "sine.inOut" })
      .to(elderArmR, { rotation: 24, duration: 0.55, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<+0.15")
      // 4. Family member steps forward presenting the decorated golden tray with Haldi card
      .to(trayBearer, { x: 0, opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.25")
      .to(
        card,
        { y: 0, scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.35)" },
        "-=0.4"
      );
  }, []);

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[460px] sm:min-h-[485px] lg:min-h-[505px]"
    >
      <ScenePetals theme="marigold" />

      {/* Marigold Garlands Canopy */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 58"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 w-full"
      >
        <path
          d="M0 10 Q200 48 400 12 Q600 48 800 12 Q1000 48 1200 10"
          fill="none"
          stroke="#f39c12"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="2 12"
        />
        <path
          d="M0 14 Q200 52 400 16 Q600 52 800 16 Q1000 52 1200 14"
          fill="none"
          stroke="#f7b731"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="2 16"
        />
      </svg>

      <div className="relative z-10 mx-auto flex min-h-[460px] max-w-6xl flex-col justify-between px-3 pt-8 pb-6 sm:min-h-[485px] sm:px-6 lg:min-h-[505px]">
        {/* Upper Ceremony: Family Applying Haldi to Jugal & Avni */}
        <div className="relative z-10 flex items-end justify-center gap-0 sm:gap-3">
          <div className="flex items-end">
            <div className="h-[135px] sm:h-[164px]">
              <RiggedGuest
                prefix="hal-el"
                gender="female"
                facing="right"
                action="resting"
                attire="saffron"
                elder
                roleAttr="hal-elder-l"
              />
            </div>
            <div className="-ml-2 h-[155px] sm:h-[188px]">
              <RiggedGroom
                prefix="hal-jg"
                facing="left"
                haldiCheek
                expression="laugh"
                roleAttr="hal-groom"
              />
            </div>
          </div>

          <div className="flex items-end">
            <div className="-mr-2 h-[152px] sm:h-[185px]">
              <RiggedBride
                prefix="hal-av"
                facing="right"
                haldiCheek
                expression="laugh"
                roleAttr="hal-bride"
              />
            </div>
            <div className="h-[135px] sm:h-[164px]">
              <RiggedGuest
                prefix="hal-er"
                gender="male"
                facing="left"
                action="resting"
                attire="saffron"
                beard="silver-mustache"
                elder
                roleAttr="hal-elder-r"
              />
            </div>
          </div>
        </div>

        {/* Lower Foreground: Family Member Presenting the Golden Ceremonial Tray */}
        <div className="relative z-20 mx-auto mt-2 flex w-full max-w-xl flex-col items-center justify-center gap-2 sm:flex-row sm:items-end">
          <div className="h-[125px] shrink-0 sm:h-[148px]">
            <RiggedGuest
              prefix="hal-tb"
              gender="female"
              facing="right"
              action="carrying"
              attire="crimson"
              roleAttr="hal-tray-bearer"
            />
          </div>
          <div data-story-card="haldi" className="relative z-30 w-full max-w-[375px]">
            <StoryCardVessel
              event={chapter.event}
              styleVariant={chapter.meta.presentationStyle}
            />
          </div>
        </div>
      </div>
    </CelebrationStage>
  );
}
