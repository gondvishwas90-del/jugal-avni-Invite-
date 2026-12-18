"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import "./baraat.css";
import {
  BARAAT_RIG,
  type RigBox,
  type SingleArmRig,
  type TwoJointArmRig,
  type TwoJointRig,
} from "./baraatRigData";

const RIG_BASE = "/images/footer/baraat-rig";

const px = (n: number, sc: number) => Math.round(n * sc * 10) / 10;

function SpriteImg({
  part,
  originX,
  originY,
  sc,
  animation = "",
  origin = "50% 10%",
  alt = "",
}: {
  part: RigBox;
  originX: number;
  originY: number;
  sc: number;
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
        left: `${px(part.x - originX, sc)}px`,
        top: `${px(part.y - originY, sc)}px`,
        width: `${px(part.w, sc)}px`,
        height: `${px(part.h, sc)}px`,
        ...(animation ? { animation, transformOrigin: origin } : {}),
      }}
      className="pointer-events-none absolute max-w-none select-none will-change-transform"
    />
  );
}

/**
 * Nested 2-joint articulated walking leg with circular ball-and-socket joint
 * around exact anatomical hipX & kneeX/kneeY pivots.
 */
function TwoJointLeg({
  rig,
  originX,
  originY,
  sc,
  hipAnim,
  kneeAnim,
}: {
  rig: TwoJointRig;
  originX: number;
  originY: number;
  sc: number;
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
        left: `${px(boxLeft - originX, sc)}px`,
        top: `${px(upper.y - originY, sc)}px`,
        width: `${px(boxW, sc)}px`,
        height: `${px(boxH, sc)}px`,
        transformOrigin: `${px(hipX - boxLeft, sc)}px ${px(upper.h * 0.14, sc)}px`,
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
          left: `${px(upper.x - boxLeft, sc)}px`,
          top: 0,
          width: `${px(upper.w, sc)}px`,
          height: `${px(upper.h, sc)}px`,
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
          left: `${px(lower.x - boxLeft, sc)}px`,
          top: `${px(lower.y - upper.y, sc)}px`,
          width: `${px(lower.w, sc)}px`,
          height: `${px(lower.h, sc)}px`,
          transformOrigin: `${px(kneeX - lower.x, sc)}px ${px(kneeY - lower.y, sc)}px`,
          animation: kneeAnim,
        }}
        className="pointer-events-none absolute max-w-none select-none will-change-transform"
      />
    </div>
  );
}

/**
 * Single-pivot forearm/hand sprite anchored inside the moving upper-body layer.
 */
function SingleArmSprite({
  rig,
  originX,
  originY,
  sc,
  animation,
}: {
  rig: SingleArmRig;
  originX: number;
  originY: number;
  sc: number;
  animation: string;
}) {
  const { part, px: pivotX, py: pivotY } = rig;
  return (
    <img
      src={`${RIG_BASE}/${part.file}`}
      alt=""
      width={Math.round(part.w * 0.72)}
      height={Math.round(part.h * 0.72)}
      draggable={false}
      style={{
        left: `${px(part.x - originX, sc)}px`,
        top: `${px(part.y - originY, sc)}px`,
        width: `${px(part.w, sc)}px`,
        height: `${px(part.h, sc)}px`,
        transformOrigin: `${px(pivotX - part.x, sc)}px ${px(pivotY - part.y, sc)}px`,
        animation,
      }}
      className="pointer-events-none absolute max-w-none select-none will-change-transform"
    />
  );
}

/**
 * Nested 2-joint articulated dancing arm with ball-and-socket shoulder (sx, sy)
 * and elbow (ex, ey) pivots inside the moving torso layer.
 */
function TwoJointArm({
  rig,
  originX,
  originY,
  sc,
  shoulderAnim,
  elbowAnim,
}: {
  rig: TwoJointArmRig;
  originX: number;
  originY: number;
  sc: number;
  shoulderAnim: string;
  elbowAnim: string;
}) {
  const { upper, lower, sx, sy, ex, ey } = rig;
  const boxLeft = Math.min(upper.x, lower.x);
  const boxTop = Math.min(upper.y, lower.y);
  const boxW = Math.max(upper.x + upper.w, lower.x + lower.w) - boxLeft;
  const boxH = Math.max(upper.y + upper.h, lower.y + lower.h) - boxTop;

  return (
    <div
      className="pointer-events-none absolute will-change-transform"
      style={{
        left: `${px(boxLeft - originX, sc)}px`,
        top: `${px(boxTop - originY, sc)}px`,
        width: `${px(boxW, sc)}px`,
        height: `${px(boxH, sc)}px`,
        transformOrigin: `${px(sx - boxLeft, sc)}px ${px(sy - boxTop, sc)}px`,
        animation: shoulderAnim,
      }}
    >
      <img
        src={`${RIG_BASE}/${upper.file}`}
        alt=""
        width={Math.round(upper.w * 0.72)}
        height={Math.round(upper.h * 0.72)}
        draggable={false}
        style={{
          left: `${px(upper.x - boxLeft, sc)}px`,
          top: `${px(upper.y - boxTop, sc)}px`,
          width: `${px(upper.w, sc)}px`,
          height: `${px(upper.h, sc)}px`,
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
          left: `${px(lower.x - boxLeft, sc)}px`,
          top: `${px(lower.y - boxTop, sc)}px`,
          width: `${px(lower.w, sc)}px`,
          height: `${px(lower.h, sc)}px`,
          transformOrigin: `${px(ex - lower.x, sc)}px ${px(ey - lower.y, sc)}px`,
          animation: elbowAnim,
        }}
        className="pointer-events-none absolute max-w-none select-none will-change-transform"
      />
    </div>
  );
}

/** Reusable Rigged Walker / Dancer Actor (with articulated upper-body hands welded to torso bounce) */
function RiggedWalkerActor({
  rig,
  soleY,
  sc,
  dur = "1.05s",
  phase = 0,
  upperAnim,
  armBack,
  armFront,
  alt,
}: {
  rig: { upper: RigBox; legL: TwoJointRig; legR: TwoJointRig };
  soleY: number;
  sc: number;
  dur?: string;
  phase?: number;
  upperAnim: string;
  armBack?: ReactNode;
  armFront?: ReactNode;
  alt: string;
}) {
  const half = parseFloat(dur) * 0.5;
  return (
    <div
      className="relative"
      style={{
        width: `${px(rig.upper.w, sc)}px`,
        height: `${px(soleY - rig.upper.y, sc)}px`,
      }}
    >
      <TwoJointLeg
        rig={rig.legR}
        originX={rig.upper.x}
        originY={rig.upper.y}
        sc={sc}
        hipAnim={`rigHipWalk ${dur} linear ${phase - half}s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear ${phase - half}s infinite`}
      />
      <TwoJointLeg
        rig={rig.legL}
        originX={rig.upper.x}
        originY={rig.upper.y}
        sc={sc}
        hipAnim={`rigHipWalk ${dur} linear ${phase}s infinite`}
        kneeAnim={`rigKneeWalk ${dur} linear ${phase}s infinite`}
      />
      <div
        className="pointer-events-none absolute left-0 top-0 will-change-transform"
        style={{
          width: `${px(rig.upper.w, sc)}px`,
          height: `${px(rig.upper.h, sc)}px`,
          transformOrigin: "50% 60%",
          animation: upperAnim,
        }}
      >
        {armBack}
        <SpriteImg
          part={rig.upper}
          originX={rig.upper.x}
          originY={rig.upper.y}
          sc={sc}
          alt={alt}
        />
        {armFront}
      </div>
    </div>
  );
}

/** Reusable Rigged Skirt-Wearing Maiden Actor (walking ankles & articulated dancing hands) */
function RiggedMaidenActor({
  rig,
  soleY,
  sc,
  phase = 0,
  upperAnim = "baraatMarchStep 1.05s ease-in-out infinite",
  armBack,
  armFront,
  alt,
}: {
  rig: { upper: RigBox; footL: RigBox; footR: RigBox };
  soleY: number;
  sc: number;
  phase?: number;
  upperAnim?: string;
  armBack?: ReactNode;
  armFront?: ReactNode;
  alt: string;
}) {
  return (
    <div
      className="relative"
      style={{
        width: `${px(rig.upper.w, sc)}px`,
        height: `${px(soleY - rig.upper.y, sc)}px`,
      }}
    >
      <SpriteImg
        part={rig.footR}
        originX={rig.upper.x}
        originY={rig.upper.y}
        sc={sc}
        animation={`rigFootStep 1.05s ease-in-out ${phase - 0.525}s infinite`}
      />
      <SpriteImg
        part={rig.footL}
        originX={rig.upper.x}
        originY={rig.upper.y}
        sc={sc}
        animation={`rigFootStep 1.05s ease-in-out ${phase}s infinite`}
      />
      <div
        className="pointer-events-none absolute left-0 top-0 will-change-transform"
        style={{
          width: `${px(rig.upper.w, sc)}px`,
          height: `${px(rig.upper.h, sc)}px`,
          transformOrigin: "50% 60%",
          animation: upperAnim,
        }}
      >
        {armBack}
        <SpriteImg
          part={rig.upper}
          originX={rig.upper.x}
          originY={rig.upper.y}
          sc={sc}
          alt={alt}
        />
        {armFront}
      </div>
    </div>
  );
}

/** Groom Jugal on 4-Beat Flexing Decorated White Stallion (Ghodi) */
function RiggedGroomOnHorse() {
  const { upper, legFL, legFR, legHR, legHL } = BARAAT_RIG.horseGroom;
  const soleY = 636;
  const sc = 0.3759;
  const dur = "1.25s";

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w, sc)}px`, height: `${px(soleY - upper.y, sc)}px` }}
    >
      <TwoJointLeg
        rig={legFL}
        originX={upper.x}
        originY={upper.y}
        sc={sc}
        hipAnim={`rigHorseForeHip ${dur} linear 0s infinite`}
        kneeAnim={`rigHorseForeKnee ${dur} linear 0s infinite`}
      />
      <TwoJointLeg
        rig={legHL}
        originX={upper.x}
        originY={upper.y}
        sc={sc}
        hipAnim={`rigHorseHindHip ${dur} linear -0.31s infinite`}
        kneeAnim={`rigHorseHindHock ${dur} linear -0.31s infinite`}
      />
      <TwoJointLeg
        rig={legFR}
        originX={upper.x}
        originY={upper.y}
        sc={sc}
        hipAnim={`rigHorseForeHip ${dur} linear -0.625s infinite`}
        kneeAnim={`rigHorseForeKnee ${dur} linear -0.625s infinite`}
      />
      <TwoJointLeg
        rig={legHR}
        originX={upper.x}
        originY={upper.y}
        sc={sc}
        hipAnim={`rigHorseHindHip ${dur} linear -0.94s infinite`}
        kneeAnim={`rigHorseRaisedHock ${dur} linear -0.94s infinite`}
      />
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        sc={sc}
        animation={`horseBodyWalk ${dur} ease-in-out infinite`}
        alt="Groom Jugal riding decorated white wedding stallion"
      />
    </div>
  );
}

/** Bride Avni in Ornate Gold-Domed Royal Palki Carried by 4 Walking Bearers */
function RiggedBridalDoli() {
  const { upper, legs } = BARAAT_RIG.doli;
  const soleY = 700;
  const sc = 0.3489;
  const dur = "1.05s";

  return (
    <div
      className="relative"
      style={{ width: `${px(upper.w, sc)}px`, height: `${px(soleY - upper.y, sc)}px` }}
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
            sc={sc}
            hipAnim={`rigHipWalk ${dur} linear ${phase}s infinite`}
            kneeAnim={`rigKneeWalk ${dur} linear ${phase}s infinite`}
          />
        );
      })}
      <SpriteImg
        part={upper}
        originX={upper.x}
        originY={upper.y}
        sc={sc}
        animation="palkiBob 0.525s ease-in-out infinite"
        alt="Bride Avni seated inside golden Rajasthani Palki carried by four walking bearers"
      />
    </div>
  );
}

/**
 * One wide (~2020px > 1591px viewport) Royal Rajasthani Baraat with ONLY 1 Groom
 * and ONLY 1 Bridal Palki/Doli per pass, led by Kalash Maiden, Shehnai, Dhol,
 * Manjira, 5 spirited dancing & clapping Baratis, Escort, and Chhatri bearer.
 * Zero duplicate Groom or Bride visible on screen at the same time.
 */
function BaraatCastTrack({ trackKey }: { trackKey: string }) {
  const hideAlt = trackKey === "clone";
  return (
    <div
      key={trackKey}
      className="flex h-[236px] shrink-0 items-end gap-5 pr-24 select-none"
      aria-hidden={hideAlt}
    >
      {/* 1. Welcome Mangal Kalash Maiden */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedMaidenActor
          rig={BARAAT_RIG.kalash}
          soleY={694}
          sc={0.3507}
          upperAnim="baraatMarchStep 1.05s ease-in-out 0s infinite"
          alt="Rajasthani welcome maiden carrying Mangal Kalash"
        />
      </div>

      {/* 2. Sapphire-Jama Shehnai Horn Player */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedWalkerActor
          rig={BARAAT_RIG.shehnai}
          soleY={684}
          sc={0.3008}
          phase={-0.1}
          upperAnim="hornPlayTorso 1.05s ease-in-out -0.1s infinite"
          alt="Shehnai horn player in sapphire jama"
        />
      </div>

      {/* 3. Emerald-Jama Dhol Drummer */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedWalkerActor
          rig={BARAAT_RIG.dhol}
          soleY={672}
          sc={0.3002}
          phase={-0.28}
          upperAnim="dholBounce 0.525s ease-in-out -0.2s infinite"
          armFront={
            <>
              <SingleArmSprite
                rig={BARAAT_RIG.dhol.armR}
                originX={BARAAT_RIG.dhol.upper.x}
                originY={BARAAT_RIG.dhol.upper.y}
                sc={0.3002}
                animation="rigDholStick 1.05s ease-in-out -0.2s infinite"
              />
              <SingleArmSprite
                rig={BARAAT_RIG.dhol.armL}
                originX={BARAAT_RIG.dhol.upper.x}
                originY={BARAAT_RIG.dhol.upper.y}
                sc={0.3002}
                animation="rigDholLeftTap 1.05s ease-in-out -0.2s infinite"
              />
            </>
          }
          alt="Dhol drummer in emerald jama"
        />
      </div>

      {/* 4. Mustard-Jama Manjira Cymbalist */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedWalkerActor
          rig={BARAAT_RIG.manjira}
          soleY={592}
          sc={0.3893}
          phase={-0.42}
          upperAnim="dholBounce 0.55s ease-in-out -0.35s infinite"
          armBack={
            <SingleArmSprite
              rig={BARAAT_RIG.manjira.armR}
              originX={BARAAT_RIG.manjira.upper.x}
              originY={BARAAT_RIG.manjira.upper.y}
              sc={0.3893}
              animation="rigCymbalFar 0.92s ease-in-out -0.35s infinite"
            />
          }
          armFront={
            <SingleArmSprite
              rig={BARAAT_RIG.manjira.armL}
              originX={BARAAT_RIG.manjira.upper.x}
              originY={BARAAT_RIG.manjira.upper.y}
              sc={0.3893}
              animation="rigCymbalNear 0.92s ease-in-out -0.35s infinite"
            />
          }
          alt="Manjira cymbal musician"
        />
      </div>

      {/* 5. Spirited Rani-Pink Dancing Barati */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedWalkerActor
          rig={BARAAT_RIG.dancerPink}
          soleY={705}
          sc={0.279}
          phase={-0.15}
          upperAnim="baraatDancerBounce 0.95s ease-in-out -0.15s infinite"
          armFront={
            <>
              <TwoJointArm
                rig={BARAAT_RIG.dancerPink.armL}
                originX={BARAAT_RIG.dancerPink.upper.x}
                originY={BARAAT_RIG.dancerPink.upper.y}
                sc={0.279}
                shoulderAnim="rigBhangraShoulderL 0.95s ease-in-out -0.15s infinite"
                elbowAnim="rigBhangraElbowL 0.95s ease-in-out -0.15s infinite"
              />
              <TwoJointArm
                rig={BARAAT_RIG.dancerPink.armR}
                originX={BARAAT_RIG.dancerPink.upper.x}
                originY={BARAAT_RIG.dancerPink.upper.y}
                sc={0.279}
                shoulderAnim="rigBhangraShoulderR 0.95s ease-in-out -0.15s infinite"
                elbowAnim="rigBhangraElbowR 0.95s ease-in-out -0.15s infinite"
              />
            </>
          }
          alt="Dancing Rajasthani barati in rani-pink jama"
        />
      </div>

      {/* 6. Saffron-Crimson Lehenga Dancing Family Member */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedMaidenActor
          rig={BARAAT_RIG.dancerSaffron}
          soleY={592}
          sc={0.3895}
          phase={-0.32}
          upperAnim="baraatDancerBounce 1.05s ease-in-out -0.3s infinite"
          armFront={
            <>
              <SingleArmSprite
                rig={BARAAT_RIG.dancerSaffron.armL}
                originX={BARAAT_RIG.dancerSaffron.upper.x}
                originY={BARAAT_RIG.dancerSaffron.upper.y}
                sc={0.3895}
                animation="rigVeilSway 1.05s ease-in-out -0.3s infinite"
              />
              <SingleArmSprite
                rig={BARAAT_RIG.dancerSaffron.armR}
                originX={BARAAT_RIG.dancerSaffron.upper.x}
                originY={BARAAT_RIG.dancerSaffron.upper.y}
                sc={0.3895}
                animation="rigMudraWave 1.05s ease-in-out -0.15s infinite"
              />
            </>
          }
          alt="Dancing family guest in saffron-crimson Bandhani lehenga"
        />
      </div>

      {/* 7. Deep-Teal Clapping Barati */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedWalkerActor
          rig={BARAAT_RIG.dancerTeal}
          soleY={705}
          sc={0.2745}
          phase={-0.5}
          upperAnim="baraatDancerBounce 0.98s ease-in-out -0.5s infinite"
          armBack={
            <SingleArmSprite
              rig={BARAAT_RIG.dancerTeal.armR}
              originX={BARAAT_RIG.dancerTeal.upper.x}
              originY={BARAAT_RIG.dancerTeal.upper.y}
              sc={0.2745}
              animation="rigClapFar 0.98s ease-in-out -0.5s infinite"
            />
          }
          armFront={
            <SingleArmSprite
              rig={BARAAT_RIG.dancerTeal.armL}
              originX={BARAAT_RIG.dancerTeal.upper.x}
              originY={BARAAT_RIG.dancerTeal.upper.y}
              sc={0.2745}
              animation="rigClapNear 0.98s ease-in-out -0.5s infinite"
            />
          }
          alt="Clapping barati in deep teal brocade jama"
        />
      </div>

      {/* 8. Peacock-Teal Clapping Female Guest */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedMaidenActor
          rig={BARAAT_RIG.dancerEmeraldF}
          soleY={592}
          sc={0.3885}
          phase={-0.65}
          upperAnim="baraatDancerBounce 1.02s ease-in-out -0.6s infinite"
          armBack={
            <SingleArmSprite
              rig={BARAAT_RIG.dancerEmeraldF.armR}
              originX={BARAAT_RIG.dancerEmeraldF.upper.x}
              originY={BARAAT_RIG.dancerEmeraldF.upper.y}
              sc={0.3885}
              animation="rigClapFar 1.02s ease-in-out -0.6s infinite"
            />
          }
          armFront={
            <SingleArmSprite
              rig={BARAAT_RIG.dancerEmeraldF.armL}
              originX={BARAAT_RIG.dancerEmeraldF.upper.x}
              originY={BARAAT_RIG.dancerEmeraldF.upper.y}
              sc={0.3885}
              animation="rigClapNear 1.02s ease-in-out -0.6s infinite"
            />
          }
          alt="Clapping female wedding guest in peacock-teal lehenga"
        />
      </div>

      {/* 9. Royal Cobalt Rumal-Waving Barati */}
      <div className="drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedWalkerActor
          rig={BARAAT_RIG.dancerBlue}
          soleY={705}
          sc={0.2712}
          phase={-0.25}
          upperAnim="baraatDancerBounce 0.92s ease-in-out -0.25s infinite"
          armFront={
            <>
              <SingleArmSprite
                rig={BARAAT_RIG.dancerBlue.armR}
                originX={BARAAT_RIG.dancerBlue.upper.x}
                originY={BARAAT_RIG.dancerBlue.upper.y}
                sc={0.2712}
                animation="rigRumalWave 0.92s ease-in-out -0.25s infinite"
              />
              <SingleArmSprite
                rig={BARAAT_RIG.dancerBlue.armL}
                originX={BARAAT_RIG.dancerBlue.upper.x}
                originY={BARAAT_RIG.dancerBlue.upper.y}
                sc={0.2712}
                animation="rigGestureWave 0.92s ease-in-out -0.1s infinite"
              />
            </>
          }
          alt="Barati waving embroidered crimson rumal in cobalt-blue jama"
        />
      </div>

      {/* 10. Cheerful Bearded Escort Leading the Stallion */}
      <div className="ml-2 drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedWalkerActor
          rig={BARAAT_RIG.escort}
          soleY={680}
          sc={0.2984}
          phase={-0.18}
          upperAnim="baraatMarchStep 1.05s ease-in-out -0.18s infinite"
          armFront={
            <TwoJointArm
              rig={BARAAT_RIG.escort.armR}
              originX={BARAAT_RIG.escort.upper.x}
              originY={BARAAT_RIG.escort.upper.y}
              sc={0.2984}
              shoulderAnim="rigCheerShoulder 1.05s ease-in-out -0.18s infinite"
              elbowAnim="rigCheerElbow 1.05s ease-in-out -0.18s infinite"
            />
          }
          alt="Celebrating bearded wedding escort"
        />
      </div>

      {/* 11. Groom Jugal on 4-Beat Walking Decorated White Stallion (Single Groom) */}
      <div className="ml-1 drop-shadow-[0_8px_14px_rgba(64,12,28,0.16)]">
        <RiggedGroomOnHorse />
      </div>

      {/* 12. Royal Crimson Chhatri Parasol Bearer */}
      <div className="-ml-3 drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]">
        <RiggedWalkerActor
          rig={BARAAT_RIG.chhatri}
          soleY={642}
          sc={0.3517}
          phase={-0.42}
          upperAnim="chhatriBob 1.05s ease-in-out -0.42s infinite"
          alt="Royal attendant carrying crimson-and-gold Chhatri"
        />
      </div>

      {/* 13. Bride Avni in Ornate Gold-Domed Royal Palki (Single Bride) */}
      <div className="ml-12 drop-shadow-[0_8px_14px_rgba(64,12,28,0.16)]">
        <RiggedBridalDoli />
      </div>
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
      className="baraat-stage relative overflow-hidden border-y border-[#c6963a]/35 bg-white"
    >
      <div className="relative h-[205px] w-full overflow-hidden bg-white sm:h-[235px] lg:h-[256px]">
        {/* Crisp Hairline Floor Line Under Walking Feet & Hooves */}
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
