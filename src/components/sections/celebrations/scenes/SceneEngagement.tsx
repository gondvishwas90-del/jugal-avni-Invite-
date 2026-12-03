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

export function SceneEngagement({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const groom = stage.querySelector("[data-actor='eng-groom']");
    const bride = stage.querySelector("[data-actor='eng-bride']");
    const family = stage.querySelectorAll("[data-actor^='eng-fam']");
    const ringSparkle = stage.querySelector("[data-prop='ring-sparkle']");
    const card = stage.querySelector("[data-story-card='engagement']");

    const groomArm = stage.querySelector("[data-actor='eng-groom'] [data-rig='arm-near']");
    const groomForearm = stage.querySelector("[data-actor='eng-groom'] [data-rig='forearm-near']");
    const groomHead = stage.querySelector("[data-actor='eng-groom'] [data-rig='head']");

    const brideArm = stage.querySelector("[data-actor='eng-bride'] [data-rig='arm-near']");
    const brideForearm = stage.querySelector("[data-actor='eng-bride'] [data-rig='forearm-near']");
    const brideHead = stage.querySelector("[data-actor='eng-bride'] [data-rig='head']");

    // Initial off-stage positions
    tl.set(groom, { x: -170, opacity: 0 })
      .set(bride, { x: 170, opacity: 0 })
      .set(family, { y: 26, opacity: 0 })
      .set(ringSparkle, { scale: 0, opacity: 0 })
      .set(card, { y: 36, scale: 0.86, opacity: 0 });

    // 1. Family enters background first, staggered
    tl.to(family, {
      y: 0,
      opacity: 1,
      duration: 0.75,
      stagger: 0.18,
      ease: "power2.out",
    })
      // 2. Jugal enters slowly from left, Avni from right
      .to(
        groom,
        { x: 0, opacity: 1, duration: 1.35, ease: "power2.out" },
        "-=0.35"
      )
      .to(
        bride,
        { x: 0, opacity: 1, duration: 1.35, ease: "power2.out" },
        "<+0.12"
      )
      // 3. Couple approaches slightly closer & exchanges ring (separate arm/forearm/head joints)
      .to(groomArm, { rotation: 24, duration: 0.55, ease: "power2.inOut" })
      .to(groomForearm, { rotation: 16, duration: 0.55, ease: "power2.inOut" }, "<")
      .to(brideArm, { rotation: -22, duration: 0.55, ease: "power2.inOut" }, "<+0.1")
      .to(brideForearm, { rotation: -14, duration: 0.55, ease: "power2.inOut" }, "<")
      .to(groomHead, { rotation: -5, duration: 0.45, ease: "sine.inOut" }, "<")
      .to(brideHead, { rotation: 5, duration: 0.45, ease: "sine.inOut" }, "<")
      // Ring placement sparkle moment
      .to(ringSparkle, { scale: 1.2, opacity: 1, duration: 0.45, ease: "back.out(2)" })
      .to(ringSparkle, { scale: 0.9, opacity: 0.2, duration: 0.5, ease: "sine.out" })
      // 4. Couple steps gently outward & turns slightly toward the emerging antique-gold card
      .to(groom, { x: -8, duration: 0.75, ease: "power2.inOut" })
      .to(bride, { x: 8, duration: 0.75, ease: "power2.inOut" }, "<")
      .to(groomArm, { rotation: 8, duration: 0.6, ease: "power2.out" }, "<")
      .to(brideArm, { rotation: -8, duration: 0.6, ease: "power2.out" }, "<")
      .to(groomHead, { rotation: 4, duration: 0.6, ease: "sine.out" }, "<")
      .to(brideHead, { rotation: -4, duration: 0.6, ease: "sine.out" }, "<")
      // 5. Antique-gold invitation card rises gracefully between them
      .to(
        card,
        { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.35)" },
        "-=0.4"
      );
  }, []);

  return (
    <CelebrationStage chapter={chapter} buildTimeline={buildTimeline}>
      <ScenePetals theme="rose" />

      <div className="relative z-10 mx-auto flex min-h-[430px] max-w-5xl flex-col justify-end px-3 pt-4 pb-6 sm:min-h-[450px] sm:px-6 lg:min-h-[470px]">
        {/* Background Family Members Clapping & Blessing */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[62px] z-10 flex items-end justify-between px-4 opacity-90 sm:px-14">
          <div className="h-[132px] sm:h-[155px]">
            <RiggedGuest
              prefix="eng-f1"
              gender="male"
              facing="right"
              action="clapping"
              attire="ivory"
              beard="silver-mustache"
              elder
              roleAttr="eng-fam-1"
            />
          </div>
          <div className="hidden h-[136px] sm:block sm:h-[152px]">
            <RiggedGuest
              prefix="eng-f2"
              gender="female"
              facing="right"
              action="clapping"
              attire="saffron"
              roleAttr="eng-fam-2"
            />
          </div>
          <div className="h-[132px] sm:h-[154px]">
            <RiggedGuest
              prefix="eng-f3"
              gender="female"
              facing="left"
              action="clapping"
              attire="emerald"
              elder
              roleAttr="eng-fam-3"
            />
          </div>
        </div>

        {/* Centerpiece Stage: Jugal (Left) + Antique-Gold Card (Center) + Avni (Right) */}
        <div className="relative z-20 flex flex-col items-center justify-center gap-4 md:flex-row md:items-end md:justify-between md:gap-2">
          {/* Couple row on mobile, flanking columns on desktop */}
          <div className="flex w-full items-end justify-center gap-1 sm:gap-4 md:contents">
            <div className="relative h-[148px] shrink-0 sm:h-[195px] md:order-1 md:h-[224px]">
              <RiggedGroom
                prefix="eng-jugal"
                facing="right"
                expression="tender"
                roleAttr="eng-groom"
              />
            </div>

            {/* Ring Sparkle SVG Anchor between couple */}
            <div
              data-prop="ring-sparkle"
              aria-hidden="true"
              className="pointer-events-none self-center md:hidden"
            >
              <RingSparkleEmblem />
            </div>

            <div className="relative h-[146px] shrink-0 sm:h-[192px] md:order-3 md:h-[220px]">
              <RiggedBride
                prefix="eng-avni"
                facing="left"
                expression="tender"
                roleAttr="eng-bride"
              />
            </div>
          </div>

          {/* Antique-Gold Card emerging between Jugal & Avni */}
          <div className="relative z-30 w-full max-w-[360px] md:order-2 md:mb-6">
            <div
              data-prop="ring-sparkle"
              aria-hidden="true"
              className="pointer-events-none mx-auto mb-1 hidden justify-center md:flex"
            >
              <RingSparkleEmblem />
            </div>
            <div data-story-card="engagement">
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

function RingSparkleEmblem() {
  return (
    <svg viewBox="0 0 64 40" className="h-9 w-14 drop-shadow-[0_2px_8px_rgba(216,30,91,0.35)]">
      <circle cx="26" cy="22" r="9" fill="none" stroke="#c6963a" strokeWidth="2.4" />
      <circle cx="38" cy="22" r="9" fill="none" stroke="#e8cb83" strokeWidth="2.4" />
      <polygon points="32,4 34,10 40,12 34,14 32,20 30,14 24,12 30,10" fill="#fae095" />
    </svg>
  );
}
