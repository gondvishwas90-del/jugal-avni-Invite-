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

export function SceneWedding({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const dhol = stage.querySelector("[data-actor='wed-dhol']");
    const band = stage.querySelector("[data-actor='wed-band']");
    const dancer = stage.querySelector("[data-actor='wed-dancer']");
    const chhatri = stage.querySelector("[data-actor='wed-chhatri']");
    const groomHorse = stage.querySelector("[data-actor='wed-groom-horse']");
    const bearer1 = stage.querySelector("[data-actor='wed-banner-1']");
    const bearer2 = stage.querySelector("[data-actor='wed-banner-2']");
    const bannerWrap = stage.querySelector("[data-story-card='wedding']");
    const bannerUnfold = stage.querySelector("[data-banner-unfold='wedding']");

    // All procession actors start off-stage to the RIGHT and march RIGHT -> LEFT
    tl.set([dhol, band, dancer, chhatri, groomHorse, bearer1, bearer2], {
      x: 240,
      opacity: 0,
    })
      .set(bannerWrap, { x: 180, opacity: 0 })
      .set(bannerUnfold, { scaleY: 0.14, transformOrigin: "50% 0%" });

    // 1. Dhol player & brass band enter first individually from RIGHT -> LEFT
    tl.to(dhol, { x: 0, opacity: 1, duration: 1.0, ease: "power2.out" })
      .to(band, { x: 0, opacity: 1, duration: 1.05, ease: "power2.out" }, "-=0.72")
      // 2. Dancer & Chhatri umbrella bearer enter at varied walking speeds
      .to(dancer, { x: 0, opacity: 1, duration: 1.1, ease: "power2.out" }, "-=0.75")
      .to(chhatri, { x: 0, opacity: 1, duration: 1.15, ease: "power2.out" }, "-=0.8")
      // 3. Groom Jugal arrives on the white ghodi as visual centerpiece
      .to(groomHorse, { x: 0, opacity: 1, duration: 1.35, ease: "power2.out" }, "-=0.85")
      // 4. Two procession bearers bring in the royal wedding banner (RIGHT -> LEFT)
      .to(
        [bearer1, bearer2],
        { x: 0, opacity: 1, stagger: 0.16, duration: 0.95, ease: "power2.out" },
        "-=0.65"
      )
      .to(bannerWrap, { x: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, "-=0.55")
      // 5. Banner unfolds to reveal the Wedding card while procession subtly breathes
      .to(bannerUnfold, {
        scaleY: 1,
        duration: 0.85,
        ease: "back.out(1.25)",
      });
  }, []);

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[460px] sm:min-h-[485px] lg:min-h-[505px]"
    >
      <ScenePetals theme="rose" />

      <div className="relative z-10 mx-auto flex min-h-[460px] max-w-6xl flex-col justify-between px-3 pt-4 pb-6 sm:min-h-[485px] sm:px-6 lg:min-h-[505px]">
        {/* Upper/Center Procession Showcase (RIGHT -> LEFT) */}
        <div className="relative flex flex-1 items-end justify-center gap-0 overflow-visible pt-2 pb-4 sm:justify-between sm:gap-2">
          {/* Vanguard: Dhol, Band & Female Dancer */}
          <div className="flex items-end -space-x-2 sm:space-x-0 sm:gap-2">
            <div className="h-[108px] sm:h-[164px]">
              <RiggedDholPlayer
                prefix="wed-dh"
                facing="left"
                attire="saffron"
                beatDuration={1.0}
                roleAttr="wed-dhol"
              />
            </div>
            <div className="hidden h-[138px] md:block lg:h-[165px]">
              <RiggedBandPlayer
                prefix="wed-bd"
                instrument="trumpet"
                strideDuration={1.4}
                roleAttr="wed-band"
              />
            </div>
            <div className="hidden h-[142px] sm:block lg:h-[168px]">
              <RiggedDancer
                prefix="wed-dn"
                gender="female"
                facing="left"
                danceStyle="traditional"
                attire="rani"
                duration={1.38}
                roleAttr="wed-dancer"
              />
            </div>
          </div>

          {/* Centerpiece: Groom Jugal on White Ghodi + Chhatri Umbrella */}
          <div className="flex items-end -space-x-3 sm:space-x-1">
            <div className="h-[136px] sm:h-[200px] lg:h-[222px]">
              <RiggedGroomOnHorse prefix="wed-gh" roleAttr="wed-groom-horse" />
            </div>
            <div className="h-[124px] sm:h-[184px] lg:h-[202px]">
              <RiggedUmbrellaBearer
                prefix="wed-ch"
                variant="crimson"
                strideDuration={1.68}
                roleAttr="wed-chhatri"
              />
            </div>
          </div>
        </div>

        {/* Lower Foreground: Two Procession Members Carrying & Unfolding Royal Wedding Banner */}
        <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-2 sm:flex-row sm:items-end sm:gap-1">
          <div className="flex items-end justify-center gap-8 sm:contents">
            <div className="h-[120px] shrink-0 sm:order-1 sm:h-[146px]">
              <RiggedGuest
                prefix="wed-b1"
                gender="male"
                facing="left"
                action="carrying"
                attire="crimson"
                walking
                roleAttr="wed-banner-1"
              />
            </div>
            <div className="h-[120px] shrink-0 sm:order-3 sm:h-[146px]">
              <RiggedGuest
                prefix="wed-b2"
                gender="female"
                facing="left"
                action="carrying"
                attire="saffron"
                roleAttr="wed-banner-2"
              />
            </div>
          </div>

          <div data-story-card="wedding" className="relative z-30 w-full max-w-[385px] sm:order-2">
            <div data-banner-unfold="wedding">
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
