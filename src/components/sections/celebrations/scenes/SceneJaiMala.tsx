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

export function SceneJaiMala({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const groom = stage.querySelector("[data-actor='jm-groom']");
    const bride = stage.querySelector("[data-actor='jm-bride']");
    const bearerL = stage.querySelector("[data-actor='jm-bearer-l']");
    const bearerR = stage.querySelector("[data-actor='jm-bearer-r']");
    const garlandCouple = stage.querySelector("[data-prop='jm-garlands']");
    const floralCard = stage.querySelector("[data-story-card='jaimala']");

    const groomArm = stage.querySelector("[data-actor='jm-groom'] [data-rig='arm-near']");
    const groomForearm = stage.querySelector("[data-actor='jm-groom'] [data-rig='forearm-near']");
    const brideArm = stage.querySelector("[data-actor='jm-bride'] [data-rig='arm-near']");
    const brideForearm = stage.querySelector("[data-actor='jm-bride'] [data-rig='forearm-near']");

    tl.set(groom, { x: -160, opacity: 0 })
      .set(bride, { x: 160, opacity: 0 })
      .set(bearerL, { x: -120, opacity: 0 })
      .set(bearerR, { x: 120, opacity: 0 })
      .set(garlandCouple, { y: -14, scale: 0.65, opacity: 0 })
      .set(floralCard, { scale: 0.84, opacity: 0 });

    // 1. Groom & Bride enter from opposite sides and face each other
    tl.to(groom, { x: 0, opacity: 1, duration: 1.15, ease: "power2.out" })
      .to(bride, { x: 0, opacity: 1, duration: 1.15, ease: "power2.out" }, "<+0.1")
      // 2. Two family members bring flower garlands
      .to(bearerL, { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.45")
      .to(bearerR, { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "<+0.12")
      // 3. Bride raises arms to place garland around Groom, then Groom places garland around Bride
      .to(brideArm, { rotation: -38, duration: 0.55, ease: "power2.inOut" })
      .to(brideForearm, { rotation: -22, duration: 0.55, ease: "power2.inOut" }, "<")
      .to(groomArm, { rotation: 38, duration: 0.55, ease: "power2.inOut" }, "<+0.25")
      .to(groomForearm, { rotation: 22, duration: 0.55, ease: "power2.inOut" }, "<")
      .to(garlandCouple, { y: 0, scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.6)" }, "-=0.2")
      // Relax arms into joyful poise
      .to([brideArm, brideForearm, groomArm, groomForearm], {
        rotation: 0,
        duration: 0.6,
        ease: "power2.out",
      })
      // 4. Floral invitation frame blooms behind/above the couple while keeping couple as central focus
      .to(floralCard, { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.3)" }, "-=0.25");
  }, []);

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[470px] sm:min-h-[495px] lg:min-h-[515px]"
    >
      <ScenePetals theme="rose" />

      <div className="relative z-10 mx-auto flex min-h-[470px] max-w-6xl flex-col justify-between px-3 pt-4 pb-6 sm:min-h-[495px] sm:px-6 lg:min-h-[515px]">
        {/* Floral Invitation Frame Blooming Behind/Above Central Couple */}
        <div
          data-story-card="jaimala"
          className="relative z-10 mx-auto w-full max-w-[385px]"
        >
          <StoryCardVessel
            event={chapter.event}
            styleVariant={chapter.meta.presentationStyle}
          />
        </div>

        {/* Centerpiece Stage: Couple Exchanging Garlands Flanked by Family Garland Bearers */}
        <div className="relative z-20 mx-auto mt-3 flex w-full max-w-3xl items-end justify-center gap-1 sm:gap-4">
          <div className="hidden h-[145px] sm:block sm:h-[170px]">
            <RiggedGuest
              prefix="jm-bl"
              gender="female"
              facing="right"
              action="clapping"
              attire="saffron"
              roleAttr="jm-bearer-l"
            />
          </div>

          <div className="relative flex items-end justify-center gap-3 sm:gap-6">
            <div className="h-[175px] sm:h-[208px]">
              <RiggedGroom
                prefix="jm-jg"
                facing="right"
                expression="laugh"
                roleAttr="jm-groom"
              />
            </div>

            {/* Varmala Garlands Emblem */}
            <div
              data-prop="jm-garlands"
              aria-hidden="true"
              className="pointer-events-none mb-20 flex flex-col items-center"
            >
              <svg viewBox="0 0 76 48" className="h-11 w-16 drop-shadow-xs">
                <path
                  d="M10 10 Q24 40 38 10"
                  fill="none"
                  stroke="#d81e5b"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="1 7"
                />
                <path
                  d="M38 10 Q52 40 66 10"
                  fill="none"
                  stroke="#f39c12"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="1 7"
                />
              </svg>
            </div>

            <div className="h-[172px] sm:h-[204px]">
              <RiggedBride
                prefix="jm-av"
                facing="left"
                expression="laugh"
                roleAttr="jm-bride"
              />
            </div>
          </div>

          <div className="hidden h-[145px] sm:block sm:h-[170px]">
            <RiggedGuest
              prefix="jm-br"
              gender="male"
              facing="left"
              action="clapping"
              attire="emerald"
              beard="silver-mustache"
              elder
              roleAttr="jm-bearer-r"
            />
          </div>
        </div>
      </div>
    </CelebrationStage>
  );
}
