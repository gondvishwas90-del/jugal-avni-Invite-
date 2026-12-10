import * as THREE from "three";
import { resetCharacterToRestPose } from "./humanRig";
import {
  applyLegWalkPose,
  makeHandWorldQuat,
  poseHandFingers,
  solveArmIK,
} from "./limbIK";
import type {
  EngagementSceneHandles,
  FingerPose,
  HandSide,
  RiggedCharacter,
} from "./types";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _qA = new THREE.Quaternion();
const _qGripLocal = new THREE.Quaternion();
const _vGripLocal = new THREE.Vector3();

/**
 * Calibrated local transform inside handR for holding a ring between thumb & index fingertips.
 * +Y of gripAnchor = ring hole axis (points along +X_hand / radial side so finger enters cleanly between thumb & index).
 * +Z of gripAnchor = dorsal/crown side of ring.
 */
function configureRightGripAnchor(char: RiggedCharacter, handScale: number) {
  const anchor = char.bones.armR.gripAnchor;
  anchor.position.set(-0.021 * handScale, 0.121 * handScale, -0.044 * handScale);
  // Rotate -90 deg around Z so local +Y (ring bore) aligns with +X_hand (radial out toward receiver's finger)
  // Wait: for handR, -X_hand is thumb side and +X_hand is pinky side; let's check both!
  // We want the receiver's finger to enter from the thumb-open side (-X_hand) or pass along -X_hand:
  // If we rotate +90 deg around Z, local +Y points along -X_hand (radial/thumb side, completely clear of palm!).
  anchor.quaternion.setFromEuler(new THREE.Euler(0, 0, Math.PI * 0.5));
}

function posePinchGiverHand(
  char: RiggedCharacter,
  side: HandSide,
  pinchTightness: number // 1 = gripping ring, 0 = released/open
) {
  const arm = side === "L" ? char.bones.armL : char.bones.armR;
  const openDelta = (1 - pinchTightness) * 18;
  const pose: FingerPose = {
    thumb: [24 - openDelta * 0.6, 28 - openDelta * 0.5, 22 - openDelta * 0.4],
    thumbSplay: 0.14 - (1 - pinchTightness) * 0.12,
    index: [24 - openDelta, 34 - openDelta * 0.8, 22 - openDelta * 0.6],
    middle: [48, 56, 36],
    ring: [56, 62, 42],
    pinky: [62, 66, 46],
  };
  poseHandFingers(arm, side, pose);
}

function poseReceivingHand(arm: RiggedCharacter["bones"]["armL"], extendAmount: number) {
  // Ring finger stays straight/presented (0 deg), adjacent fingers softly relaxed down so ring finger is unmistakable
  const curl = extendAmount;
  poseHandFingers(arm, "L", {
    thumb: [16 * curl, 18 * curl, 14 * curl],
    thumbSplay: 0.08,
    index: [24 * curl, 30 * curl, 20 * curl],
    middle: [22 * curl, 28 * curl, 18 * curl],
    ring: [3, 4, 3],
    ringSplay: 0.04,
    pinky: [30 * curl, 36 * curl, 26 * curl],
  });
}

function poseSupportHand(arm: RiggedCharacter["bones"]["armL"], isAvniSupport: boolean) {
  poseHandFingers(arm, "L", {
    thumb: [14, 18, 12],
    thumbSplay: 0.05,
    index: [18, 22, 14],
    middle: [16, 20, 14],
    ring: isAvniSupport ? [6, 8, 6] : [18, 22, 14], // keep Avni's own ring clearly visible!
    pinky: [22, 26, 18],
  });
}

function poseRelaxedStandingArms(
  char: RiggedCharacter,
  swingPhase: number,
  swingAmp: number,
  showRingLift: number
) {
  const isJugal = char.bones.root.parent?.name === "character-jugal";
  const baseZ = char.rootGroup.position.z;
  const baseX = char.rootGroup.position.x;
  const yaw = char.rootGroup.rotation.y;

  const localToWorld = (lx: number, ly: number, lz: number) =>
    new THREE.Vector3(lx, ly, lz)
      .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
      .add(new THREE.Vector3(baseX, 0, baseZ));

  const swingL = Math.sin(swingPhase) * 0.14 * swingAmp;
  const swingR = -Math.sin(swingPhase) * 0.14 * swingAmp;

  // Left hand (either swinging gently at side or poised slightly forward in final frame to show ring)
  const liftZ = lerp(0.06, 0.24, showRingLift);
  const liftY = lerp(0.92, 1.06, showRingLift);
  const liftX = lerp(0.24, isJugal ? 0.16 : 0.15, showRingLift);

  const wristL = localToWorld(liftX, liftY, liftZ + swingL);
  const poleL = localToWorld(0.32, 1.04, -0.28);
  const fDirL = new THREE.Vector3(
    lerp(0.18, -0.1, showRingLift),
    lerp(-0.94, -0.45, showRingLift),
    lerp(0.28, 0.88, showRingLift)
  )
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
    .normalize();
  const dDirL = new THREE.Vector3(
    lerp(0.85, 0.25, showRingLift),
    lerp(0.15, 0.86, showRingLift),
    lerp(0.5, 0.44, showRingLift)
  )
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
    .normalize();

  solveArmIK({
    arm: char.bones.armL,
    side: "L",
    targetWristWorld: wristL,
    elbowPoleWorld: poleL,
    targetHandWorldQuat: makeHandWorldQuat("L", fDirL, dDirL),
    clavicleFollow: 0.12,
  });
  poseHandFingers(char.bones.armL, "L", {
    thumb: [14, 18, 12],
    index: [16, 20, 14],
    middle: [18, 22, 14],
    ring: [10, 12, 8],
    pinky: [22, 26, 18],
  });

  // Right hand
  const rLiftY = lerp(0.92, 1.02, showRingLift * 0.7);
  const rLiftZ = lerp(0.06, 0.2, showRingLift * 0.7);
  const wristR = localToWorld(-0.23, rLiftY, rLiftZ + swingR);
  const poleR = localToWorld(-0.32, 1.04, -0.28);
  const fDirR = new THREE.Vector3(-0.14, lerp(-0.94, -0.62, showRingLift), lerp(0.28, 0.76, showRingLift))
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
    .normalize();
  const dDirR = new THREE.Vector3(-0.85, 0.15, 0.5)
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
    .normalize();

  solveArmIK({
    arm: char.bones.armR,
    side: "R",
    targetWristWorld: wristR,
    elbowPoleWorld: poleR,
    targetHandWorldQuat: makeHandWorldQuat("R", fDirR, dDirR),
    clavicleFollow: 0.12,
  });
  poseHandFingers(char.bones.armR, "R", {
    thumb: [16, 20, 14],
    index: [18, 24, 16],
    middle: [22, 26, 18],
    ring: [24, 28, 20],
    pinky: [28, 32, 22],
  });
}

/**
 * Helper to place giver's right hand via IK so gripAnchor aligns exactly at targetRingWorldPos & targetRingWorldQuat.
 */
function solveGiverRightHandToRing(
  giver: RiggedCharacter,
  targetRingPos: THREE.Vector3,
  targetRingQuat: THREE.Quaternion,
  elbowPoleWorld: THREE.Vector3,
  pinchTightness: number
) {
  posePinchGiverHand(giver, "R", pinchTightness);
  const anchor = giver.bones.armR.gripAnchor;
  _vGripLocal.copy(anchor.position);
  _qGripLocal.copy(anchor.quaternion);

  // targetHandWorldQuat * qGripLocal = targetRingQuat => targetHandWorldQuat = targetRingQuat * inv(qGripLocal)
  const targetHandQuat = targetRingQuat.clone().multiply(_qGripLocal.clone().invert());
  const worldOffset = _vGripLocal.clone().applyQuaternion(targetHandQuat);
  const targetWristPos = targetRingPos.clone().sub(worldOffset);

  solveArmIK({
    arm: giver.bones.armR,
    side: "R",
    targetWristWorld: targetWristPos,
    elbowPoleWorld,
    targetHandWorldQuat: targetHandQuat,
    clavicleFollow: 0.28,
  });
}

function poseClappingFamily(
  fam: RiggedCharacter,
  t: number,
  startDelay: number,
  clapFreq: number
) {
  resetCharacterToRestPose(fam);
  fam.rootGroup.updateMatrixWorld(true);

  const clapBlend = smoothstep(startDelay, startDelay + 0.45, t);
  const fadeOut = 1 - smoothstep(14.5, 15.6, t) * 0.65;
  const active = clapBlend * fadeOut;

  const basePos = fam.rootGroup.position;
  const yaw = fam.rootGroup.rotation.y;
  const toWorld = (lx: number, ly: number, lz: number) =>
    new THREE.Vector3(lx, ly, lz)
      .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
      .add(basePos);

  const phase = Math.max(0, t - startDelay) * clapFreq * Math.PI * 2;
  const clapOpen = active > 0.05 ? (0.5 + 0.5 * Math.sin(phase)) * 0.055 * active : 0.09;

  const wristL = toWorld(lerp(0.185, 0.035 + clapOpen, active), lerp(0.84, 1.18, active), lerp(0.04, 0.26, active));
  const wristR = toWorld(lerp(-0.185, -0.035 - clapOpen, active), lerp(0.84, 1.18, active), lerp(0.04, 0.26, active));
  const poleL = toWorld(0.22, 1.02, -0.18);
  const poleR = toWorld(-0.22, 1.02, -0.18);

  const fL = new THREE.Vector3(lerp(-0.08, -0.25, active), lerp(-0.96, 0.72, active), lerp(0.22, 0.64, active))
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
    .normalize();
  const dL = new THREE.Vector3(lerp(0.88, 0.85, active), 0.15, 0.42)
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
    .normalize();

  const fR = new THREE.Vector3(lerp(0.08, 0.25, active), lerp(-0.96, 0.72, active), lerp(0.22, 0.64, active))
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
    .normalize();
  const dR = new THREE.Vector3(lerp(-0.88, -0.85, active), 0.15, 0.42)
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
    .normalize();

  solveArmIK({
    arm: fam.bones.armL,
    side: "L",
    targetWristWorld: wristL,
    elbowPoleWorld: poleL,
    targetHandWorldQuat: makeHandWorldQuat("L", fL, dL),
    clavicleFollow: 0.15,
  });
  solveArmIK({
    arm: fam.bones.armR,
    side: "R",
    targetWristWorld: wristR,
    elbowPoleWorld: poleR,
    targetHandWorldQuat: makeHandWorldQuat("R", fR, dR),
    clavicleFollow: 0.15,
  });

  fam.bones.head.rotation.x = active * -0.05 * Math.sin(phase * 0.5);
}

/**
 * Deterministic evaluation of the full 16-second Engagement Ring Exchange scene at time `t` in [0, 16].
 */
export function evaluateEngagementScene(
  handles: EngagementSceneHandles,
  tRaw: number,
  isMobile: boolean
) {
  const t = Math.max(0, Math.min(16, tRaw));
  const { jugal, avni, family, avniRing, jugalRing, camera, petals } = handles;

  configureRightGripAnchor(jugal, 0.94);
  configureRightGripAnchor(avni, 0.87);

  resetCharacterToRestPose(jugal);
  resetCharacterToRestPose(avni);

  // Subtle natural blink around 1.8s and 12.2s (never during close-ups)
  const blink1 = Math.exp(-Math.pow((t - 1.75) / 0.08, 2));
  const blink2 = Math.exp(-Math.pow((t - 12.15) / 0.08, 2));
  const blinkVal = Math.max(blink1, blink2);
  jugal.bones.eyelidL.rotation.x = -0.35 + blinkVal * 0.45;
  jugal.bones.eyelidR.rotation.x = -0.35 + blinkVal * 0.45;
  avni.bones.eyelidL.rotation.x = -0.35 + blink1 * 0.42;
  avni.bones.eyelidR.rotation.x = -0.35 + blink1 * 0.42;

  // ---------------------------------------------------------------------------
  // 1. Root Positions, Turns, and Planted Walking Steps (0-3s & 13-16s)
  // ---------------------------------------------------------------------------
  const walkInT = smoothstep(0.0, 2.5, t);
  const openStepT = smoothstep(13.1, 15.3, t);

  const finalOffset = isMobile ? 0.44 : 0.62;
  const jugalX = lerp(-1.18, -0.34, walkInT) - openStepT * (finalOffset - 0.34);
  const avniX = lerp(1.18, 0.34, walkInT) + openStepT * (finalOffset - 0.34);

  const walkZ = lerp(0.06, 0.04, walkInT) + openStepT * 0.06;

  // Facing angles: walk facing inward -> ceremony slightly open -> final frame open toward viewer
  const turnCeremony = smoothstep(1.85, 2.75, t);
  const turnEx2 = smoothstep(7.0, 7.6, t) * (1 - smoothstep(10.7, 11.4, t));
  const turnViewer = smoothstep(13.0, 15.2, t);

  const jugalYaw =
    lerp(Math.PI * 0.49, Math.PI * 0.41, turnCeremony) -
    turnEx2 * 0.14 -
    turnViewer * (Math.PI * 0.27);
  const avniYaw =
    lerp(-Math.PI * 0.49, -Math.PI * 0.41, turnCeremony) +
    turnViewer * (Math.PI * 0.27);

  jugal.rootGroup.position.set(jugalX, 0, walkZ);
  jugal.rootGroup.rotation.y = jugalYaw;
  avni.rootGroup.position.set(avniX, 0, walkZ);
  avni.rootGroup.rotation.y = avniYaw;

  // Synchronized planted leg stride during walk-in (0..2.5s) and gentle step-back (13.1..15.3s)
  const walkVelIn = Math.sin(walkInT * Math.PI) * (t < 2.55 ? 1 : 0);
  const walkVelOut = Math.sin(openStepT * Math.PI) * (t > 13.05 && t < 15.35 ? 0.65 : 0);
  const stridePhaseIn = walkInT * Math.PI * 4;
  const stridePhaseOut = openStepT * Math.PI * 2;
  const activePhase = t < 13 ? stridePhaseIn : stridePhaseOut;
  const activeAmp = t < 13 ? walkVelIn : walkVelOut;

  applyLegWalkPose(
    jugal.bones.legL,
    jugal.bones.legR,
    jugal.bones.hips,
    jugal.hipHeight,
    activePhase,
    activeAmp
  );
  applyLegWalkPose(
    avni.bones.legL,
    avni.bones.legR,
    avni.bones.hips,
    avni.hipHeight,
    activePhase + 0.35,
    activeAmp
  );

  // Subtle natural spine breath (0-15.6s, settling still by 16s)
  const settleStill = 1 - smoothstep(15.2, 15.85, t);
  const breath = Math.sin(t * 2.1) * 0.008 * settleStill;
  jugal.bones.spine.rotation.x = breath;
  avni.bones.spine.rotation.x = breath;

  // ---------------------------------------------------------------------------
  // 2. Head Expressions & Gaze Choreography
  // ---------------------------------------------------------------------------
  if (t < 2.6) {
    // Meeting each other's eyes during walk & stop
    jugal.bones.head.rotation.set(0.03, 0.04, 0);
    avni.bones.head.rotation.set(-0.04, -0.04, 0);
  } else if (t < 7.0) {
    // 2.6-3.0s: Jugal looks down as Avni offers her left hand, stays attentive during ring 1
    const lookDown = smoothstep(2.6, 3.05, t);
    jugal.bones.head.rotation.set(0.26 * lookDown, 0.05, 0);
    avni.bones.head.rotation.set(0.22 * lookDown, -0.05, 0);
  } else if (t < 11.0) {
    // Ring 2: both gaze warmly toward Jugal's offered left hand
    jugal.bones.head.rotation.set(0.24, 0.06, 0);
    avni.bones.head.rotation.set(0.24, -0.06, 0);
  } else if (t < 13.0) {
    // 11-13s: Avni looks up FIRST (11.0-11.55s), Jugal returns her smile (11.35-12.0s)
    const avniLookUp = smoothstep(11.0, 11.55, t);
    const jugalLookUp = smoothstep(11.35, 12.0, t);
    avni.bones.head.rotation.set(lerp(0.22, -0.08, avniLookUp), -0.05, 0.04 * avniLookUp);
    jugal.bones.head.rotation.set(lerp(0.24, 0.03, jugalLookUp), 0.05, -0.03 * jugalLookUp);
    // Warm happy smile expression (gentle cheek/jaw & eyelid crinkle)
    avni.bones.jaw.rotation.x = 0.04 * avniLookUp;
    jugal.bones.jaw.rotation.x = 0.035 * jugalLookUp;
    avni.bones.eyelidL.rotation.x += 0.07 * avniLookUp;
    avni.bones.eyelidR.rotation.x += 0.07 * avniLookUp;
    jugal.bones.eyelidL.rotation.x += 0.06 * jugalLookUp;
    jugal.bones.eyelidR.rotation.x += 0.06 * jugalLookUp;
  } else {
    // 13-16s: Turn warmly toward viewer with gentle proud smile, settling still
    const vLook = smoothstep(13.1, 14.8, t);
    avni.bones.head.rotation.set(lerp(-0.08, -0.02, vLook), lerp(-0.05, 0.14, vLook), 0.03);
    jugal.bones.head.rotation.set(lerp(0.03, 0.0, vLook), lerp(0.05, -0.14, vLook), -0.02);
    avni.bones.jaw.rotation.x = 0.035;
    jugal.bones.jaw.rotation.x = 0.03;
  }

  jugal.rootGroup.updateMatrixWorld(true);
  avni.rootGroup.updateMatrixWorld(true);

  // ---------------------------------------------------------------------------
  // 3. Arm IK + Finger Posing + Ring Attachment Transfers
  // ---------------------------------------------------------------------------
  // Ring 1 release timestamp = 5.65s; Ring 2 release timestamp = 9.70s
  const RING1_RELEASE_T = 5.65;
  const RING2_RELEASE_T = 9.7;

  // Helper to attach ring preserving world transform on exact transition or locking to bone anchor
  const setRingParent = (
    ring: THREE.Group,
    parentObj: THREE.Object3D,
    isFinalRestOnFinger: boolean
  ) => {
    if (ring.parent !== parentObj) {
      if (isFinalRestOnFinger) {
        parentObj.add(ring);
        ring.position.set(0, 0, 0);
        ring.quaternion.identity();
      } else {
        parentObj.add(ring);
        ring.position.set(0, 0, 0);
        ring.quaternion.identity();
      }
    } else {
      ring.position.set(0, 0, 0);
      ring.quaternion.identity();
    }
  };

  if (t < 2.65) {
    // Walk-in arms: Jugal carries Avni's ring ready in right hand; Avni swings gently
    poseRelaxedStandingArms(jugal, stridePhaseIn, walkVelIn, 0);
    poseRelaxedStandingArms(avni, stridePhaseIn + 0.35, walkVelIn, 0);
    // Keep Jugal's right hand gently poised forward holding ring ready near waist/chest as he stops
    const prepBlend = smoothstep(2.1, 2.65, t);
    if (prepBlend > 0.01) {
      posePinchGiverHand(jugal, "R", 1.0);
    }
    setRingParent(avniRing, jugal.bones.armR.gripAnchor, false);
    // Ring 2 waits inside Avni's right-hand grip (lightly tucked near waist/palmar hold until Exchange 2)
    setRingParent(jugalRing, avni.bones.armR.gripAnchor, false);
    jugalRing.visible = false; // subtle: Avni reveals/presents Ring 2 from her palm/side as Exchange 2 begins
  } else if (t < 7.0) {
    // -------------------------------------------------------------------------
    // EXCHANGE 1 (2.65-7.0s): Jugal places Avni's Ring onto Avni's Left Ring Finger
    // -------------------------------------------------------------------------
    const offerBlend = smoothstep(2.65, 3.25, t);
    const lowerBlend = smoothstep(6.75, 7.0, t);

    // 1) Pose Avni's Left Hand (Receiver) offering left ring finger in center-foreground
    const avniWristPos = new THREE.Vector3(
      lerp(0.24, 0.11, offerBlend),
      lerp(0.92, 1.075, offerBlend) - lowerBlend * 0.03,
      lerp(0.10, 0.21, offerBlend)
    );
    const avniPole = new THREE.Vector3(0.38, 0.94, 0.06);
    const avniFDir = new THREE.Vector3(-0.84, 0.07, 0.54).normalize();
    const avniDDir = new THREE.Vector3(0.16, 0.92, 0.36).normalize();

    solveArmIK({
      arm: avni.bones.armL,
      side: "L",
      targetWristWorld: avniWristPos,
      elbowPoleWorld: avniPole,
      targetHandWorldQuat: makeHandWorldQuat("L", avniFDir, avniDDir),
      clavicleFollow: 0.24,
    });
    poseReceivingHand(avni.bones.armL, offerBlend);
    avni.rootGroup.updateMatrixWorld(true);

    // Keep Avni's Right Hand resting gracefully by her hip/waist ready with Ring 2
    solveArmIK({
      arm: avni.bones.armR,
      side: "R",
      targetWristWorld: new THREE.Vector3(0.41, 0.92, -0.05),
      elbowPoleWorld: new THREE.Vector3(0.48, 1.05, -0.26),
      targetHandWorldQuat: makeHandWorldQuat(
        "R",
        new THREE.Vector3(-0.25, -0.88, 0.35),
        new THREE.Vector3(-0.4, 0.25, 0.88)
      ),
      clavicleFollow: 0.1,
    });
    poseHandFingers(avni.bones.armR, "R", {
      thumb: [24, 28, 20],
      index: [28, 34, 24],
      middle: [32, 38, 26],
      ring: [34, 40, 28],
      pinky: [38, 44, 30],
    });
    setRingParent(jugalRing, avni.bones.armR.gripAnchor, false);
    jugalRing.visible = false;

    // 2) Pose Jugal's Left Hand supporting Avni's left palm/wrist from underneath
    const jugalSupportPos = avniWristPos.clone().add(new THREE.Vector3(-0.075, -0.052, -0.032));
    solveArmIK({
      arm: jugal.bones.armL,
      side: "L",
      targetWristWorld: jugalSupportPos,
      elbowPoleWorld: new THREE.Vector3(-0.34, 0.92, -0.22),
      targetHandWorldQuat: makeHandWorldQuat(
        "L",
        new THREE.Vector3(0.68, 0.28, 0.67),
        new THREE.Vector3(0.22, -0.94, 0.24) // palm faces UP cradling Avni's palm!
      ),
      clavicleFollow: 0.22,
    });
    poseSupportHand(jugal.bones.armL, false);

    // 3) Read Avni's EXACT Ring Finger Tip & Base world coordinates + axial basis!
    avni.bones.armL.ringTipAnchor.getWorldPosition(_vA); // P_tip
    avni.bones.armL.ringBaseAnchor.getWorldPosition(_vB); // P_base
    const fingerAxis = _vC.copy(_vB).sub(_vA).normalize(); // Tip -> Base direction
    avni.bones.armL.ring.proximal.getWorldQuaternion(_qA);
    const fingerDorsal = new THREE.Vector3(0, 0, 1).applyQuaternion(_qA).normalize();

    // Target orientation of the ring: hole axis (+Y_ring) == fingerAxis, crown (+Z_ring) == fingerDorsal
    const targetRingQuat = makeHandWorldQuat("L", fingerAxis, fingerDorsal);
    // Wait: makeHandWorldQuat aligns +Y to first arg and +Z to second arg! Let's double check:
    // +Y_ring = fingerAxis (along finger), +Z_ring = fingerDorsal (diamond on top of finger)! YES!

    // Compute Ring 1 slide progress along finger axis:
    // 2.65-3.85: approach in front of fingertip (-4.5cm -> -1.6cm)
    // 3.85-4.35: enter fingertip (-1.6cm -> +0.8cm)
    // 4.35-5.65: slide over knuckle to base (P_tip + 0.8cm -> P_base)
    const tipDist = _vB.distanceTo(_vA); // ~0.064m
    let ringPos: THREE.Vector3;
    let pinchTight = 1.0;

    if (t < 3.85) {
      const a = smoothstep(2.65, 3.85, t);
      const offsetFromTip = lerp(-0.062, -0.015, a);
      ringPos = _vA.clone().addScaledVector(fingerAxis, offsetFromTip);
    } else if (t < 4.35) {
      const a = smoothstep(3.85, 4.35, t);
      const offsetFromTip = lerp(-0.015, 0.008, a);
      ringPos = _vA.clone().addScaledVector(fingerAxis, offsetFromTip);
    } else if (t < RING1_RELEASE_T) {
      const a = smoothstep(4.35, RING1_RELEASE_T, t);
      const offsetFromTip = lerp(0.008, tipDist, a);
      ringPos = _vA.clone().addScaledVector(fingerAxis, offsetFromTip);
    } else {
      // Released! Ring stays at P_base attached directly to Avni's ring1L bone!
      ringPos = _vB.clone();
      const rel = smoothstep(RING1_RELEASE_T, 6.25, t);
      pinchTight = 1 - rel;
      // Withdraw Jugal's right hand gently back along -fingerAxis + slightly toward camera/left
      const withdraw = smoothstep(5.72, 6.45, t);
      ringPos
        .addScaledVector(fingerAxis, -withdraw * 0.095)
        .add(new THREE.Vector3(-withdraw * 0.045, withdraw * 0.035, withdraw * 0.035));
    }

    solveGiverRightHandToRing(
      jugal,
      ringPos,
      targetRingQuat,
      new THREE.Vector3(-0.34, 0.96, 0.24),
      pinchTight
    );

    if (t < RING1_RELEASE_T) {
      setRingParent(avniRing, jugal.bones.armR.gripAnchor, false);
    } else {
      // Transfer attachment from Jugal's right grip to Avni's ring1L ringSlot!
      setRingParent(avniRing, avni.bones.armL.ringSlot, true);
    }
  } else if (t < 11.0) {
    // -------------------------------------------------------------------------
    // EXCHANGE 2 (7.0-11.0s): Avni places Jugal's Ring onto Jugal's Left Ring Finger
    // -------------------------------------------------------------------------
    const offerBlend = smoothstep(7.0, 7.55, t);
    const relaxEnd = smoothstep(10.75, 11.0, t);

    // Keep Avni's Ring 1 permanently seated on her left ring finger!
    setRingParent(avniRing, avni.bones.armL.ringSlot, true);

    // 1) Pose Jugal's Left Hand (Receiver) offering left ring finger clearly in center
    const jugalWristPos = new THREE.Vector3(
      lerp(-0.20, -0.135, offerBlend),
      lerp(1.03, 1.11, offerBlend) - relaxEnd * 0.02,
      lerp(0.16, 0.22, offerBlend)
    );
    const jugalPole = new THREE.Vector3(-0.38, 0.94, 0.06);
    const jugalFDir = new THREE.Vector3(0.84, 0.06, 0.54).normalize();
    const jugalDDir = new THREE.Vector3(-0.12, 0.9, 0.42).normalize();

    solveArmIK({
      arm: jugal.bones.armL,
      side: "L",
      targetWristWorld: jugalWristPos,
      elbowPoleWorld: jugalPole,
      targetHandWorldQuat: makeHandWorldQuat("L", jugalFDir, jugalDDir),
      clavicleFollow: 0.25,
    });
    poseReceivingHand(jugal.bones.armL, offerBlend * 1.15);

    // Keep Jugal's Right Hand relaxed gracefully at his side
    solveArmIK({
      arm: jugal.bones.armR,
      side: "R",
      targetWristWorld: new THREE.Vector3(-0.42, 0.93, 0.02),
      elbowPoleWorld: new THREE.Vector3(-0.5, 1.04, -0.22),
      targetHandWorldQuat: makeHandWorldQuat(
        "R",
        new THREE.Vector3(0.25, -0.9, 0.32),
        new THREE.Vector3(-0.4, 0.22, 0.88)
      ),
      clavicleFollow: 0.1,
    });
    poseHandFingers(jugal.bones.armR, "R", {
      thumb: [16, 20, 14],
      index: [20, 26, 18],
      middle: [24, 28, 20],
      ring: [26, 30, 20],
      pinky: [30, 34, 24],
    });
    jugal.rootGroup.updateMatrixWorld(true);

    // 2) Pose Avni's Left Hand cradling underneath Jugal's wrist/palm — clear of his ring finger while keeping Avni's own ring visible!
    const avniSupportPos = jugalWristPos.clone().add(new THREE.Vector3(0.065, -0.064, -0.026));
    solveArmIK({
      arm: avni.bones.armL,
      side: "L",
      targetWristWorld: avniSupportPos,
      elbowPoleWorld: new THREE.Vector3(0.36, 0.92, 0.14),
      targetHandWorldQuat: makeHandWorldQuat(
        "L",
        new THREE.Vector3(-0.74, 0.18, 0.65),
        new THREE.Vector3(-0.18, 0.56, 0.8) // tilted toward camera so Avni's ring shines clearly!
      ),
      clavicleFollow: 0.22,
    });
    poseSupportHand(avni.bones.armL, true);

    // 3) Read Jugal's EXACT Ring Finger Tip & Base world coordinates!
    jugal.bones.armL.ringTipAnchor.getWorldPosition(_vA); // P_tip
    jugal.bones.armL.ringBaseAnchor.getWorldPosition(_vB); // P_base
    const fingerAxis = _vC.copy(_vB).sub(_vA).normalize(); // Tip -> Base
    jugal.bones.armL.ring.proximal.getWorldQuaternion(_qA);
    const fingerDorsal = new THREE.Vector3(0, 0, 1).applyQuaternion(_qA).normalize();
    // Negate fingerAxis for Avni's right-hand grip so her wrist stays cleanly on the +X (Avni) side!
    const targetRingQuat = makeHandWorldQuat("L", fingerAxis.clone().negate(), fingerDorsal);

    const tipDist = _vB.distanceTo(_vA);
    let ringPos: THREE.Vector3;
    let pinchTight = 1.0;

    if (t < 7.85) {
      const a = smoothstep(7.0, 7.85, t);
      const offsetFromTip = lerp(-0.062, -0.015, a);
      ringPos = _vA.clone().addScaledVector(fingerAxis, offsetFromTip);
    } else if (t < 8.4) {
      const a = smoothstep(7.85, 8.4, t);
      const offsetFromTip = lerp(-0.015, 0.008, a);
      ringPos = _vA.clone().addScaledVector(fingerAxis, offsetFromTip);
    } else if (t < RING2_RELEASE_T) {
      const a = smoothstep(8.4, RING2_RELEASE_T, t);
      const offsetFromTip = lerp(0.008, tipDist, a);
      ringPos = _vA.clone().addScaledVector(fingerAxis, offsetFromTip);
    } else {
      ringPos = _vB.clone();
      const rel = smoothstep(RING2_RELEASE_T, 10.3, t);
      pinchTight = 1 - rel;
      const withdraw = smoothstep(9.75, 10.45, t);
      ringPos
        .addScaledVector(fingerAxis, -withdraw * 0.095)
        .add(new THREE.Vector3(withdraw * 0.045, withdraw * 0.035, withdraw * 0.035));
    }

    jugalRing.visible = true;
    solveGiverRightHandToRing(
      avni,
      ringPos,
      targetRingQuat,
      new THREE.Vector3(0.50, 1.02, -0.14),
      pinchTight
    );

    if (t < RING2_RELEASE_T) {
      setRingParent(jugalRing, avni.bones.armR.gripAnchor, false);
    } else {
      setRingParent(jugalRing, jugal.bones.armL.ringSlot, true);
    }
  } else {
    // -------------------------------------------------------------------------
    // 11.0-16.0s: Both Rings Permanently Seated on Respective Left Ring Fingers
    // -------------------------------------------------------------------------
    setRingParent(avniRing, avni.bones.armL.ringSlot, true);
    setRingParent(jugalRing, jugal.bones.armL.ringSlot, true);
    jugalRing.visible = true;

    const showFinal = smoothstep(13.0, 14.8, t);
    poseRelaxedStandingArms(jugal, stridePhaseOut, walkVelOut, lerp(0.65, 0.95, showFinal));
    poseRelaxedStandingArms(avni, stridePhaseOut + 0.35, walkVelOut, lerp(0.65, 0.95, showFinal));
  }

  jugal.rootGroup.updateMatrixWorld(true);
  avni.rootGroup.updateMatrixWorld(true);

  // ---------------------------------------------------------------------------
  // 4. Background Family Members (Clear Silhouettes, Staggered Clapping 11-13s)
  // ---------------------------------------------------------------------------
  poseClappingFamily(family[0], t, 11.15, 2.55);
  poseClappingFamily(family[1], t, 11.42, 2.85);
  poseClappingFamily(family[2], t, 11.68, 2.4);

  // ---------------------------------------------------------------------------
  // 5. Drifting Rose Petals (11.0s -> 15.8s, strictly behind couple z < -0.45)
  // ---------------------------------------------------------------------------
  const petalsActive = t >= 10.95;
  const petalFade = smoothstep(10.95, 11.6, t) * (1 - smoothstep(15.4, 16.0, t) * 0.25);
  for (const p of petals) {
    if (!petalsActive) {
      p.mesh.visible = false;
      continue;
    }
    p.mesh.visible = true;
    const dt = t - 10.95;
    const fallY = ((p.baseY - dt * p.speedY - 0.15) % 2.3 + 2.3) % 2.3 + 0.15;
    const swayX = Math.sin(dt * p.swayFreq + p.phase) * p.swayAmp;
    p.mesh.position.set(p.baseX + swayX, fallY, p.baseZ);
    p.mesh.rotation.set(
      dt * p.rotSpeed[0] + p.phase,
      dt * p.rotSpeed[1],
      dt * p.rotSpeed[2]
    );
    p.mesh.scale.setScalar(0.85 * petalFade + 0.15);
  }

  // ---------------------------------------------------------------------------
  // 6. Camera Framing (Desktop 16:9 vs Mobile Portrait Composition)
  // ---------------------------------------------------------------------------
  const camPos = _vA;
  const camTarget = _vB;
  let fov = isMobile ? 44 : 38;

  if (t < 3.0) {
    // Opening medium shot: couple walking in & meeting eyes
    const p = smoothstep(0.0, 2.8, t);
    if (isMobile) {
      camPos.set(0, lerp(1.32, 1.26, p), lerp(3.2, 2.78, p));
      camTarget.set(0, lerp(1.12, 1.16, p), 0.06);
      fov = 44;
    } else {
      camPos.set(0, lerp(1.34, 1.28, p), lerp(2.55, 2.15, p));
      camTarget.set(0, lerp(1.18, 1.22, p), 0.06);
      fov = 38;
    }
  } else if (t < 7.0) {
    // 3/4 Medium-Close Two-Shot 1: Jugal placing Avni's ring (couple faces + hands framed cleanly)
    const dolly = smoothstep(3.0, 6.8, t);
    if (isMobile) {
      camPos.set(lerp(-0.22, -0.18, dolly), 1.30, lerp(1.78, 1.66, dolly));
      camTarget.set(0.02, 1.20, 0.08);
      fov = 42;
    } else {
      camPos.set(lerp(-0.24, -0.20, dolly), 1.32, lerp(1.52, 1.42, dolly));
      camTarget.set(0.02, 1.23, 0.08);
      fov = 37;
    }
  } else if (t < 11.0) {
    // 3/4 Medium-Close Two-Shot 2: Avni placing Jugal's ring (couple faces + hands framed cleanly)
    const dolly = smoothstep(7.0, 10.8, t);
    if (isMobile) {
      camPos.set(lerp(0.22, 0.18, dolly), 1.30, lerp(1.78, 1.66, dolly));
      camTarget.set(-0.02, 1.20, 0.08);
      fov = 42;
    } else {
      camPos.set(lerp(0.24, 0.20, dolly), 1.32, lerp(1.52, 1.42, dolly));
      camTarget.set(-0.02, 1.23, 0.08);
      fov = 37;
    }
  } else if (t < 13.0) {
    // 11-13s: Return to medium shot for smiles, family applause, rose petals
    const p = smoothstep(11.0, 12.6, t);
    if (isMobile) {
      camPos.set(0, 1.28, lerp(2.7, 2.82, p));
      camTarget.set(0, 1.18, 0.0);
      fov = 44;
    } else {
      camPos.set(0, 1.32, lerp(2.1, 2.2, p));
      camTarget.set(0, 1.24, 0.0);
      fov = 38;
    }
  } else {
    // 13-16s: Ease back smoothly for final upright invitation portrait
    const ease = smoothstep(13.0, 15.4, t);
    if (isMobile) {
      camPos.set(0, lerp(1.28, 1.18, ease), lerp(2.82, 3.65, ease));
      camTarget.set(0, lerp(1.18, 0.84, ease), 0.0);
      fov = lerp(44, 45, ease);
    } else {
      camPos.set(0, lerp(1.32, 1.28, ease), lerp(2.2, 2.95, ease));
      camTarget.set(0, lerp(1.24, 1.14, ease), 0.0);
      fov = lerp(38, 39, ease);
    }
  }

  camera.position.copy(camPos);
  camera.fov = fov;
  camera.lookAt(camTarget);
  camera.updateProjectionMatrix();
}
