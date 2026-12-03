"use client";

import { useCallback } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import {
  RiggedDancer,
  RiggedDholPlayer,
  RiggedGuest,
} from "../CharacterRigPrimitives";
import { ScenePetals } from "../ScenePetals";
import { StoryCardVessel } from "../StoryCardFrames";
import type { CelebrationChapter } from "../types";

export function SceneCarnival({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const leftDancer = stage.querySelector("[data-actor='car-dancer-l']");
    const rightDancer = stage.querySelector("[data-actor='car-dancer-r']");
    const dholLeft = stage.querySelector("[data-actor='car-dhol-l']");
    const maleRight = stage.querySelector("[data-actor='car-male-r']");
    const bearerLeft = stage.querySelector("[data-actor='car-bearer-l']");
    const bearerRight = stage.querySelector("[data-actor='car-bearer-r']");
    const scrollWrap = stage.querySelector("[data-story-card='carnival']");
    const scrollInner = stage.querySelector("[data-scroll-unfold='carnival']");

    tl.set([leftDancer, dholLeft], { x: -160, opacity: 0 })
      .set([rightDancer, maleRight], { x: 160, opacity: 0 })
      .set(bearerLeft, { x: -130, opacity: 0 })
      .set(bearerRight, { x: 130, opacity: 0 })
      .set(scrollWrap, { y: 24, opacity: 0 })
      .set(scrollInner, { scaleY: 0.12, transformOrigin: "50% 50%" });

    // 1. Dhol player & Rajasthani folk dancers enter individually from opposite sides
    tl.to(dholLeft, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out" })
      .to(leftDancer, { x: 0, opacity: 1, duration: 1.0, ease: "power2.out" }, "-=0.65")
      .to(rightDancer, { x: 0, opacity: 1, duration: 1.0, ease: "power2.out" }, "-=0.75")
      .to(maleRight, { x: 0, opacity: 1, duration: 0.95, ease: "power2.out" }, "-=0.7")
      // 2. Two dancers approach carrying the royal Rajasthani scroll toward center
      .to(bearerLeft, { x: 0, opacity: 1, duration: 0.95, ease: "power2.out" }, "-=0.25")
      .to(bearerRight, { x: 0, opacity: 1, duration: 0.95, ease: "power2.out" }, "<+0.1")
      // 3. They bring and open the scroll together in center stage
      .to(scrollWrap, { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" }, "-=0.2")
      .to(scrollInner, {
        scaleY: 1,
        duration: 0.95,
        ease: "back.out(1.25)",
      });
  }, []);

  return (
    <CelebrationStage chapter={chapter} buildTimeline={buildTimeline}>
      <ScenePetals theme="marigold" />

      {/* Festive Rajasthani Bunting / Toran */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 48"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 w-full opacity-90"
      >
        <path
          d="M0 4 Q150 38 300 6 Q450 38 600 6 Q750 38 900 6 Q1050 38 1200 4"
          fill="none"
          stroke="#c6963a"
          strokeWidth="2"
        />
        {[75, 150, 225, 375, 450, 525, 675, 750, 825, 975, 1050, 1125].map((x, idx) => (
          <polygon
            key={x}
            points={`${x - 10},16 ${x + 10},16 ${x},34`}
            fill={idx % 3 === 0 ? "#d81e5b" : idx % 3 === 1 ? "#f39c12" : "#176b53"}
            stroke="#fae095"
            strokeWidth="0.8"
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto flex min-h-[430px] max-w-6xl flex-col justify-end px-3 pt-8 pb-6 sm:min-h-[450px] sm:px-6 lg:min-h-[470px]">
        {/* Outer Performers: Dhol + Folk Dancers */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex items-end justify-between px-2 sm:px-8">
          <div className="flex items-end gap-1 sm:gap-3">
            <div className="h-[145px] sm:h-[178px]">
              <RiggedDholPlayer
                prefix="car-dhol"
                facing="right"
                attire="saffron"
                beatDuration={0.95}
                roleAttr="car-dhol-l"
              />
            </div>
            <div className="hidden h-[155px] md:block lg:h-[182px]">
              <RiggedDancer
                prefix="car-fem-l"
                gender="female"
                facing="right"
                danceStyle="rajasthani"
                attire="rani"
                duration={1.25}
                phaseDelay={-0.3}
                roleAttr="car-dancer-l"
              />
            </div>
          </div>

          <div className="flex items-end gap-1 sm:gap-3">
            <div className="hidden h-[155px] md:block lg:h-[182px]">
              <RiggedDancer
                prefix="car-fem-r"
                gender="female"
                facing="left"
                danceStyle="traditional"
                attire="saffron"
                duration={1.45}
                phaseDelay={-0.65}
                roleAttr="car-dancer-r"
              />
            </div>
            <div className="h-[145px] sm:h-[178px]">
              <RiggedDancer
                prefix="car-male-r"
                gender="male"
                facing="left"
                danceStyle="rajasthani"
                attire="emerald"
                duration={1.18}
                phaseDelay={-0.2}
                roleAttr="car-male-r"
              />
            </div>
          </div>
        </div>

        {/* Center Scroll Carriers & Unfurling Rajasthani Scroll */}
        <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center justify-end gap-3 sm:flex-row sm:items-end sm:justify-center sm:gap-1">
          <div className="flex items-end justify-center gap-6 sm:contents">
            <div className="h-[152px] shrink-0 sm:order-1 sm:h-[182px]">
              <RiggedGuest
                prefix="car-br-l"
                gender="female"
                facing="right"
                action="carrying"
                attire="crimson"
                roleAttr="car-bearer-l"
              />
            </div>
            <div className="h-[152px] shrink-0 sm:order-3 sm:h-[182px]">
              <RiggedGuest
                prefix="car-br-r"
                gender="male"
                facing="left"
                action="carrying"
                attire="saffron"
                beard="mustache"
                roleAttr="car-bearer-r"
              />
            </div>
          </div>

          <div data-story-card="carnival" className="relative z-30 w-full max-w-[375px] sm:order-2 sm:mb-4">
            <div data-scroll-unfold="carnival">
              <StoryCardVessel
                event={chapter.event}
                styleVariant={chapter.meta.presentationStyle}
              />
            </div>
          </div>
        </div>
      </div>
    </CelebrationStage>
  );
}
