import * as THREE from "three";
import type {
  ArmBoneChain,
  FingerBoneChain,
  FingerPose,
  HandSide,
  LegBoneChain,
} from "./types";

const _vS = new THREE.Vector3();
const _vT = new THREE.Vector3();
const _vD = new THREE.Vector3();
const _vDir = new THREE.Vector3();
const _vPole = new THREE.Vector3();
const _vBend = new THREE.Vector3();
const _vE = new THREE.Vector3();
const _vClav = new THREE.Vector3();
const _qParent = new THREE.Quaternion();
const _qWorld = new THREE.Quaternion();
const _mBasis = new THREE.Matrix4();
const _mRest = new THREE.Matrix4();
const _mInvRest = new THREE.Matrix4();
const _xAxis = new THREE.Vector3();
const _yAxis = new THREE.Vector3();
const _zAxis = new THREE.Vector3();

function buildLocalToWorldRotation(
  desiredY: THREE.Vector3,
  desiredZHint: THREE.Vector3,
  restY: THREE.Vector3,
  restZHint: THREE.Vector3
): THREE.Quaternion {
  _yAxis.copy(desiredY).normalize();
  _zAxis
    .copy(desiredZHint)
    .addScaledVector(_yAxis, -desiredZHint.dot(_yAxis));
  if (_zAxis.lengthSq() < 1e-6) {
    _zAxis.set(0, 0, -1).addScaledVector(_yAxis, -_yAxis.z * -1);
    if (_zAxis.lengthSq() < 1e-6) _zAxis.set(1, 0, 0);
  }
  _zAxis.normalize();
  _xAxis.crossVectors(_yAxis, _zAxis).normalize();
  _mBasis.makeBasis(_xAxis, _yAxis, _zAxis);

  _yAxis.copy(restY).normalize();
  _zAxis.copy(restZHint).addScaledVector(_yAxis, -restZHint.dot(_yAxis)).normalize();
  _xAxis.crossVectors(_yAxis, _zAxis).normalize();
  _mRest.makeBasis(_xAxis, _yAxis, _zAxis);
  _mInvRest.copy(_mRest).transpose();

  _mBasis.multiply(_mInvRest);
  return new THREE.Quaternion().setFromRotationMatrix(_mBasis);
}

export interface ArmIKParams {
  arm: ArmBoneChain;
  side: HandSide;
  targetWristWorld: THREE.Vector3;
  elbowPoleWorld: THREE.Vector3;
  targetHandWorldQuat: THREE.Quaternion;
  clavicleFollow?: number;
}

/**
 * Analytical 2-Bone Arm IK with natural clavicle/shoulder follow and elbow pole target.
 * Guarantees the wrist stays anchored to targetWristWorld without elbow flipping.
 */
export function solveArmIK(params: ArmIKParams) {
  const {
    arm,
    side,
    targetWristWorld,
    elbowPoleWorld,
    targetHandWorldQuat,
    clavicleFollow = 0.22,
  } = params;

  // 1. Subtle clavicle follow toward target reach
  if (clavicleFollow > 0 && arm.clavicle.parent) {
    arm.clavicle.parent.updateMatrixWorld(true);
    arm.clavicle.getWorldPosition(_vClav);
    const restDirX = side === "L" ? 1 : -1;
    const toTarget = _vD.copy(targetWristWorld).sub(_vClav).normalize();
    const liftAngle = THREE.MathUtils.clamp(toTarget.y * 0.45, -0.14, 0.28) * clavicleFollow;
    const protractAngle =
      THREE.MathUtils.clamp(toTarget.z * 0.6, -0.25, 0.35) * clavicleFollow * restDirX;
    arm.clavicle.rotation.z = liftAngle * restDirX;
    arm.clavicle.rotation.y = -protractAngle;
    arm.clavicle.updateMatrixWorld(true);
  }

  // 2. Law-of-cosines 2-Bone IK from upperArm shoulder to targetWristWorld
  arm.upperArm.getWorldPosition(_vS);
  const L1 = arm.upperLen;
  const L2 = arm.forearmLen;

  _vD.copy(targetWristWorld).sub(_vS);
  const minDist = Math.abs(L1 - L2) + 0.012;
  const maxDist = (L1 + L2) * 0.985;
  const d = THREE.MathUtils.clamp(_vD.length(), minDist, maxDist);
  _vDir.copy(_vD).normalize();
  _vT.copy(_vS).addScaledVector(_vDir, d);

  const cosAlpha = THREE.MathUtils.clamp(
    (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d),
    -0.999,
    0.999
  );
  const sinAlpha = Math.sqrt(Math.max(0, 1 - cosAlpha * cosAlpha));

  // Orthogonalize elbow pole vector relative to shoulder->wrist line
  _vPole.copy(elbowPoleWorld).sub(_vS);
  _vBend.copy(_vPole).addScaledVector(_vDir, -_vPole.dot(_vDir));
  if (_vBend.lengthSq() < 1e-6) {
    _vBend.set(0, -0.5, -1);
    _vBend.addScaledVector(_vDir, -_vBend.dot(_vDir));
  }
  _vBend.normalize();

  // Compute world elbow position
  _vE.copy(_vS)
    .addScaledVector(_vDir, L1 * cosAlpha)
    .addScaledVector(_vBend, L1 * sinAlpha);

  // 3. Orient upperArm toward elbow E
  const upperDir = _vD.copy(_vE).sub(_vS).normalize();
  const rUpperWorld = buildLocalToWorldRotation(
    upperDir,
    _vBend,
    arm.upperLocalAxis,
    arm.upperLocalPole
  );
  arm.upperArm.parent!.getWorldQuaternion(_qParent);
  arm.upperArm.quaternion.copy(_qParent.invert().multiply(rUpperWorld));
  arm.upperArm.updateMatrixWorld(true);

  // 4. Orient forearm toward wrist T
  arm.forearm.getWorldPosition(_vE);
  const forearmDir = _vD.copy(_vT).sub(_vE).normalize();
  const rForearmWorld = buildLocalToWorldRotation(
    forearmDir,
    _vBend,
    arm.forearmLocalAxis,
    arm.forearmLocalPole
  );
  arm.forearm.parent!.getWorldQuaternion(_qParent);
  arm.forearm.quaternion.copy(_qParent.invert().multiply(rForearmWorld));
  arm.forearm.updateMatrixWorld(true);

  // 5. Orient hand to exact world targetHandWorldQuat
  arm.hand.parent!.getWorldQuaternion(_qParent);
  arm.hand.quaternion.copy(_qParent.invert().multiply(targetHandWorldQuat));
  arm.hand.updateMatrixWorld(true);
}

/**
 * Helper to compute target hand world quaternion from desired palm/finger directions:
 * - fingerDirWorld: where +Y_hand (knuckles -> fingertips) points
 * - dorsalDirWorld: where +Z_hand (back of hand) points
 */
export function makeHandWorldQuat(
  side: HandSide,
  fingerDirWorld: THREE.Vector3,
  dorsalDirWorld: THREE.Vector3
): THREE.Quaternion {
  const y = fingerDirWorld.clone().normalize();
  const z = dorsalDirWorld.clone().addScaledVector(y, -dorsalDirWorld.dot(y));
  if (z.lengthSq() < 1e-6) {
    z.set(0, 1, 0).addScaledVector(y, -y.y);
  }
  z.normalize();
  // In hand-local space: Y × Z = X (works identically for both L and R bases!)
  const x = new THREE.Vector3().crossVectors(y, z).normalize();
  const m = new THREE.Matrix4().makeBasis(x, y, z);
  return _qWorld.setFromRotationMatrix(m).clone();
}

const DEG = Math.PI / 180;

function applyFingerChain(
  chain: FingerBoneChain,
  deg: [number, number, number],
  extraZ = 0,
  extraY = 0
) {
  chain.proximal.rotation.x = -deg[0] * DEG;
  if (extraZ !== 0) chain.proximal.rotation.z += extraZ;
  if (extraY !== 0) chain.proximal.rotation.y += extraY;
  chain.intermediate.rotation.x = -deg[1] * DEG;
  chain.distal.rotation.x = -deg[2] * DEG;
}

export function poseHandFingers(arm: ArmBoneChain, side: HandSide, pose: FingerPose) {
  const sign = side === "L" ? 1 : -1;
  if (pose.thumb) {
    // Thumb flexes around local X + opposes across palm via Y
    arm.thumb.proximal.rotation.x = -pose.thumb[0] * DEG;
    arm.thumb.proximal.rotation.y = sign * (0.45 + (pose.thumbSplay ?? 0));
    arm.thumb.intermediate.rotation.x = -pose.thumb[1] * DEG;
    arm.thumb.distal.rotation.x = -pose.thumb[2] * DEG;
  }
  if (pose.index) {
    applyFingerChain(arm.index, pose.index);
  }
  if (pose.middle) {
    applyFingerChain(arm.middle, pose.middle);
  }
  if (pose.ring) {
    applyFingerChain(arm.ring, pose.ring, pose.ringSplay ?? 0);
  }
  if (pose.pinky) {
    applyFingerChain(arm.pinky, pose.pinky);
  }
  arm.hand.updateMatrixWorld(true);
}

/**
 * Natural walking leg gait synchronized with forward displacement so feet plant cleanly on ground.
 */
export function applyLegWalkPose(
  legL: LegBoneChain,
  legR: LegBoneChain,
  hips: THREE.Bone,
  hipBaseY: number,
  stridePhase: number,
  amplitude: number
) {
  if (amplitude < 0.001) {
    legL.thigh.rotation.x = 0;
    legL.shin.rotation.x = 0;
    legL.foot.rotation.x = 0;
    legR.thigh.rotation.x = 0;
    legR.shin.rotation.x = 0;
    legR.foot.rotation.x = 0;
    hips.position.y = hipBaseY;
    return;
  }

  const sL = Math.sin(stridePhase);
  const sR = Math.sin(stridePhase + Math.PI);

  // Thigh swings forward (-X rotation in character local +Z-facing frame)
  legL.thigh.rotation.x = -sL * 0.34 * amplitude;
  legR.thigh.rotation.x = -sR * 0.34 * amplitude;

  // Knee bends on swing recovery (+X rotation bends shin backward)
  const kneeL = Math.max(0, -Math.cos(stridePhase)) * 0.54 * amplitude;
  const kneeR = Math.max(0, -Math.cos(stridePhase + Math.PI)) * 0.54 * amplitude;
  legL.shin.rotation.x = kneeL;
  legR.shin.rotation.x = kneeR;

  // Ankle keeps foot level at contact and gently plantarflexes at pushoff
  legL.foot.rotation.x = -legL.thigh.rotation.x * 0.45 - kneeL * 0.35;
  legR.foot.rotation.x = -legR.thigh.rotation.x * 0.45 - kneeR * 0.35;

  // Subtle vertical double-support hip bob
  const doubleBob = Math.abs(Math.sin(stridePhase));
  hips.position.y = hipBaseY - (1 - doubleBob) * 0.016 * amplitude;
}
