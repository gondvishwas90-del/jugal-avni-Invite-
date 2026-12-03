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

export function SceneSangeet({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const coupleBg = stage.querySelector("[data-actor='san-couple-bg']");
    const musician = stage.querySelector("[data-actor='san-dhol']");
    const dancer1 = stage.querySelector("[data-actor='san-d1']");
    const dancer2 = stage.querySelector("[data-actor='san-d2']");
    const dancer3 = stage.querySelector("[data-actor='san-d3']");
    const guestCheer = stage.querySelector("[data-actor='san-cheer']");
    const presenters = stage.querySelectorAll("[data-actor^='san-pres']");
    const frameCard = stage.querySelector("[data-story-card='sangeet']");

    tl.set(coupleBg, { y: 20, opacity: 0 })
      .set(musician, { x: -130, opacity: 0 })
      .set(dancer1, { x: -120, y: 20, opacity: 0 })
      .set(dancer2, { x: 120, y: 20, opacity: 0 })
      .set(dancer3, { y: 40, opacity: 0 })
      .set(guestCheer, { x: 130, opacity: 0 })
      .set(presenters, { y: 50, opacity: 0 })
      .set(frameCard, { y: 45, scale: 0.88, opacity: 0 });

    // 1. Background couple & musician establish the palace stage
    tl.to(coupleBg, { y: 0, opacity: 0.92, duration: 0.7, ease: "power2.out" })
      .to(musician, { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.4")
      // 2. Dancers enter from different directions with independent rhythms
      .to(dancer1, { x: 0, y: 0, opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.45")
      .to(dancer2, { x: 0, y: 0, opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.65")
      .to(dancer3, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.55")
      .to(guestCheer, { x: 0, opacity: 1, duration: 0.75, ease: "power2.out" }, "-=0.55")
      // 3. Semicircle widens slightly as two performers step forward with the decorative frame
      .to(dancer1, { x: -18, duration: 0.6, ease: "sine.inOut" })
      .to(dancer2, { x: 18, duration: 0.6, ease: "sine.inOut" }, "<")
      .to(
        presenters,
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power2.out" },
        "-=0.3"
      )
      .to(
        frameCard,
        { y: 0, scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.4)" },
        "-=0.45"
      );
  }, []);

  return (
    <CelebrationStage chapter={chapter} buildTimeline={buildTimeline}>
      {/* Warm Festive Sangeet Chandeliers / Golden Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-around opacity-85"
      >
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="flex flex-col items-center">
            <span className="h-5 w-[1.5px] bg-[#c6963a]" />
            <span
              style={{ animation: `storyLanternGlow ${2.8 + idx * 0.5}s ease-in-out infinite` }}
              className="h-5 w-5 rounded-full border border-[#fae095] bg-gradient-to-b from-[#fff8de] to-[#e8cb83] shadow-[0_0_18px_rgba(232,203,131,0.85)]"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[430px] max-w-6xl flex-col justify-end px-3 pt-8 pb-6 sm:min-h-[450px] sm:px-6 lg:min-h-[470px]">
        {/* Optional Background Couple Watching & Smiling */}
        <div
          data-actor="san-couple-bg"
          className="pointer-events-none absolute inset-x-0 top-8 z-10 flex justify-center gap-1 opacity-0 sm:gap-2"
        >
          <div className="h-[115px] opacity-75 sm:h-[132px]">
            <RiggedGroom prefix="san-g" facing="right" expression="laugh" roleAttr="san-bg-g" />
          </div>
          <div className="h-[113px] opacity-75 sm:h-[130px]">
            <RiggedBride prefix="san-b" facing="left" expression="laugh" roleAttr="san-bg-b" />
          </div>
        </div>

        {/* Semicircle of Musicians, Dancers & Cheering Guests */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex items-end justify-between px-2 sm:px-6">
          <div className="flex items-end gap-1 sm:gap-2">
            <div className="h-[138px] sm:h-[168px]">
              <RiggedDholPlayer
                prefix="san-dhol"
                facing="right"
                attire="emerald"
                beatDuration={0.9}
                roleAttr="san-dhol"
              />
            </div>
            <div className="hidden h-[152px] md:block lg:h-[176px]">
              <RiggedDancer
                prefix="san-fd1"
                gender="female"
                facing="right"
                danceStyle="bollywood"
                attire="rani"
                duration={1.15}
                roleAttr="san-d1"
              />
            </div>
            <div className="hidden h-[142px] xl:block">
              <RiggedDancer
                prefix="san-md3"
                gender="male"
                facing="right"
                danceStyle="traditional"
                attire="indigo"
                duration={1.32}
                phaseDelay={-0.35}
                roleAttr="san-d3"
              />
            </div>
          </div>

          <div className="flex items-end gap-1 sm:gap-2">
            <div className="hidden h-[152px] md:block lg:h-[176px]">
              <RiggedDancer
                prefix="san-md2"
                gender="male"
                facing="left"
                danceStyle="bollywood"
                attire="crimson"
                duration={1.2}
                phaseDelay={-0.45}
                roleAttr="san-d2"
              />
            </div>
            <div className="h-[138px] sm:h-[168px]">
              <RiggedGuest
                prefix="san-ch"
                gender="male"
                facing="left"
                action="cheering"
                attire="saffron"
                roleAttr="san-cheer"
              />
            </div>
          </div>
        </div>

        {/* Foreground: Two Performers Presenting the Decorative Sangeet Frame */}
        <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center justify-end gap-3 sm:flex-row sm:items-end sm:justify-center sm:gap-1">
          <div className="flex items-end justify-center gap-6 sm:contents">
            <div className="h-[146px] shrink-0 sm:order-1 sm:h-[174px]">
              <RiggedDancer
                prefix="san-pr-l"
                gender="female"
                facing="right"
                danceStyle="traditional"
                attire="saffron"
                duration={1.45}
                roleAttr="san-pres-l"
              />
            </div>
            <div className="h-[146px] shrink-0 sm:order-3 sm:h-[174px]">
              <RiggedDancer
                prefix="san-pr-r"
                gender="male"
                facing="left"
                danceStyle="bollywood"
                attire="rani"
                duration={1.38}
                phaseDelay={-0.25}
                roleAttr="san-pres-r"
              />
            </div>
          </div>

          <div data-story-card="sangeet" className="relative z-30 w-full max-w-[375px] sm:order-2 sm:mb-4">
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
