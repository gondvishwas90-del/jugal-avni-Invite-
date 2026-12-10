"use client";

import { useCallback } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import {
  RiggedBride,
  RiggedDancer,
  RiggedDholPlayer,
  RiggedGroom,
  RiggedGuest,
} from "../CharacterRigPrimitives";
import { StoryCardVessel } from "../StoryCardFrames";
import type { CelebrationChapter } from "../types";

export function SceneAfterDark({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const lanterns = stage.querySelectorAll("[data-prop^='ad-lantern']");
    const coupleBg = stage.querySelector("[data-actor='ad-couple-bg']");
    const musician = stage.querySelector("[data-actor='ad-dhol']");
    const dancer1 = stage.querySelector("[data-actor='ad-d1']");
    const dancer2 = stage.querySelector("[data-actor='ad-d2']");
    const guestCheer = stage.querySelector("[data-actor='ad-cheer']");
    const presenters = stage.querySelectorAll("[data-actor^='ad-pres']");
    const card = stage.querySelector("[data-story-card='after-dark']");

    tl.set(lanterns, { y: -20, opacity: 0 })
      .set(coupleBg, { y: 20, opacity: 0 })
      .set(musician, { x: -130, opacity: 0 })
      .set(dancer1, { x: -120, y: 20, opacity: 0 })
      .set(dancer2, { x: 120, y: 20, opacity: 0 })
      .set(guestCheer, { x: 130, opacity: 0 })
      .set(presenters, { y: 50, opacity: 0 })
      .set(card, { y: 40, scale: 0.86, opacity: 0 });

    // 1. Warm champagne palace lanterns glow across the evening terrace
    tl.to(lanterns, { y: 0, opacity: 1, stagger: 0.1, duration: 0.65, ease: "power2.out" })
      // 2. Couple & dhol musician establish the evening Cocktail & Sangeet stage
      .to(coupleBg, { y: 0, opacity: 0.92, duration: 0.75, ease: "power2.out" }, "-=0.35")
      .to(musician, { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.45")
      // 3. Dancers & cheering guests fill the floor
      .to(dancer1, { x: 0, y: 0, opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.45")
      .to(dancer2, { x: 0, y: 0, opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.65")
      .to(guestCheer, { x: 0, opacity: 1, duration: 0.75, ease: "power2.out" }, "-=0.55")
      // 4. Performers step forward presenting the illuminated evening frame
      .to(dancer1, { x: -16, duration: 0.6, ease: "sine.inOut" })
      .to(dancer2, { x: 16, duration: 0.6, ease: "sine.inOut" }, "<")
      .to(presenters, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power2.out" }, "-=0.3")
      .to(card, { y: 0, scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.35)" }, "-=0.4");
  }, []);

  return (
    <CelebrationStage chapter={chapter} buildTimeline={buildTimeline}>
      {/* Warm Champagne & Antique-Gold Palace Lanterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-around px-6"
      >
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} data-prop={`ad-lantern-${idx}`} className="flex flex-col items-center">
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
        {/* Couple Enjoying the Cocktail & Sangeet Festivities */}
        <div
          data-actor="ad-couple-bg"
          className="pointer-events-none absolute inset-x-0 top-10 z-10 flex justify-center gap-1 opacity-0 sm:gap-2"
        >
          <div className="h-[116px] opacity-80 sm:h-[134px]">
            <RiggedGroom prefix="ad-g" facing="right" expression="laugh" roleAttr="ad-bg-g" />
          </div>
          <div className="h-[114px] opacity-80 sm:h-[132px]">
            <RiggedBride prefix="ad-b" facing="left" expression="laugh" roleAttr="ad-bg-b" />
          </div>
        </div>

        {/* Musicians, Dancers & Cheering Guests */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex items-end justify-between px-2 sm:px-6">
          <div className="flex items-end gap-1 sm:gap-2">
            <div className="h-[138px] sm:h-[168px]">
              <RiggedDholPlayer
                prefix="ad-dhol"
                facing="right"
                attire="emerald"
                beatDuration={0.9}
                roleAttr="ad-dhol"
              />
            </div>
            <div className="hidden h-[152px] md:block lg:h-[176px]">
              <RiggedDancer
                prefix="ad-fd1"
                gender="female"
                facing="right"
                danceStyle="bollywood"
                attire="rani"
                duration={1.18}
                roleAttr="ad-d1"
              />
            </div>
          </div>

          <div className="flex items-end gap-1 sm:gap-2">
            <div className="hidden h-[152px] md:block lg:h-[176px]">
              <RiggedDancer
                prefix="ad-md2"
                gender="male"
                facing="left"
                danceStyle="bollywood"
                attire="crimson"
                duration={1.22}
                phaseDelay={-0.45}
                roleAttr="ad-d2"
              />
            </div>
            <div className="h-[138px] sm:h-[168px]">
              <RiggedGuest
                prefix="ad-ch"
                gender="male"
                facing="left"
                action="cheering"
                attire="indigo"
                roleAttr="ad-cheer"
              />
            </div>
          </div>
        </div>

        {/* Foreground: Performers Presenting the Illuminated Cocktail & Sangeet Sign */}
        <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center justify-end gap-3 sm:flex-row sm:items-end sm:justify-center sm:gap-1">
          <div className="flex items-end justify-center gap-6 sm:contents">
            <div className="h-[145px] shrink-0 sm:order-1 sm:h-[172px]">
              <RiggedDancer
                prefix="ad-pr-l"
                gender="female"
                facing="right"
                danceStyle="traditional"
                attire="saffron"
                duration={1.45}
                roleAttr="ad-pres-l"
              />
            </div>
            <div className="h-[145px] shrink-0 sm:order-3 sm:h-[172px]">
              <RiggedGuest
                prefix="ad-pr-r"
                gender="male"
                facing="left"
                action="carrying"
                attire="crimson"
                roleAttr="ad-pres-r"
              />
            </div>
          </div>

          <div data-story-card="after-dark" className="relative z-30 w-full max-w-[375px] sm:order-2 sm:mb-4">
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
