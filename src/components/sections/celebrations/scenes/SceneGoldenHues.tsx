"use client";

import { useCallback } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import {
  RiggedBride,
  RiggedGroom,
  RiggedGuest,
  RiggedPeacock,
} from "../CharacterRigPrimitives";
import { ScenePetals } from "../ScenePetals";
import { StoryCardVessel } from "../StoryCardFrames";
import type { CelebrationChapter } from "../types";

export function SceneGoldenHues({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const groom = stage.querySelector("[data-actor='gh-groom']");
    const bride = stage.querySelector("[data-actor='gh-bride']");
    const elderL = stage.querySelector("[data-actor='gh-elder-l']");
    const artistR = stage.querySelector("[data-actor='gh-artist-r']");
    const elderArmL = stage.querySelector("[data-actor='gh-elder-l'] [data-rig='arm-near']");
    const artistArmR = stage.querySelector("[data-actor='gh-artist-r'] [data-rig='arm-near']");
    const peacock = stage.querySelector("[data-actor='gh-peacock']");
    const peacockFan = stage.querySelector("[data-actor='gh-peacock'] [data-rig='feather-fan']");
    const trayBearer = stage.querySelector("[data-actor='gh-tray-bearer']");
    const card = stage.querySelector("[data-story-card='golden-hues']");

    tl.set([groom, bride], { y: 20, opacity: 0 })
      .set(elderL, { x: -130, opacity: 0 })
      .set(artistR, { x: 130, opacity: 0 })
      .set(peacock, { x: -150, opacity: 0 })
      .set(peacockFan, { scale: 0.16, opacity: 0.35 })
      .set(trayBearer, { x: 120, opacity: 0 })
      .set(card, { y: 36, scale: 0.86, opacity: 0 });

    // 1. Jugal & Avni enter the sunlit turmeric & palace-greens courtyard
    tl.to([groom, bride], {
      y: 0,
      opacity: 1,
      stagger: 0.15,
      duration: 0.85,
      ease: "power2.out",
    })
      // 2. Elder offers haldi blessings on left while mehendi artist adorns Avni's hands on right
      .to(elderL, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out" }, "-=0.35")
      .to(artistR, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out" }, "<+0.15")
      // 3. Natural haldi & henna application gestures
      .to(elderArmL, { rotation: -24, duration: 0.55, yoyo: true, repeat: 1, ease: "sine.inOut" })
      .to(artistArmR, { rotation: 14, duration: 0.55, yoyo: true, repeat: 2, ease: "sine.inOut" }, "<+0.12")
      // 4. Peacock fans open in the garden greens while family member presents the golden tray
      .to(peacock, { x: 0, opacity: 1, duration: 1.0, ease: "power2.out" }, "-=0.4")
      .to(peacockFan, { scale: 1, opacity: 1, duration: 1.0, ease: "power2.out" }, "-=0.45")
      .to(trayBearer, { x: 0, opacity: 1, duration: 0.85, ease: "power2.out" }, "<+0.1")
      .to(
        card,
        { y: 0, scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.35)" },
        "-=0.45"
      );
  }, []);

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[465px] sm:min-h-[490px] lg:min-h-[510px]"
    >
      <ScenePetals theme="marigold" />

      {/* Marigold & Emerald Jasmine Strings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 62"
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
          stroke="#176b53"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="4 14"
        />
      </svg>

      <div className="relative z-10 mx-auto flex min-h-[465px] max-w-6xl flex-col justify-between px-3 pt-8 pb-6 sm:min-h-[490px] sm:px-6 lg:min-h-[510px]">
        {/* Upper Ceremony: Haldi Blessings & Mehendi Henna Together */}
        <div className="relative z-10 flex items-end justify-center gap-0 sm:gap-3">
          <div className="flex items-end">
            <div className="h-[132px] sm:h-[160px]">
              <RiggedGuest
                prefix="gh-el"
                gender="female"
                facing="right"
                action="resting"
                attire="saffron"
                elder
                roleAttr="gh-elder-l"
              />
            </div>
            <div className="-ml-2 h-[155px] sm:h-[188px]">
              <RiggedGroom
                prefix="gh-jg"
                facing="left"
                haldiCheek
                expression="laugh"
                roleAttr="gh-groom"
              />
            </div>
          </div>

          <div className="flex items-end">
            <div className="-mr-2 h-[152px] sm:h-[185px]">
              <RiggedBride
                prefix="gh-av"
                facing="right"
                haldiCheek
                hennaHands
                expression="laugh"
                roleAttr="gh-bride"
              />
            </div>
            <div className="h-[132px] sm:h-[160px]">
              <RiggedGuest
                prefix="gh-ar"
                gender="female"
                facing="left"
                action="resting"
                attire="emerald"
                roleAttr="gh-artist-r"
              />
            </div>
          </div>
        </div>

        {/* Lower Foreground: Peacock in Palace Greens & Golden Haldi-Mehendi Card */}
        <div className="relative z-20 mx-auto mt-2 flex w-full max-w-4xl flex-col items-center justify-center gap-2 md:flex-row md:items-end md:justify-between">
          <div className="flex items-end justify-center gap-6 md:contents">
            <div className="h-[122px] shrink-0 sm:h-[146px] md:order-1 md:h-[162px]">
              <RiggedPeacock
                prefix="gh-pk"
                facing="right"
                fanOpen
                roleAttr="gh-peacock"
              />
            </div>

            <div className="h-[124px] shrink-0 sm:h-[146px] md:order-3">
              <RiggedGuest
                prefix="gh-tb"
                gender="female"
                facing="left"
                action="carrying"
                attire="crimson"
                roleAttr="gh-tray-bearer"
              />
            </div>
          </div>

          <div data-story-card="golden-hues" className="relative z-30 w-full max-w-[375px] md:order-2">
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
