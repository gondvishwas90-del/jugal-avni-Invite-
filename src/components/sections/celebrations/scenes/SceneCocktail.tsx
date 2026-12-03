"use client";

import { useCallback } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import {
  RiggedBride,
  RiggedDancer,
  RiggedGroom,
  RiggedGuest,
} from "../CharacterRigPrimitives";
import { StoryCardVessel } from "../StoryCardFrames";
import type { CelebrationChapter } from "../types";

export function SceneCocktail({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const lanterns = stage.querySelectorAll("[data-prop^='cock-lantern']");
    const couple = stage.querySelector("[data-actor='cock-couple']");
    const dancerL = stage.querySelector("[data-actor='cock-dancer-l']");
    const guestR = stage.querySelector("[data-actor='cock-guest-r']");
    const bearerL = stage.querySelector("[data-actor='cock-bearer-l']");
    const bearerR = stage.querySelector("[data-actor='cock-bearer-r']");
    const sign = stage.querySelector("[data-story-card='cocktail']");

    tl.set(lanterns, { y: -20, opacity: 0 })
      .set(couple, { y: 20, opacity: 0 })
      .set(dancerL, { x: -130, opacity: 0 })
      .set(guestR, { x: 130, opacity: 0 })
      .set(bearerL, { x: -110, opacity: 0 })
      .set(bearerR, { x: 110, opacity: 0 })
      .set(sign, { scale: 0.85, opacity: 0 });

    // 1. Warm royal lanterns illuminate the palace terrace
    tl.to(lanterns, { y: 0, opacity: 1, stagger: 0.12, duration: 0.65, ease: "power2.out" })
      // 2. Guests & couple enter individually
      .to(couple, { y: 0, opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.3")
      .to(dancerL, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out" }, "-=0.5")
      .to(guestR, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out" }, "<+0.18")
      // 3. Two elegantly dressed guests carry in the illuminated decorative sign
      .to([bearerL, bearerR], { x: 0, opacity: 1, stagger: 0.14, duration: 0.85, ease: "power2.out" }, "-=0.3")
      .to(sign, { scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.3)" }, "-=0.35");
  }, []);

  return (
    <CelebrationStage chapter={chapter} buildTimeline={buildTimeline}>
      {/* Warm Champagne & Antique-Gold Palace Lanterns (Royal Aesthetic, Not Nightclub) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-around px-6"
      >
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} data-prop={`cock-lantern-${idx}`} className="flex flex-col items-center">
            <span className="h-6 w-[1.5px] bg-[#c6963a]/80" />
            <div
              style={{ animation: `storyLanternGlow ${3 + idx * 0.45}s ease-in-out infinite` }}
              className="flex h-8 w-6 items-center justify-center rounded-b-xl rounded-t-md border border-[#c6963a] bg-gradient-to-b from-[#fffaf0] via-[#fae095] to-[#e5b34b] shadow-[0_0_20px_rgba(232,203,131,0.75)]"
            >
              <span className="h-3 w-1.5 rounded-full bg-[#fffef9]" />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[430px] max-w-6xl flex-col justify-end px-3 pt-10 pb-6 sm:min-h-[450px] sm:px-6 lg:min-h-[470px]">
        {/* Couple & Dancing/Toasting Guests */}
        <div
          data-actor="cock-couple"
          className="pointer-events-none absolute inset-x-0 top-10 z-10 flex justify-center gap-1 opacity-0"
        >
          <div className="h-[118px] opacity-85 sm:h-[138px]">
            <RiggedGroom prefix="cock-jg" facing="right" expression="smile" roleAttr="cock-bg-g" />
          </div>
          <div className="h-[116px] opacity-85 sm:h-[136px]">
            <RiggedBride prefix="cock-av" facing="left" expression="smile" roleAttr="cock-bg-b" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex items-end justify-between px-3 sm:px-10">
          <div className="h-[145px] sm:h-[178px]">
            <RiggedDancer
              prefix="cock-dl"
              gender="female"
              facing="right"
              danceStyle="bollywood"
              attire="crimson"
              duration={1.55}
              roleAttr="cock-dancer-l"
            />
          </div>
          <div className="h-[145px] sm:h-[178px]">
            <RiggedGuest
              prefix="cock-gr"
              gender="male"
              facing="left"
              action="cheering"
              attire="indigo"
              roleAttr="cock-guest-r"
            />
          </div>
        </div>

        {/* Center: Two Elegantly Dressed Guests Presenting the Illuminated Sign */}
        <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center justify-end gap-3 sm:flex-row sm:items-end sm:justify-center sm:gap-1">
          <div className="flex items-end justify-center gap-6 sm:contents">
            <div className="h-[145px] shrink-0 sm:order-1 sm:h-[172px]">
              <RiggedGuest
                prefix="cock-bl"
                gender="female"
                facing="right"
                action="carrying"
                attire="rani"
                roleAttr="cock-bearer-l"
              />
            </div>
            <div className="h-[145px] shrink-0 sm:order-3 sm:h-[172px]">
              <RiggedGuest
                prefix="cock-br"
                gender="male"
                facing="left"
                action="carrying"
                attire="crimson"
                roleAttr="cock-bearer-r"
              />
            </div>
          </div>

          <div data-story-card="cocktail" className="relative z-30 w-full max-w-[375px] sm:order-2 sm:mb-4">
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
