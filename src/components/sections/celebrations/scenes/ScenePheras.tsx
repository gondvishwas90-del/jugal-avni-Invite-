"use client";

import { useCallback } from "react";
import { CelebrationStage, type SceneBuildContext } from "../CelebrationStage";
import {
  ExpressiveHumanFace,
  RiggedBride,
  RiggedGroom,
  RiggedGuest,
  SceneSharedDefs,
  jt,
} from "../CharacterRigPrimitives";
import { ScenePetals } from "../ScenePetals";
import { StoryCardVessel } from "../StoryCardFrames";
import type { CelebrationChapter } from "../types";

export function ScenePheras({ chapter }: { chapter: CelebrationChapter }) {
  const buildTimeline = useCallback(({ stage, tl }: SceneBuildContext) => {
    const mandap = stage.querySelector("[data-prop='ph-mandap']");
    const fire = stage.querySelector("[data-prop='ph-fire']");
    const pandit = stage.querySelector("[data-actor='ph-pandit']");
    const panditArm = stage.querySelector("[data-actor='ph-pandit'] [data-rig='arm-near']");
    const coupleWalk = stage.querySelector("[data-actor='ph-couple-walk']");
    const family = stage.querySelectorAll("[data-actor^='ph-fam']");
    const scrollWrap = stage.querySelector("[data-story-card='pheras']");
    const scrollUnfold = stage.querySelector("[data-scroll-unfold='pheras']");

    tl.set(mandap, { y: -24, opacity: 0 })
      .set(fire, { scale: 0.4, opacity: 0 })
      .set(pandit, { opacity: 0 })
      .set(coupleWalk, { x: -80, opacity: 0 })
      .set(family, { opacity: 0 })
      .set(scrollWrap, { x: 40, opacity: 0 })
      .set(scrollUnfold, { scaleY: 0.14, transformOrigin: "50% 50%" });

    // 1. Reveal beautifully decorated wedding mandap & sacred fire
    tl.to(mandap, { y: 0, opacity: 1, duration: 0.85, ease: "power2.out" })
      .to(fire, { scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.4)" }, "-=0.35")
      .to(pandit, { opacity: 1, duration: 0.65, ease: "power2.out" }, "-=0.35")
      .to(family, { opacity: 0.92, stagger: 0.15, duration: 0.65, ease: "power2.out" }, "-=0.35")
      // 2. Bride & Groom enter naturally and walk around the sacred fire while Pandit chants
      .to(coupleWalk, { x: 0, opacity: 1, duration: 1.1, ease: "power2.out" })
      .to(panditArm, { rotation: -22, duration: 0.6, yoyo: true, repeat: 2, ease: "sine.inOut" }, "<")
      // Gentle phera walk arc around the havan kund
      .to(coupleWalk, { x: 26, y: -6, duration: 0.85, ease: "sine.inOut" })
      .to(coupleWalk, { x: 0, y: 0, duration: 0.85, ease: "sine.inOut" })
      // 3. Ceremonial scroll unfolds beside the mandap without covering sacred fire or couple
      .to(scrollWrap, { x: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.45")
      .to(scrollUnfold, { scaleY: 1, duration: 0.9, ease: "back.out(1.25)" });
  }, []);

  return (
    <CelebrationStage
      chapter={chapter}
      buildTimeline={buildTimeline}
      stageHeightClass="min-h-[480px] sm:min-h-[505px] lg:min-h-[525px]"
    >
      <ScenePetals theme="rose" />

      <div className="relative z-10 mx-auto flex min-h-[480px] max-w-6xl flex-col items-center justify-between gap-5 px-3 pt-4 pb-6 sm:min-h-[505px] sm:px-6 lg:min-h-[525px] lg:flex-row lg:items-end lg:justify-between">
        {/* Left/Center: Decorated Wedding Mandap, Sacred Fire, Couple Walking & Pandit */}
        <div className="relative flex w-full max-w-xl flex-col items-center justify-end pt-4 lg:w-[58%]">
          {/* Carved Mandap Frame */}
          <svg
            data-prop="ph-mandap"
            aria-hidden="true"
            viewBox="0 0 460 280"
            className="pointer-events-none h-[240px] w-full max-w-[460px] sm:h-[280px]"
          >
            {/* Mandap Roof Dome & Floral Toran */}
            <path
              d="M25 65 Q230 10 435 65 L415 80 L45 80 Z"
              fill="#8c1238"
              stroke="#fae095"
              strokeWidth="2"
            />
            <path
              d="M45 80 Q135 102 230 80 Q325 102 415 80"
              fill="none"
              stroke="#f39c12"
              strokeWidth="6"
              strokeDasharray="2 9"
              strokeLinecap="round"
            />
            {/* Carved Pillars */}
            <rect x="44" y="78" width="16" height="196" rx="3" fill="#b81d4d" stroke="#fae095" strokeWidth="1.3" />
            <rect x="400" y="78" width="16" height="196" rx="3" fill="#b81d4d" stroke="#fae095" strokeWidth="1.3" />
            {/* Mandap Platform */}
            <rect x="28" y="264" width="404" height="14" rx="5" fill="#c6963a" fillOpacity="0.45" stroke="#9e7121" strokeWidth="1" />
          </svg>

          {/* Actors inside Mandap */}
          <div className="absolute inset-x-0 bottom-3 flex items-end justify-center gap-1 sm:gap-3">
            {/* Family Member Watching */}
            <div className="hidden h-[132px] sm:block">
              <RiggedGuest
                prefix="ph-fm"
                gender="female"
                facing="right"
                action="resting"
                attire="crimson"
                elder
                roleAttr="ph-fam-1"
              />
            </div>

            {/* Walking Couple Joined by Gathbandhan */}
            <div data-actor="ph-couple-walk" className="relative flex items-end -space-x-4">
              <div className="h-[146px] sm:h-[172px]">
                <RiggedGroom
                  prefix="ph-jg"
                  facing="right"
                  walking
                  expression="tender"
                  roleAttr="ph-groom"
                />
              </div>
              <div className="h-[144px] sm:h-[168px]">
                <RiggedBride
                  prefix="ph-av"
                  facing="right"
                  expression="tender"
                  roleAttr="ph-bride"
                />
              </div>
            </div>

            {/* Sacred Havan Kund Fire */}
            <div data-prop="ph-fire" className="mb-1 shrink-0">
              <svg viewBox="0 0 70 74" className="h-14 w-14 sm:h-16 sm:w-16" aria-label="Sacred wedding fire">
                <ellipse cx="35" cy="64" rx="22" ry="5" fill="#6b3e22" fillOpacity="0.22" />
                <path d="M16 50 L54 50 L48 64 L22 64 Z" fill="#9c4221" stroke="#fae095" strokeWidth="1.2" />
                <g style={{ ...jt(35, 49), animation: "storyFlameFlicker 1.2s ease-in-out infinite" }}>
                  <path d="M35 12 Q49 29 45 49 L25 49 Q21 29 35 12 Z" fill="#f39c12" />
                  <path d="M35 22 Q43 34 40 49 L30 49 Q27 34 35 22 Z" fill="#fff3b0" />
                </g>
              </svg>
            </div>

            {/* Pandit Performing Ritual */}
            <div className="h-[130px] sm:h-[148px]">
              <PanditFigure prefix="ph-pd" roleAttr="ph-pandit" />
            </div>
          </div>
        </div>

        {/* Right: Ceremonial Scroll Appearing Beside Mandap (Keeping Fire & Couple Visible) */}
        <div
          data-story-card="pheras"
          className="relative z-30 w-full max-w-[385px] lg:mb-4 lg:w-[40%]"
        >
          <div data-scroll-unfold="pheras">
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

function PanditFigure({ prefix, roleAttr }: { prefix: string; roleAttr: string }) {
  return (
    <svg viewBox="0 0 120 180" className="h-full w-auto overflow-visible" data-actor={roleAttr} aria-label="Vedic priest officiating wedding pheras">
      <SceneSharedDefs prefix={prefix} />
      <ellipse cx="62" cy="170" rx="28" ry="5" fill="#6b3e22" fillOpacity="0.18" />
      <g data-rig="torso">
        {/* Seated Dhoti */}
        <path d="M38 124 Q62 114 86 124 L92 166 Q62 174 32 166 Z" fill={`url(#${prefix}-ivory)`} stroke="#c6963a" strokeWidth="1" />
        {/* Saffron Pitambar */}
        <path d="M44 76 Q62 70 80 76 L84 126 Q62 132 42 126 Z" fill={`url(#${prefix}-saffron)`} stroke="#fae095" strokeWidth="1" />
        {/* Offering Hand */}
        <g data-rig="arm-near" style={jt(50, 86)}>
          <path d="M50 86 L34 100 L22 95" fill="none" stroke={`url(#${prefix}-skin)`} strokeWidth="6.4" strokeLinecap="round" />
        </g>
        <g data-rig="head">
          <ExpressiveHumanFace
            cx={61}
            cy={56}
            skinId={`${prefix}-skin`}
            facing="left"
            expression="tender"
            beard="silver-mustache"
            hairColor="#7b706d"
          />
          <line x1="54" y1="49" x2="54" y2="54" stroke="#d81e5b" strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  );
}
