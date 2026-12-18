"use client";

import { useEffect, useRef } from "react";
import "./baraat.css";
import { BARAAT_RIG, type RigBox, type TwoJointRig } from "./baraatRigData";

const RIG_BASE = "/images/footer/baraat-rig";
const S = 0.355;

const px = (n: number) => Math.round(n * S * 10) / 10;

function SpriteImg({
  part,
  originX,
  originY,
  animation = "",
  origin = "50% 10%",
  alt = "",
}: {
  part: RigBox;
  originX: number;
  originY: number;
  animation?: string;
  origin?: string;
  alt?: string;
}) {
  return (
    <img
      src={`${RIG_BASE}/${part.file}`}
      alt={alt}
      width={Math.round(part.w * 0.72)}
      height={Math.round(part.h * 0.72)}
      draggable={false}
      style={{
        left: `${px(part.x - originX)}px`,
        top: `${px(part.y - originY)}px`,
        width: `${px(part.w)}px`,
        height: `${px(part.h)}px`,
        ...(animation ? { animation, transformOrigin: origin } : {}),
      }}
      className="pointer-events-none absolute max-w-none select-none will-change-transform"
    />
  );
}

/**
 * Nested 2-joint articulated walking leg: upper thigh pivots around hip
 * while child knee+shin+mojari bends organically inside it around the knee joint.
 */
function TwoJointLeg({
  rig,
  originX,
  originY,
  hipAnim,
  kneeAnim,
}: {
  rig: TwoJointRig;
  originX: number;
  originY: number;
  hipAnim: string;
  kneeAnim: string;
}) {
  const { upper, lower, kneeY, hipX, kneeX } = rig;
  const fullBottom = lower.y + lower.h;
  const boxLeft = Math.min(upper.x, lower.x);
  const boxRight = Math.max(upper.x + upper.w, lower.x + lower.w);
  const boxW = boxRight - boxLeft;
  const boxH = fullBottom - upper.y;

  return (
    <div
      className="pointer-events-none absolute will-change-transform"
      style={{
        left: `${px(boxLeft - originX)}px`,
        top: `${px(upper.y - originY)}px`,
        width: `${px(boxW)}px`,
        height: `${px(boxH)}px`,
        transformOrigin: `${px(hipX - boxLeft)}px ${px(upper.h * 0.14)}px`,
        animation: hipAnim,
      }}
    >
      <img
        src={`${RIG_BASE}/${upper.file}`}
        alt=""
        width={Math.round(upper.w * 0.72)}
        height={Math.round(upper.h * 0.72)}
        draggable={false}
        style={{
          left: `${px(upper.x - boxLeft)}px`,
          top: 0,
          width: `${px(upper.w)}px`,
          height: `${px(upper.h)}px`,
        }}
        className="pointer-events-none absolute max-w-none select-none"
      />
      <img
        src={`${RIG_BASE}/${lower.file}`}
        alt=""
        width={Math.round(lower.w * 0.72)}
        height={Math.round(lower.h * 0.72)}
        draggable={false}
        style={{
          left: `${px(lower.x - boxLeft)}px`,
          top: `${px(lower.y - upper.y)}px`,
          width: `${px(lower.w)}px`,
          height: `${px(lower.h)}px`,
          transformOrigin: `${px(kneeX - lower.x)}px ${px(kneeY - lower.y)}px`,
          animation: kneeAnim,
        }}
        className="pointer-events-none absolute max-w-none select-none will-change-transform"
      />
    </div>
  );
}

/** 1. Leading Rajasthani Maiden Carrying Golden Mangal Kalash */
function RiggedKalashMaiden() {
  const { upper, footL, footR } = BARAAT_RIG.kalash;
  const soleY = 694;

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w)}px`, height: `${px(soleY - upper.y)}px` }}
    >
      <SpriteImg
        part={footR}
        originX={upper.x}
        originY={upper.y}
        animation="rigFootStep 1.05s ease-in-out -0.52s infinite"
      />
      <SpriteImg
        part={footL}
        originX={upper.x}
        originY={upper.y}
        animation="rigFootStep 1.05s ease-in-out 0s infinite"
      />
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        animation="baraatMarchStep 1.05s ease-in-out 0s infinite"
        alt="Rajasthani welcome maiden carrying Mangal Kalash"
      />
    </div>
  );
}

/** 2. Sapphire-Jama Shehnai Player with Flexible 2-Joint Legs */
function RiggedShehnaiPlayer() {
  const { upper, legL, legR } = BARAAT_RIG.shehnai;
  const soleY = 648;
  const dur = "1.05s";

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w)}px`, height: `${px(soleY - upper.y)}px` }}
    >
      <TwoJointLeg
        rig={legR}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHipWalk ${dur} linear -0.625s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear -0.625s infinite`}
      />
      <TwoJointLeg
        rig={legL}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHipWalk ${dur} linear -0.1s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear -0.1s infinite`}
      />
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        animation={`hornPlayTorso ${dur} ease-in-out -0.1s infinite`}
        alt="Musician playing curved golden Shehnai horn"
      />
    </div>
  );
}

/** 3. Emerald-Jama Dhol Drummer with Flexible 2-Joint Legs */
function RiggedDholDrummer() {
  const { upper, legL, legR } = BARAAT_RIG.dhol;
  const soleY = 642;
  const dur = "1.05s";

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w)}px`, height: `${px(soleY - upper.y)}px` }}
    >
      <TwoJointLeg
        rig={legR}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHipWalk ${dur} linear -0.875s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear -0.875s infinite`}
      />
      <TwoJointLeg
        rig={legL}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHipWalk ${dur} linear -0.35s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear -0.35s infinite`}
      />
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        animation="dholBounce 0.525s ease-in-out -0.2s infinite"
        alt="Dhol drummer in emerald-and-gold jama"
      />
    </div>
  );
}

/** 4. Cheerful Bearded Escort in Marigold Jama with Flexible 2-Joint Legs */
function RiggedBeardedEscort() {
  const { upper, legL, legR } = BARAAT_RIG.escort;
  const soleY = 650;
  const dur = "1.05s";

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w)}px`, height: `${px(soleY - upper.y)}px` }}
    >
      <TwoJointLeg
        rig={legR}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHipWalk ${dur} linear -0.745s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear -0.745s infinite`}
      />
      <TwoJointLeg
        rig={legL}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHipWalk ${dur} linear -0.22s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear -0.22s infinite`}
      />
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        animation={`baraatMarchStep ${dur} ease-in-out -0.22s infinite`}
        alt="Celebrating bearded wedding escort"
      />
    </div>
  );
}

/** 5. Groom Jugal on 4-Beat Flexing White Stallion (Ghodi) */
function RiggedGroomOnHorse() {
  const { upper, legFL, legFR, legHR, legHL } = BARAAT_RIG.horseGroom;
  const soleY = 636;
  const dur = "1.25s";

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w)}px`, height: `${px(soleY - upper.y)}px` }}
    >
      <TwoJointLeg
        rig={legFL}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHorseForeHip ${dur} linear 0s infinite`}
        kneeAnim={`rigHorseForeKnee ${dur} linear 0s infinite`}
      />
      <TwoJointLeg
        rig={legHL}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHorseHindHip ${dur} linear -0.31s infinite`}
        kneeAnim={`rigHorseHindHock ${dur} linear -0.31s infinite`}
      />
      <TwoJointLeg
        rig={legFR}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHorseForeHip ${dur} linear -0.625s infinite`}
        kneeAnim={`rigHorseForeKnee ${dur} linear -0.625s infinite`}
      />
      <TwoJointLeg
        rig={legHR}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHorseHindHip ${dur} linear -0.94s infinite`}
        kneeAnim={`rigHorseHindHock ${dur} linear -0.94s infinite`}
      />
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        animation={`horseBodyWalk ${dur} ease-in-out infinite`}
        alt="Groom Jugal riding decorated white wedding stallion"
      />
    </div>
  );
}

/** 6. Chhatri Umbrella Bearer with Flexible 2-Joint Legs */
function RiggedChhatriBearer() {
  const { upper, legL, legR } = BARAAT_RIG.chhatri;
  const soleY = 642;
  const dur = "1.05s";

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w)}px`, height: `${px(soleY - upper.y)}px` }}
    >
      <TwoJointLeg
        rig={legR}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHipWalk ${dur} linear -0.945s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear -0.945s infinite`}
      />
      <TwoJointLeg
        rig={legL}
        originX={upper.x}
        originY={upper.y}
        hipAnim={`rigHipWalk ${dur} linear -0.42s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear -0.42s infinite`}
      />
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        animation={`chhatriBob ${dur} ease-in-out -0.42s infinite`}
        alt="Royal attendant carrying scalloped crimson-and-gold Chhatri"
      />
    </div>
  );
}

/** 7. Bride Avni in Golden Palki Carried by 4 Bearers with 2-Joint Flexing Legs */
function RiggedBridalDoli() {
  const { upper, legs } = BARAAT_RIG.doli;
  const soleY = 700;
  const dur = "1.05s";

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w)}px`, height: `${px(soleY - upper.y)}px` }}
    >
      {legs.map((leg, i) => {
        const isFront = i % 2 === 0;
        const bearerIdx = Math.floor(i / 2);
        const phase = -(bearerIdx * 0.18) - (isFront ? 0 : 0.525);
        return (
          <TwoJointLeg
            key={leg.upper.file}
            rig={leg}
            originX={upper.x}
            originY={upper.y}
            hipAnim={`rigHipWalk ${dur} linear ${phase}s infinite`}
            kneeAnim={`rigKneeWalk ${dur} linear ${phase}s infinite`}
          />
        );
      })}
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        animation="palkiBob 0.525s ease-in-out infinite"
        alt="Bride Avni seated inside golden Rajasthani Palki carried by four walking bearers"
      />
    </div>
  );
}

function ProcessionSequence({ seqKey, hideAlt }: { seqKey: string; hideAlt?: boolean }) {
  return (
    <div
      key={seqKey}
      className="flex h-[236px] shrink-0 items-end gap-2 pr-10 select-none"
      aria-hidden={hideAlt}
    >
      <div className="z-20 drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedKalashMaiden />
      </div>
      <div className="z-20 drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedShehnaiPlayer />
      </div>
      <div className="z-20 drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedDholDrummer />
      </div>
      {/* Tuck Escort slightly behind Dhol emerald skirt cleanly so left hip sits naturally in depth */}
      <div className="z-10 -ml-3.5 drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedBeardedEscort />
      </div>
      <div className="z-20 ml-1 drop-shadow-[0_8px_14px_rgba(64,12,28,0.16)]">
        <RiggedGroomOnHorse />
      </div>
      <div className="z-10 -ml-3 drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedChhatriBearer />
      </div>
      <div className="z-20 ml-5 drop-shadow-[0_8px_14px_rgba(64,12,28,0.16)]">
        <RiggedBridalDoli />
      </div>
    </div>
  );
}

function BaraatCastTrack({ trackKey }: { trackKey: string }) {
  return (
    <div
      key={trackKey}
      className="flex shrink-0 items-end"
      aria-hidden={trackKey === "clone"}
    >
      <ProcessionSequence seqKey={`${trackKey}-a`} hideAlt={trackKey === "clone"} />
      <ProcessionSequence seqKey={`${trackKey}-b`} hideAlt />
    </div>
  );
}

export function BaraatProcession() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      stage.classList.add("baraat-paused");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          stage.classList.remove("baraat-paused");
        } else {
          stage.classList.add("baraat-paused");
        }
      },
      { rootMargin: "120px 0px", threshold: 0 }
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={stageRef}
      aria-label="Animated Royal Rajasthani Miniature Baraat & Doli Procession of Jugal & Avni"
      className="baraat-stage bg-ivory-cream relative overflow-hidden"
    >
      <div className="bg-ivory-cream relative h-[205px] w-full overflow-hidden sm:h-[235px] lg:h-[256px]">
        {/* Crisp Hairline Floor Line Under Shoes & Hooves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[10px] h-px bg-[#c6963a]/35"
        />

        <div className="relative z-10 h-full w-full">
          <div className="absolute bottom-[10px] left-0 origin-bottom-left scale-[0.76] sm:scale-[0.9] lg:scale-100">
            <div className="baraat-track-conveyor flex w-max">
              <BaraatCastTrack trackKey="primary" />
              <BaraatCastTrack trackKey="clone" />
            </div>
          </div>
        </div>
      </div>

      {/* Royal Seam Transition Into Twilight Footer */}
      <div
        aria-hidden="true"
        className="relative z-20 h-3 w-full border-t border-[#c6963a]/45 bg-gradient-to-b from-[#6e0f2d] via-[#4b091e] to-[#260410]"
      >
        <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#fae4a6]/80 to-transparent" />
      </div>
    </section>
  );
}
