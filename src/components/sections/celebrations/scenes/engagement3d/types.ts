import type * as THREE from "three";

export type HandSide = "L" | "R";

export interface FingerBoneChain {
  proximal: THREE.Bone;
  intermediate: THREE.Bone;
  distal: THREE.Bone;
  tipAnchor: THREE.Object3D;
}

export interface ArmBoneChain {
  clavicle: THREE.Bone;
  upperArm: THREE.Bone;
  forearm: THREE.Bone;
  hand: THREE.Bone;
  thumb: FingerBoneChain;
  index: FingerBoneChain;
  middle: FingerBoneChain;
  ring: FingerBoneChain;
  pinky: FingerBoneChain;
  gripAnchor: THREE.Object3D;
  ringSlot: THREE.Object3D;
  ringTipAnchor: THREE.Object3D;
  ringBaseAnchor: THREE.Object3D;
  /** Bind-pose unit direction vectors in bone-local space */
  upperLocalAxis: THREE.Vector3;
  upperLocalPole: THREE.Vector3;
  forearmLocalAxis: THREE.Vector3;
  forearmLocalPole: THREE.Vector3;
  upperLen: number;
  forearmLen: number;
  /** Hand bind-pose world-aligned basis in hand-local space */
  handRestWorldQuat: THREE.Quaternion;
}

export interface LegBoneChain {
  thigh: THREE.Bone;
  shin: THREE.Bone;
  foot: THREE.Bone;
  toe: THREE.Bone;
  thighLen: number;
  shinLen: number;
}

export interface RiggedCharacter {
  rootGroup: THREE.Group;
  skinnedMesh: THREE.SkinnedMesh;
  skeleton: THREE.Skeleton;
  bones: {
    root: THREE.Bone;
    hips: THREE.Bone;
    spine: THREE.Bone;
    chest: THREE.Bone;
    neck: THREE.Bone;
    head: THREE.Bone;
    jaw: THREE.Bone;
    eyeL: THREE.Object3D;
    eyeR: THREE.Object3D;
    eyelidL: THREE.Mesh;
    eyelidR: THREE.Mesh;
    armL: ArmBoneChain;
    armR: ArmBoneChain;
    legL: LegBoneChain;
    legR: LegBoneChain;
  };
  /** Rest local transforms for deterministic reset on every frame */
  restPose: Map<THREE.Bone, { pos: THREE.Vector3; quat: THREE.Quaternion }>;
  hipHeight: number;
  shoulderHeight: number;
}

export interface FingerPose {
  thumb?: [number, number, number];
  index?: [number, number, number];
  middle?: [number, number, number];
  ring?: [number, number, number];
  pinky?: [number, number, number];
  /** Optional lateral splay on thumb/index/ring */
  thumbSplay?: number;
  ringSplay?: number;
}

export interface EngagementSceneHandles {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  jugal: RiggedCharacter;
  avni: RiggedCharacter;
  family: RiggedCharacter[];
  avniRing: THREE.Group;
  jugalRing: THREE.Group;
  petals: {
    mesh: THREE.Mesh;
    baseX: number;
    baseY: number;
    baseZ: number;
    speedY: number;
    swayAmp: number;
    swayFreq: number;
    rotSpeed: [number, number, number];
    phase: number;
  }[];
  flames: {
    mesh: THREE.Mesh;
    baseScaleY: number;
    phase: number;
  }[];
  motes: {
    mesh: THREE.Mesh;
    baseX: number;
    baseY: number;
    baseZ: number;
    speedY: number;
    driftAmp: number;
    phase: number;
  }[];
  dispose: () => void;
}
