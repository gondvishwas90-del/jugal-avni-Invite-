"use client";

import { useCallback } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import {
  RiggedDancer,
  RiggedDholPlayer,
  RiggedGroomOnHorse,
  RiggedGuest,
} from "../CharacterRigPrimitives";
import { RiggedBandPlayer, RiggedUmbrellaBearer } from "../ProcessionActors";
import { ScenePetals } from "../ScenePetals";
import { StoryCardVessel } from "../StoryCardFrames";
import type { CelebrationChapter } from "../types";

export function SceneBaraat({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const chhatri1 = stage.querySelector("[data-actor='bar-ch1']");
    const band = stage.querySelector("[data-actor='bar-band']");
    const dhol1 = stage.querySelector("[data-actor='bar-dhol-1']");
    const dhol2 = stage.querySelector("[data-actor='bar-dhol-2']");
    const dancerM = stage.querySelector("[data-actor='bar-dm']");
    const dancerF = stage.querySelector("[data-actor='bar-df']");
    const groomHorse = stage.querySelector("[data-actor='bar-groom-horse']");
    const chhatri2 = stage.querySelector("[data-actor='bar-ch2']");
    const cheerGuest = stage.querySelector("[data-actor='bar-cheer']");
    const bearers = stage.querySelectorAll("[data-actor^='bar-bn']");
    const bannerWrap = stage.querySelector("[data-story-card='baraat']");
    const bannerUnfold = stage.querySelector("[data-banner-unfold='baraat']");

    // Entire Baraat procession enters individually RIGHT -> LEFT with staggered paces
    tl.set(
      [chhatri1, band, dhol1, dhol2, dancerM, dancerF, groomHorse, chhatri2, cheerGuest, ...Array.from(bearers)],
      { x: 260, opacity: 0 }
    )
      .set(bannerWrap, { x: 200, opacity: 0 })
      .set(bannerUnfold, { scaleY: 0.14, transformOrigin: "50% 0%" });

    tl.to(chhatri1, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out" })
      .to(band, { x: 0, opacity: 1, duration: 0.95, ease: "power2.out" }, "-=0.68")
      .to(dhol1, { x: 0, opacity: 1, duration: 0.95, ease: "power2.out" }, "-=0.72")
      .to(dhol2, { x: 0, opacity: 1, duration: 1.0, ease: "power2.out" }, "-=0.75")
      .to(dancerM, { x: 0, opacity: 1, duration: 1.05, ease: "power2.out" }, "-=0.78")
      .to(dancerF, { x: 0, opacity: 1, duration: 1.05, ease: "power2.out" }, "-=0.82")
      .to(groomHorse, { x: 0, opacity: 1, duration: 1.35, ease: "power2.out" }, "-=0.85")
      .to(chhatri2, { x: 0, opacity: 1, duration: 1.0, ease: "power2.out" }, "-=0.95")
      .to(cheerGuest, { x: 0, opacity: 1, duration: 0.95, ease: "power2.out" }, "-=0.8")
      .to(bearers, { x: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: "power2.out" }, "-=0.6")
      .to(bannerWrap, { x: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, "-=0.5")
      .to(bannerUnfold, { scaleY: 1, duration: 0.85, ease: "back.out(1.25)" });
  }, []);

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[480px] sm:min-h-[510px] lg:min-h-[530px]"
    >
      <ScenePetals theme="rose" />

      <div className="relative z-10 mx-auto flex min-h-[480px] max-w-6xl flex-col justify-between px-2 pt-3 pb-6 sm:min-h-[510px] sm:px-6 lg:min-h-[530px]">
        {/* Grand Multi-Character Procession (Moving RIGHT -> LEFT) */}
        <div className="relative flex flex-1 items-end justify-center gap-0 overflow-visible pt-2 pb-3 sm:justify-between sm:gap-0.5">
          {/* Vanguard: Chhatri + Brass Band + Dual Dhols */}
          <div className="flex items-end -space-x-4 sm:-space-x-2">
            <div className="hidden h-[155px] xl:block">
              <RiggedUmbrellaBearer
                prefix="bar-ch1"
                variant="ivory"
                strideDuration={1.7}
                roleAttr="bar-ch1"
              />
            </div>
            <div className="hidden h-[142px] md:block lg:h-[164px]">
              <RiggedBandPlayer
                prefix="bar-bd"
                instrument="cymbal"
                strideDuration={1.32}
                roleAttr="bar-band"
              />
            </div>
            <div className="h-[108px] sm:h-[164px]">
              <RiggedDholPlayer
                prefix="bar-dh1"
                facing="left"
                attire="saffron"
                beatDuration={0.96}
                roleAttr="bar-dhol-1"
              />
            </div>
            <div className="hidden h-[126px] sm:block lg:h-[154px]">
              <RiggedDholPlayer
                prefix="bar-dh2"
                facing="left"
                attire="emerald"
                beatDuration={1.15}
                phaseDelay={-0.38}
                roleAttr="bar-dhol-2"
              />
            </div>
          </div>

          {/* Dance Circle */}
          <div className="flex items-end -space-x-3 sm:space-x-0">
            <div className="h-[112px] sm:h-[164px]">
              <RiggedDancer
                prefix="bar-dm"
                gender="male"
                facing="left"
                danceStyle="rajasthani"
                attire="rani"
                duration={1.16}
                roleAttr="bar-dm"
              />
            </div>
            <div className="hidden h-[138px] sm:block lg:h-[166px]">
              <RiggedDancer
                prefix="bar-df"
                gender="female"
                facing="left"
                danceStyle="bollywood"
                attire="saffron"
                duration={1.42}
                phaseDelay={-0.45}
                roleAttr="bar-df"
              />
            </div>
          </div>

          {/* Centerpiece: Groom Jugal on White Ghodi + Chhatri + Cheering Family */}
          <div className="flex items-end -space-x-4 sm:-space-x-2">
            <div className="h-[140px] sm:h-[202px] lg:h-[222px]">
              <RiggedGroomOnHorse prefix="bar-gh" roleAttr="bar-groom-horse" />
            </div>
            <div className="hidden h-[155px] sm:block lg:h-[195px]">
              <RiggedUmbrellaBearer
                prefix="bar-ch2"
                variant="crimson"
                strideDuration={1.62}
                phaseDelay={-0.3}
                roleAttr="bar-ch2"
              />
            </div>
            <div className="hidden h-[142px] lg:block lg:h-[164px]">
              <RiggedGuest
                prefix="bar-cg"
                gender="male"
                facing="left"
                action="cheering"
                attire="emerald"
                roleAttr="bar-cheer"
              />
            </div>
          </div>
        </div>

        {/* Lower Foreground: Two Procession Members Carrying Royal Baraat Banner */}
        <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-2 sm:flex-row sm:items-end sm:gap-1">
          <div className="flex items-end justify-center gap-8 sm:contents">
            <div className="h-[118px] shrink-0 sm:order-1 sm:h-[146px]">
              <RiggedGuest
                prefix="bar-bn1"
                gender="male"
                facing="left"
                action="carrying"
                attire="indigo"
                walking
                roleAttr="bar-bn-1"
              />
            </div>
            <div className="h-[118px] shrink-0 sm:order-3 sm:h-[146px]">
              <RiggedGuest
                prefix="bar-bn2"
                gender="female"
                facing="left"
                action="carrying"
                attire="crimson"
                roleAttr="bar-bn-2"
              />
            </div>
          </div>

          <div data-story-card="baraat" className="relative z-30 w-full max-w-[385px] sm:order-2">
            <div data-banner-unfold="baraat">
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
