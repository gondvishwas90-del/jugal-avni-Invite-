"use client";

import { useCallback } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import {
  RiggedBride,
  RiggedGuest,
  RiggedPeacock,
} from "../CharacterRigPrimitives";
import { StoryCardVessel } from "../StoryCardFrames";
import type { CelebrationChapter } from "../types";

export function SceneMehendi({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const peacockL = stage.querySelector("[data-actor='meh-peacock-l']");
    const peacockR = stage.querySelector("[data-actor='meh-peacock-r']");
    const peacockFan = stage.querySelector("[data-actor='meh-peacock-l'] [data-rig='feather-fan']");
    const bride = stage.querySelector("[data-actor='meh-bride']");
    const artistL = stage.querySelector("[data-actor='meh-artist-l']");
    const artistR = stage.querySelector("[data-actor='meh-artist-r']");
    const artistHandL = stage.querySelector("[data-actor='meh-artist-l'] [data-rig='arm-near']");
    const artistHandR = stage.querySelector("[data-actor='meh-artist-r'] [data-rig='arm-near']");
    const brideHead = stage.querySelector("[data-actor='meh-bride'] [data-rig='head']");
    const scrollWrap = stage.querySelector("[data-story-card='mehendi']");
    const scrollUnfold = stage.querySelector("[data-scroll-unfold='mehendi']");

    tl.set(peacockL, { x: -160, opacity: 0 })
      .set(peacockR, { x: 160, opacity: 0 })
      .set(peacockFan, { scale: 0.16, opacity: 0.35 })
      .set([bride, artistL, artistR], { y: 24, opacity: 0 })
      .set(scrollWrap, { y: 20, opacity: 0 })
      .set(scrollUnfold, { scaleY: 0.12, transformOrigin: "50% 50%" });

    // 1. Bride & henna artists settle on the royal seating
    tl.to(bride, { y: 0, opacity: 1, duration: 0.85, ease: "power2.out" })
      .to([artistL, artistR], { y: 0, opacity: 1, stagger: 0.18, duration: 0.8, ease: "power2.out" }, "-=0.45")
      // 2. Two graceful peacocks enter from opposite sides
      .to(peacockL, { x: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, "-=0.4")
      .to(peacockR, { x: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, "<+0.15")
      // 3. Left peacock slowly opens its iridescent feather fan while artists apply mehendi
      .to(peacockFan, { scale: 1, opacity: 1, duration: 1.1, ease: "power2.out" })
      .to(artistHandL, { rotation: -12, duration: 0.55, yoyo: true, repeat: 2, ease: "sine.inOut" }, "<")
      .to(artistHandR, { rotation: 12, duration: 0.6, yoyo: true, repeat: 2, ease: "sine.inOut" }, "<+0.15")
      .to(brideHead, { rotation: -6, duration: 0.7, ease: "sine.inOut" }, "<+0.2")
      // 4. Peacocks glide slightly toward center & traditional scroll unfolds between them
      .to(peacockL, { x: 18, duration: 0.8, ease: "sine.inOut" })
      .to(peacockR, { x: -18, duration: 0.8, ease: "sine.inOut" }, "<")
      .to(scrollWrap, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.3")
      .to(scrollUnfold, { scaleY: 1, duration: 0.9, ease: "back.out(1.25)" });
  }, []);

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[465px] sm:min-h-[490px] lg:min-h-[510px]"
    >
      {/* Hanging Marigold & Jasmine Strings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 w-full opacity-90"
      >
        {[80, 180, 290, 910, 1020, 1120].map((x, idx) => (
          <g key={x} style={{ transformOrigin: `${x}px 0px`, animation: `storyFabricSway ${3.4 + idx * 0.3}s ease-in-out infinite` }}>
            <line x1={x} y1="0" x2={x} y2="48" stroke="#176b53" strokeWidth="1.4" />
            <circle cx={x} cy="16" r="4.5" fill="#e59a28" />
            <circle cx={x} cy="30" r="4" fill="#fff7e2" stroke="#c6963a" strokeWidth="0.7" />
            <circle cx={x} cy="45" r="4.8" fill="#d81e5b" />
          </g>
        ))}
      </svg>

      <div className="relative z-10 mx-auto flex min-h-[465px] max-w-6xl flex-col justify-between px-3 pt-4 pb-6 sm:min-h-[490px] sm:px-6 lg:min-h-[510px]">
        {/* Upper Ceremony: Bride Avni Seated with Two Women Applying Henna */}
        <div className="relative z-10 mx-auto flex w-full max-w-2xl items-end justify-center pt-2">
          {/* Cushioned Traditional Diwan Platform */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 h-6 w-72 rounded-t-2xl border border-[#c6963a]/55 bg-gradient-to-r from-[#8c1238] via-[#b81d4d] to-[#8c1238] shadow-sm sm:w-88"
          />

          <div className="relative z-10 flex items-end justify-center gap-0 sm:gap-2">
            <div className="h-[130px] sm:h-[155px]">
              <RiggedGuest
                prefix="meh-ar1"
                gender="female"
                facing="right"
                action="resting"
                attire="emerald"
                roleAttr="meh-artist-l"
              />
            </div>

            <div className="-mx-3 h-[162px] sm:-mx-1 sm:h-[192px]">
              <RiggedBride
                prefix="meh-avni"
                facing="left"
                mode="seated"
                hennaHands
                expression="tender"
                roleAttr="meh-bride"
              />
            </div>

            <div className="h-[130px] sm:h-[155px]">
              <RiggedGuest
                prefix="meh-ar2"
                gender="female"
                facing="left"
                action="resting"
                attire="saffron"
                roleAttr="meh-artist-r"
              />
            </div>
          </div>
        </div>

        {/* Lower Foreground: Two Peacocks Flanking the Unfolding Mehendi Scroll */}
        <div className="relative z-20 mx-auto mt-2 flex w-full max-w-4xl flex-col items-center justify-center gap-2 md:flex-row md:items-end md:justify-between">
          <div className="flex items-end justify-center gap-6 md:contents">
            <div className="h-[125px] shrink-0 sm:h-[150px] md:order-1 md:h-[168px]">
              <RiggedPeacock
                prefix="meh-pk-l"
                facing="right"
                fanOpen
                roleAttr="meh-peacock-l"
              />
            </div>

            <div className="h-[125px] shrink-0 sm:h-[150px] md:order-3 md:h-[168px]">
              <RiggedPeacock
                prefix="meh-pk-r"
                facing="left"
                fanOpen={false}
                roleAttr="meh-peacock-r"
              />
            </div>
          </div>

          <div data-story-card="mehendi" className="relative z-30 w-full max-w-[370px] md:order-2">
            <div data-scroll-unfold="mehendi">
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
