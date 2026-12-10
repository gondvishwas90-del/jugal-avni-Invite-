import * as THREE from "three";
import type { EngagementPBRMaterialSet } from "./pbrTextures";
import type {
  ArmBoneChain,
  FingerBoneChain,
  HandSide,
  LegBoneChain,
  RiggedCharacter,
} from "./types";

interface SkinnedPart {
  positions: number[];
  normals: number[];
  uvs: number[];
  skinIndices: number[];
  skinWeights: number[];
  indices: number[];
  materialIndex: number;
}

class SkinnedGeometryAccumulator {
  private parts: SkinnedPart[] = [];

  addLoft(
    rings: {
      center: THREE.Vector3;
      rx: number;
      rz: number;
      axisX: THREE.Vector3;
      axisZ: THREE.Vector3;
      weights: [number, number][];
      v: number;
      shapeFn?: (theta: number) => number;
    }[],
    radialSegs: number,
    materialIndex: number,
    capStart = false,
    capEnd = false
  ) {
    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    const skinIndices: number[] = [];
    const skinWeights: number[] = [];
    const indices: number[] = [];

    const ringCount = rings.length;
    const cols = radialSegs + 1;

    const pushWeights = (wList: [number, number][]) => {
      const padded: [number, number][] = [
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ];
      let sum = 0;
      for (let i = 0; i < Math.min(4, wList.length); i++) {
        padded[i] = [wList[i][0], wList[i][1]];
        sum += wList[i][1];
      }
      const inv = sum > 0 ? 1 / sum : 1;
      for (let i = 0; i < 4; i++) {
        skinIndices.push(padded[i][0]);
        skinWeights.push(padded[i][1] * inv);
      }
    };

    for (let r = 0; r < ringCount; r++) {
      const ring = rings[r];
      for (let s = 0; s <= radialSegs; s++) {
        const u = s / radialSegs;
        const theta = u * Math.PI * 2;
        const mod = ring.shapeFn ? ring.shapeFn(theta) : 1;
        const cx = Math.cos(theta) * ring.rx * mod;
        const cz = Math.sin(theta) * ring.rz * mod;

        const px = ring.center.x + ring.axisX.x * cx + ring.axisZ.x * cz;
        const py = ring.center.y + ring.axisX.y * cx + ring.axisZ.y * cz;
        const pz = ring.center.z + ring.axisX.z * cx + ring.axisZ.z * cz;

        positions.push(px, py, pz);
        normals.push(0, 1, 0); // computed smoothly below
        uvs.push(u, ring.v);
        pushWeights(ring.weights);
      }
    }

    // Detect whether ring progression + radial basis produces inward-pointing triangles
    let invertWinding = false;
    if (ringCount >= 2 && radialSegs >= 3) {
      const rTest = Math.min(Math.floor((ringCount - 1) / 2), ringCount - 2);
      const a0 = rTest * cols;
      const b0 = a0 + cols;
      const d0 = a0 + 1;
      const pA = new THREE.Vector3(positions[a0 * 3], positions[a0 * 3 + 1], positions[a0 * 3 + 2]);
      const pB = new THREE.Vector3(positions[b0 * 3], positions[b0 * 3 + 1], positions[b0 * 3 + 2]);
      const pD = new THREE.Vector3(positions[d0 * 3], positions[d0 * 3 + 1], positions[d0 * 3 + 2]);
      const e1 = pB.clone().sub(pA);
      const e2 = pD.clone().sub(pA);
      const faceN = new THREE.Vector3().crossVectors(e1, e2);
      const radialOut = pA.clone().sub(rings[rTest].center);
      if (faceN.dot(radialOut) < 0) {
        invertWinding = true;
      }
    }

    for (let r = 0; r < ringCount - 1; r++) {
      for (let s = 0; s < radialSegs; s++) {
        const a = r * cols + s;
        const b = a + cols;
        const c = b + 1;
        const d = a + 1;
        if (invertWinding) {
          indices.push(a, d, b);
          indices.push(b, d, c);
        } else {
          indices.push(a, b, d);
          indices.push(b, c, d);
        }
      }
    }

    if (capStart && ringCount >= 2) {
      const first = rings[0];
      const next = rings[1];
      const capDir = first.center.clone().sub(next.center);
      const capIdx = positions.length / 3;
      positions.push(first.center.x, first.center.y, first.center.z);
      normals.push(0, -1, 0);
      uvs.push(0.5, first.v);
      pushWeights(first.weights);
      const p0 = new THREE.Vector3(positions[0], positions[1], positions[2]);
      const p1 = new THREE.Vector3(positions[3], positions[4], positions[5]);
      const triN = new THREE.Vector3().crossVectors(
        p1.clone().sub(first.center),
        p0.clone().sub(first.center)
      );
      const flipCap = triN.dot(capDir) < 0;
      for (let s = 0; s < radialSegs; s++) {
        if (flipCap) {
          indices.push(capIdx, s, s + 1);
        } else {
          indices.push(capIdx, s + 1, s);
        }
      }
    }

    if (capEnd && ringCount >= 2) {
      const last = rings[ringCount - 1];
      const prev = rings[ringCount - 2];
      const capDir = last.center.clone().sub(prev.center);
      const base = (ringCount - 1) * cols;
      const capIdx = positions.length / 3;
      positions.push(last.center.x, last.center.y, last.center.z);
      normals.push(0, 1, 0);
      uvs.push(0.5, last.v);
      pushWeights(last.weights);
      const p0 = new THREE.Vector3(
        positions[base * 3],
        positions[base * 3 + 1],
        positions[base * 3 + 2]
      );
      const p1 = new THREE.Vector3(
        positions[(base + 1) * 3],
        positions[(base + 1) * 3 + 1],
        positions[(base + 1) * 3 + 2]
      );
      const triN = new THREE.Vector3().crossVectors(
        p0.clone().sub(last.center),
        p1.clone().sub(last.center)
      );
      const flipCap = triN.dot(capDir) < 0;
      for (let s = 0; s < radialSegs; s++) {
        if (flipCap) {
          indices.push(capIdx, base + s + 1, base + s);
        } else {
          indices.push(capIdx, base + s, base + s + 1);
        }
      }
    }

    // Compute smooth vertex normals
    const tempGeo = new THREE.BufferGeometry();
    tempGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    tempGeo.setIndex(indices);
    tempGeo.computeVertexNormals();
    const normAttr = tempGeo.getAttribute("normal") as THREE.BufferAttribute;
    const computedNormals = Array.from(normAttr.array);
    tempGeo.dispose();

    this.parts.push({
      positions,
      normals: computedNormals,
      uvs,
      skinIndices,
      skinWeights,
      indices,
      materialIndex,
    });
  }

  addRigidGeometry(
    geo: THREE.BufferGeometry,
    weights: [number, number][],
    materialIndex: number,
    transform?: THREE.Matrix4
  ) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (transform) {
      g.applyMatrix4(transform);
    }
    g.computeVertexNormals();
    const posAttr = g.getAttribute("position") as THREE.BufferAttribute;
    const normAttr = g.getAttribute("normal") as THREE.BufferAttribute;
    const uvAttr = g.getAttribute("uv") as THREE.BufferAttribute | undefined;

    const count = posAttr.count;
    const positions = Array.from(posAttr.array);
    const normals = Array.from(normAttr.array);
    const uvs: number[] = [];
    const skinIndices: number[] = [];
    const skinWeights: number[] = [];
    const indices: number[] = [];

    const padded: [number, number][] = [
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
    ];
    let sum = 0;
    for (let i = 0; i < Math.min(4, weights.length); i++) {
      padded[i] = [weights[i][0], weights[i][1]];
      sum += weights[i][1];
    }
    const inv = sum > 0 ? 1 / sum : 1;

    for (let i = 0; i < count; i++) {
      uvs.push(uvAttr ? uvAttr.getX(i) : 0.5, uvAttr ? uvAttr.getY(i) : 0.5);
      for (let k = 0; k < 4; k++) {
        skinIndices.push(padded[k][0]);
        skinWeights.push(padded[k][1] * inv);
      }
      indices.push(i);
    }

    g.dispose();

    this.parts.push({
      positions,
      normals,
      uvs,
      skinIndices,
      skinWeights,
      indices,
      materialIndex,
    });
  }

  build(): THREE.BufferGeometry {
    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    const skinIndices: number[] = [];
    const skinWeights: number[] = [];
    const indices: number[] = [];
    const groups: { start: number; count: number; materialIndex: number }[] = [];

    // Sort parts by materialIndex so groups stay compact
    const sorted = [...this.parts].sort((a, b) => a.materialIndex - b.materialIndex);

    let vertexOffset = 0;
    let indexOffset = 0;

    for (const part of sorted) {
      const vCount = part.positions.length / 3;
      positions.push(...part.positions);
      normals.push(...part.normals);
      uvs.push(...part.uvs);
      skinIndices.push(...part.skinIndices);
      skinWeights.push(...part.skinWeights);

      const start = indexOffset;
      for (let i = 0; i < part.indices.length; i++) {
        indices.push(part.indices[i] + vertexOffset);
      }
      const count = part.indices.length;

      const lastGroup = groups[groups.length - 1];
      if (lastGroup && lastGroup.materialIndex === part.materialIndex) {
        lastGroup.count += count;
      } else {
        groups.push({ start, count, materialIndex: part.materialIndex });
      }

      vertexOffset += vCount;
      indexOffset += count;
    }

    const out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    out.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    out.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    out.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(skinIndices, 4));
    out.setAttribute("skinWeight", new THREE.Float32BufferAttribute(skinWeights, 4));
    out.setIndex(indices);
    for (const grp of groups) {
      out.addGroup(grp.start, grp.count, grp.materialIndex);
    }
    out.computeBoundingSphere();
    return out;
  }
}

function createSculptedHeadGeometry(
  headRadiusX: number,
  headRadiusY: number,
  headRadiusZ: number,
  isFemale: boolean
): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 36, 28);
  const pos = geo.getAttribute("position") as THREE.BufferAttribute;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const x = v.x;
    const y = v.y;
    const z = v.z;

    // Anatomical cranium + tapered jaw
    let sx = headRadiusX;
    const sy = headRadiusY;
    let sz = headRadiusZ;

    if (y < 0) {
      // Taper jaw smoothly downward toward chin
      const jawT = Math.min(1, -y);
      const narrow = isFemale ? 0.42 : 0.34;
      sx *= 1 - jawT * narrow;
      if (z > 0) {
        sz *= 1 - jawT * 0.14;
      } else {
        // Back of neck/skull tapers inward
        sz *= 1 - jawT * 0.45;
      }
    }

    const px = x * sx;
    let py = y * sy;
    let pz = z * sz;

    // Subtle zygomatic cheekbones (around y ~ -0.18, x ~ +/-0.55, z > 0.35)
    if (z > 0.25) {
      const cheek =
        Math.exp(-Math.pow((y + 0.16) / 0.24, 2)) *
        Math.exp(-Math.pow((Math.abs(x) - 0.46) / 0.24, 2)) *
        Math.max(0, z);
      pz += cheek * (isFemale ? 0.0085 : 0.007);

      // Eye socket gentle recession (around y ~ 0.08, x ~ +/-0.30)
      const eyeSocket =
        Math.exp(-Math.pow((y - 0.08) / 0.14, 2)) *
        Math.exp(-Math.pow((Math.abs(x) - 0.3) / 0.16, 2)) *
        Math.max(0, z - 0.4);
      pz -= eyeSocket * 0.011;

      // Subtle brow ridge
      const brow =
        Math.exp(-Math.pow((y - 0.24) / 0.09, 2)) *
        Math.exp(-Math.pow(x / 0.52, 2)) *
        Math.max(0, z - 0.45);
      pz += brow * (isFemale ? 0.005 : 0.008);

      // Sculpted nose bridge & tip
      const noseBridge =
        Math.exp(-Math.pow(x / 0.12, 2)) *
        Math.exp(-Math.pow((y + 0.08) / 0.22, 2)) *
        Math.max(0, z - 0.65);
      pz += noseBridge * 0.022;
      const noseTip =
        Math.exp(-Math.pow(x / 0.11, 2)) *
        Math.exp(-Math.pow((y + 0.23) / 0.1, 2)) *
        Math.max(0, z - 0.68);
      pz += noseTip * 0.016;

      // Subtle sculpted chin
      const chin =
        Math.exp(-Math.pow(x / 0.22, 2)) *
        Math.exp(-Math.pow((y + 0.74) / 0.16, 2)) *
        Math.max(0, z - 0.2);
      pz += chin * 0.012;
      py -= chin * 0.004;

      // Upper & lower lip ridge
      const mouthCenter = Math.exp(-Math.pow(x / 0.22, 2));
      const upperLip =
        mouthCenter *
        Math.exp(-Math.pow((y + 0.43) / 0.045, 2)) *
        Math.max(0, z - 0.6);
      const lowerLip =
        mouthCenter *
        Math.exp(-Math.pow((y + 0.51) / 0.05, 2)) *
        Math.max(0, z - 0.6);
      pz += (upperLip + lowerLip) * 0.009;
    }

    pos.setXYZ(i, px, py, pz);
  }

  geo.computeVertexNormals();
  return geo;
}

export interface CharacterBuildOptions {
  role: "jugal" | "avni" | "family-elder-man" | "family-woman" | "family-elder-woman";
  materials: EngagementPBRMaterialSet;
}

export function createRiggedCharacter(options: CharacterBuildOptions): RiggedCharacter {
  const { role, materials } = options;
  const isJugal = role === "jugal";
  const isAvni = role === "avni";
  const isHero = isJugal || isAvni;
  const isFemale = isAvni || role === "family-woman" || role === "family-elder-woman";

  const scale = isJugal ? 1.0 : isAvni ? 0.93 : role === "family-elder-man" ? 0.98 : 0.91;
  const handScale = isJugal ? 0.94 : isAvni ? 0.87 : 0.87;

  // Material palette table for the multi-material SkinnedMesh
  const skinMat = isJugal
    ? materials.skinJugal
    : isAvni
      ? materials.skinAvni
      : materials.skinFamily;
  const handSkinMat = isAvni ? materials.skinAvniHand : skinMat;
  const mainGarmentMat = isJugal
    ? materials.sherwaniIvory
    : isAvni
      ? materials.lehengaRose
      : role === "family-elder-man"
        ? materials.familyIvory
        : role === "family-woman"
          ? materials.familySaffron
          : materials.familySage;
  const accentGarmentMat = isJugal
    ? materials.burgundyVelvet
    : isAvni
      ? materials.dupattaSheerRose
      : materials.burgundyVelvet;
  const hairMat =
    role === "family-elder-man" || role === "family-elder-woman"
      ? materials.hairSilver
      : materials.hairDark;

  const matArray: THREE.Material[] = [
    skinMat, // 0
    handSkinMat, // 1
    mainGarmentMat, // 2
    accentGarmentMat, // 3
    materials.antiqueGold, // 4
    hairMat, // 5
    materials.shoeLeather, // 6
    materials.lipWarm, // 7
    materials.eyeSclera, // 8
    materials.eyeIris, // 9
  ];

  // ---------------------------------------------------------------------------
  // 1. Construct Continuous Bone Hierarchy
  // ---------------------------------------------------------------------------
  const bones: THREE.Bone[] = [];
  const boneIndex = new Map<THREE.Bone, number>();
  const addBone = (name: string, parent: THREE.Bone | null, x = 0, y = 0, z = 0) => {
    const b = new THREE.Bone();
    b.name = name;
    b.position.set(x, y, z);
    if (parent) parent.add(b);
    boneIndex.set(b, bones.length);
    bones.push(b);
    return b;
  };

  const hipHeight = 0.91 * scale;
  const spineLen = 0.21 * scale;
  const chestLen = 0.23 * scale;
  const neckLen = 0.068 * scale;
  const headRadiusY = 0.106 * scale;
  const headCenterOffset = 0.09 * scale;

  const root = addBone("root", null, 0, 0, 0);
  const hips = addBone("hips", root, 0, hipHeight, 0);
  const spine = addBone("spine", hips, 0, spineLen * 0.55, 0);
  const chest = addBone("chest", spine, 0, spineLen * 0.65, 0);
  const neck = addBone("neck", chest, 0, chestLen, 0);
  const head = addBone("head", neck, 0, neckLen, 0);
  const jaw = addBone("jaw", head, 0, headCenterOffset - 0.048 * scale, 0.03 * scale);

  // Legs
  const hipHalfW = (isFemale ? 0.092 : 0.098) * scale;
  const thighLen = 0.43 * scale;
  const shinLen = 0.42 * scale;
  const footDrop = hipHeight - thighLen - shinLen; // ~0.06 * scale above ground

  const buildLeg = (side: HandSide): LegBoneChain => {
    const sign = side === "L" ? 1 : -1;
    const thigh = addBone(`thigh${side}`, hips, sign * hipHalfW, 0, 0);
    const shin = addBone(`shin${side}`, thigh, 0, -thighLen, 0);
    const foot = addBone(`foot${side}`, shin, 0, -shinLen, 0);
    const toe = addBone(`toe${side}`, foot, 0, -footDrop * 0.72, 0.11 * scale);
    return { thigh, shin, foot, toe, thighLen, shinLen };
  };

  const legL = buildLeg("L");
  const legR = buildLeg("R");

  // Arms in gentle 28-deg A-pose
  const aAngle = THREE.MathUtils.degToRad(28);
  const shoulderY = chestLen * 0.84;
  const clavicleOffsetX = (isFemale ? 0.055 : 0.065) * scale;
  const clavicleLen = (isFemale ? 0.102 : 0.125) * scale;
  const upperArmLen = 0.275 * scale;
  const forearmLen = 0.245 * scale;

  const buildArm = (side: HandSide): ArmBoneChain => {
    const sign = side === "L" ? 1 : -1;
    const dirVec = new THREE.Vector3(
      sign * Math.cos(aAngle),
      -Math.sin(aAngle),
      0
    ).normalize();

    const clavicle = addBone(
      `clavicle${side}`,
      chest,
      sign * clavicleOffsetX,
      shoulderY,
      0
    );
    const upperArm = addBone(
      `upperArm${side}`,
      clavicle,
      sign * clavicleLen,
      -0.015 * scale,
      0
    );
    const forearm = addBone(
      `forearm${side}`,
      upperArm,
      dirVec.x * upperArmLen,
      dirVec.y * upperArmLen,
      0
    );
    const hand = addBone(
      `hand${side}`,
      forearm,
      dirVec.x * forearmLen,
      dirVec.y * forearmLen,
      0
    );

    // Orient hand bone cleanly so in hand-local space:
    // +Y = distal (toward fingertips), +Z = dorsal (back of hand), -Z = palm,
    // L: +X = thumb(+Z_world), R: -X = thumb(+Z_world)
    const yAxis = dirVec.clone();
    const xAxis = new THREE.Vector3(0, 0, sign);
    const zAxis = new THREE.Vector3().crossVectors(xAxis, yAxis).normalize();
    const handRotMat = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    hand.quaternion.setFromRotationMatrix(handRotMat);

    // Finger chains in hand-local space
    const hs = handScale;
    const palmLen = 0.084 * hs;

    const makeFinger = (
      fName: string,
      basePos: [number, number, number],
      lens: [number, number, number],
      tiltZ = 0
    ): FingerBoneChain => {
      const proximal = addBone(`${fName}1${side}`, hand, basePos[0], basePos[1], basePos[2]);
      proximal.rotation.z = tiltZ;
      const intermediate = addBone(`${fName}2${side}`, proximal, 0, lens[0], 0);
      const distal = addBone(`${fName}3${side}`, intermediate, 0, lens[1], 0);
      const tipAnchor = new THREE.Object3D();
      tipAnchor.name = `${fName}Tip${side}`;
      tipAnchor.position.set(0, lens[2], 0);
      distal.add(tipAnchor);
      return { proximal, intermediate, distal, tipAnchor };
    };

    // Radial sign in hand-local X: L thumb is +X (+1), R thumb is -X (-1)
    const rSign = sign;
    const thumb = makeFinger(
      "thumb",
      [rSign * 0.025 * hs, 0.022 * hs, -0.006 * hs],
      [0.03 * hs, 0.024 * hs, 0.019 * hs],
      -rSign * 0.55
    );
    thumb.proximal.rotation.y = rSign * 0.45;
    thumb.proximal.rotation.x = -0.18;

    const index = makeFinger(
      "index",
      [rSign * 0.023 * hs, palmLen, 0],
      [0.036 * hs, 0.023 * hs, 0.018 * hs],
      -rSign * 0.04
    );
    const middle = makeFinger(
      "middle",
      [rSign * 0.005 * hs, palmLen + 0.002 * hs, 0],
      [0.04 * hs, 0.026 * hs, 0.019 * hs],
      0
    );
    const ring = makeFinger(
      "ring",
      [-rSign * 0.013 * hs, palmLen - 0.001 * hs, 0],
      [0.037 * hs, 0.024 * hs, 0.018 * hs],
      rSign * 0.03
    );
    const pinky = makeFinger(
      "pinky",
      [-rSign * 0.029 * hs, palmLen - 0.006 * hs, 0],
      [0.028 * hs, 0.018 * hs, 0.015 * hs],
      rSign * 0.08
    );

    // Ring slot on proximal phalanx of ring finger (around 38% from knuckle)
    const ringSlot = new THREE.Object3D();
    ringSlot.name = `ringSlot${side}`;
    ringSlot.position.set(0, 0.014 * hs, 0);
    ring.proximal.add(ringSlot);

    const ringBaseAnchor = new THREE.Object3D();
    ringBaseAnchor.position.set(0, 0.014 * hs, 0);
    ring.proximal.add(ringBaseAnchor);

    const ringTipAnchor = new THREE.Object3D();
    ringTipAnchor.position.set(0, 0.018 * hs, 0);
    ring.distal.add(ringTipAnchor);

    // Grip anchor between thumb tip & index tip in hand-local space (used while giver holds ring)
    const gripAnchor = new THREE.Object3D();
    gripAnchor.name = `gripAnchor${side}`;
    gripAnchor.position.set(rSign * 0.028 * hs, palmLen + 0.044 * hs, -0.024 * hs);
    hand.add(gripAnchor);

    // Compute exact bind-pose world axes for IK
    root.updateMatrixWorld(true);
    const upperLocalAxis = dirVec.clone();
    const upperLocalPole = new THREE.Vector3(0, 0, -1); // Elbow points -Z (backward) in rest pose
    const forearmLocalAxis = dirVec.clone();
    const forearmLocalPole = new THREE.Vector3(0, 0, -1);
    const handRestWorldQuat = new THREE.Quaternion();
    hand.getWorldQuaternion(handRestWorldQuat);

    return {
      clavicle,
      upperArm,
      forearm,
      hand,
      thumb,
      index,
      middle,
      ring,
      pinky,
      gripAnchor,
      ringSlot,
      ringTipAnchor,
      ringBaseAnchor,
      upperLocalAxis,
      upperLocalPole,
      forearmLocalAxis,
      forearmLocalPole,
      upperLen: upperArmLen,
      forearmLen,
      handRestWorldQuat,
    };
  };

  const armL = buildArm("L");
  const armR = buildArm("R");

  root.updateMatrixWorld(true);

  // Record rest pose for deterministic frame resets
  const restPose = new Map<THREE.Bone, { pos: THREE.Vector3; quat: THREE.Quaternion }>();
  for (const b of bones) {
    restPose.set(b, { pos: b.position.clone(), quat: b.quaternion.clone() });
  }

  // ---------------------------------------------------------------------------
  // 2. Build Continuous Skinned Mesh Geometry (Body + Garment + Face + Hands)
  // ---------------------------------------------------------------------------
  const acc = new SkinnedGeometryAccumulator();
  const idxOf = (b: THREE.Bone) => boneIndex.get(b)!;

  const worldPos = (obj: THREE.Object3D) => obj.getWorldPosition(new THREE.Vector3());

  const worldAxisX = new THREE.Vector3(1, 0, 0);
  const worldAxisZ = new THREE.Vector3(0, 0, 1);

  // Torso (waist -> chest -> collar)
  const hipsPos = worldPos(hips);
  const spinePos = worldPos(spine);
  const chestPos = worldPos(chest);
  const neckPos = worldPos(neck);

  const wTorsoH = isFemale ? 0.135 * scale : 0.155 * scale;
  const dTorsoH = isFemale ? 0.095 * scale : 0.105 * scale;

  // Torso garment (Sherwani upper / Lehenga Choli / Kurta)
  acc.addLoft(
    [
      {
        center: hipsPos.clone().add(new THREE.Vector3(0, -0.02 * scale, 0)),
        rx: wTorsoH * (isFemale ? 0.88 : 0.96),
        rz: dTorsoH * 0.94,
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [[idxOf(hips), 0.85], [idxOf(spine), 0.15]],
        v: 0.05,
      },
      {
        center: spinePos.clone(),
        rx: wTorsoH * (isFemale ? 0.78 : 0.9),
        rz: dTorsoH * (isFemale ? 0.84 : 0.92),
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [[idxOf(spine), 0.8], [idxOf(hips), 0.2]],
        v: 0.35,
      },
      {
        center: chestPos.clone().add(new THREE.Vector3(0, 0.07 * scale, 0)),
        rx: wTorsoH * (isFemale ? 0.94 : 1.08),
        rz: dTorsoH * (isFemale ? 0.98 : 1.05),
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [[idxOf(chest), 0.85], [idxOf(spine), 0.15]],
        v: 0.65,
      },
      {
        center: neckPos.clone().add(new THREE.Vector3(0, -0.02 * scale, 0)),
        rx: wTorsoH * (isFemale ? 0.86 : 1.02),
        rz: dTorsoH * 0.88,
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [[idxOf(chest), 0.9], [idxOf(neck), 0.1]],
        v: 0.82,
      },
      {
        center: neckPos.clone().add(new THREE.Vector3(0, 0.015 * scale, 0)),
        rx: 0.058 * scale,
        rz: 0.054 * scale,
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [[idxOf(neck), 0.55], [idxOf(chest), 0.45]],
        v: 0.9,
      },
    ],
    24,
    2, // mainGarmentMat
    true,
    true
  );

  // If female: exposed delicate midriff gap / waist belt (kamarbandh) & voluminous lehenga skirt
  if (isFemale) {
    // Antique gold kamarbandh waist belt
    acc.addLoft(
      [
        {
          center: hipsPos.clone().add(new THREE.Vector3(0, 0.03 * scale, 0)),
          rx: wTorsoH * 0.91,
          rz: dTorsoH * 0.96,
          axisX: worldAxisX,
          axisZ: worldAxisZ,
          weights: [[idxOf(hips), 0.7], [idxOf(spine), 0.3]],
          v: 0.1,
        },
        {
          center: hipsPos.clone().add(new THREE.Vector3(0, 0.055 * scale, 0)),
          rx: wTorsoH * 0.88,
          rz: dTorsoH * 0.93,
          axisX: worldAxisX,
          axisZ: worldAxisZ,
          weights: [[idxOf(hips), 0.65], [idxOf(spine), 0.35]],
          v: 0.9,
        },
      ],
      24,
      4, // gold
      false,
      false
    );

    // Voluminous pleated lehenga skirt weighted smoothly to hips & subtle leg stride
    const skirtRings = 8;
    const pleatFn = (theta: number) => 1 + 0.04 * Math.cos(theta * 14);
    const rings = [];
    for (let r = 0; r < skirtRings; r++) {
      const t = r / (skirtRings - 1);
      const y = THREE.MathUtils.lerp(hipsPos.y + 0.03 * scale, 0.012 * scale, t);
      const flare = Math.pow(t, 0.68);
      const radiusX = THREE.MathUtils.lerp(wTorsoH * 0.95, 0.37 * scale, flare);
      const radiusZ = THREE.MathUtils.lerp(dTorsoH * 1.18, 0.34 * scale, flare);
      const legMix = t * 0.22;
      rings.push({
        center: new THREE.Vector3(0, y, 0),
        rx: radiusX,
        rz: radiusZ,
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [
          [idxOf(hips), 1 - legMix],
          [idxOf(legL.thigh), legMix * 0.5],
          [idxOf(legR.thigh), legMix * 0.5],
        ] as [number, number][],
        v: 0.1 + t * 0.88,
        shapeFn: r === 0 ? undefined : pleatFn,
      });
    }
    acc.addLoft(rings, 32, 2, false, true);
  } else {
    // Jugal's Sherwani lower flared coat (from waist down to knees) + burgundy collar & placket
    const coatRings = [];
    const coatSteps = 5;
    for (let r = 0; r < coatSteps; r++) {
      const t = r / (coatSteps - 1);
      const y = THREE.MathUtils.lerp(hipsPos.y + 0.02 * scale, 0.42 * scale, t);
      const rx = THREE.MathUtils.lerp(wTorsoH * 0.96, 0.21 * scale, t);
      const rz = THREE.MathUtils.lerp(dTorsoH * 0.95, 0.175 * scale, t);
      const legMix = t * 0.36;
      coatRings.push({
        center: new THREE.Vector3(0, y, 0),
        rx,
        rz,
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [
          [idxOf(hips), 1 - legMix],
          [idxOf(legL.thigh), legMix * 0.5],
          [idxOf(legR.thigh), legMix * 0.5],
        ] as [number, number][],
        v: 0.45 + t * 0.53,
      });
    }
    acc.addLoft(coatRings, 24, 2, false, true);

    // Mandarin collar & burgundy accent trim + front placket + draped velvet stole
    const collarGeo = new THREE.CylinderGeometry(0.056 * scale, 0.062 * scale, 0.038 * scale, 18, 1, true);
    collarGeo.translate(0, neckPos.y + 0.015 * scale, 0.002 * scale);
    acc.addRigidGeometry(collarGeo, [[idxOf(neck), 0.7], [idxOf(chest), 0.3]], 3);
    collarGeo.dispose();

    // Burgundy front placket strip & gold buttons
    const placketGeo = new THREE.BoxGeometry(0.024 * scale, 0.44 * scale, 0.012 * scale);
    placketGeo.translate(0, chestPos.y + 0.01 * scale, dTorsoH * 0.99);
    acc.addRigidGeometry(placketGeo, [[idxOf(chest), 0.55], [idxOf(spine), 0.45]], 3);
    placketGeo.dispose();

    for (let b = 0; b < 5; b++) {
      const btnGeo = new THREE.SphereGeometry(0.007 * scale, 10, 8);
      btnGeo.translate(0, chestPos.y + (0.16 - b * 0.065) * scale, dTorsoH * 1.03);
      acc.addRigidGeometry(btnGeo, [[idxOf(chest), 0.6], [idxOf(spine), 0.4]], 4);
      btnGeo.dispose();
    }

    // Royal Burgundy Velvet Stole draped gracefully over left shoulder & down right hip
    if (isJugal) {
      const stoleCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.11 * scale, neckPos.y + 0.01 * scale, -0.06 * scale),
        new THREE.Vector3(0.125 * scale, neckPos.y + 0.02 * scale, 0.03 * scale),
        new THREE.Vector3(0.095 * scale, chestPos.y + 0.04 * scale, 0.115 * scale),
        new THREE.Vector3(-0.04 * scale, spinePos.y + 0.01 * scale, 0.115 * scale),
        new THREE.Vector3(-0.13 * scale, hipsPos.y - 0.14 * scale, 0.095 * scale),
      ]);
      const stoleGeo = new THREE.TubeGeometry(stoleCurve, 22, 0.028 * scale, 8, false);
      stoleGeo.scale(1, 1, 0.45);
      acc.addRigidGeometry(stoleGeo, [[idxOf(chest), 0.65], [idxOf(spine), 0.35]], 3);
      stoleGeo.dispose();
    }
  }

  // Avni's sheer deep-rose dupatta draped neatly across right shoulder & back (keeping face & both hands completely clear!)
  if (isAvni) {
    const dupCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.03 * scale, head.getWorldPosition(new THREE.Vector3()).y + 0.18 * scale, -0.095 * scale),
      new THREE.Vector3(-0.08 * scale, neckPos.y + 0.01 * scale, -0.065 * scale),
      new THREE.Vector3(-0.115 * scale, chestPos.y + 0.06 * scale, 0.075 * scale),
      new THREE.Vector3(-0.05 * scale, spinePos.y - 0.02 * scale, 0.105 * scale),
      new THREE.Vector3(0.09 * scale, hipsPos.y - 0.06 * scale, 0.095 * scale),
    ]);
    const dupGeo = new THREE.TubeGeometry(dupCurve, 24, 0.036 * scale, 8, false);
    dupGeo.scale(1, 1, 0.38);
    acc.addRigidGeometry(dupGeo, [[idxOf(chest), 0.7], [idxOf(spine), 0.3]], 3);
    dupGeo.dispose();
  }

  // Legs (Churidar trousers & Mojaris for male; tucked lower ankles & Mojaris inside lehenga for female)
  const buildLegMesh = (leg: LegBoneChain) => {
    const tPos = worldPos(leg.thigh);
    const sPos = worldPos(leg.shin);
    const fPos = worldPos(leg.foot);
    const legMatIdx = isFemale ? 0 : 2;

    if (!isFemale) {
      acc.addLoft(
        [
          {
            center: tPos,
            rx: 0.075 * scale,
            rz: 0.078 * scale,
            axisX: worldAxisX,
            axisZ: worldAxisZ,
            weights: [[idxOf(leg.thigh), 0.8], [idxOf(hips), 0.2]],
            v: 0.05,
          },
          {
            center: tPos.clone().lerp(sPos, 0.55),
            rx: 0.062 * scale,
            rz: 0.064 * scale,
            axisX: worldAxisX,
            axisZ: worldAxisZ,
            weights: [[idxOf(leg.thigh), 1.0]],
            v: 0.3,
          },
          {
            center: sPos,
            rx: 0.051 * scale,
            rz: 0.053 * scale,
            axisX: worldAxisX,
            axisZ: worldAxisZ,
            weights: [[idxOf(leg.thigh), 0.5], [idxOf(leg.shin), 0.5]],
            v: 0.5,
          },
          {
            center: sPos.clone().lerp(fPos, 0.45),
            rx: 0.048 * scale,
            rz: 0.05 * scale,
            axisX: worldAxisX,
            axisZ: worldAxisZ,
            weights: [[idxOf(leg.shin), 1.0]],
            v: 0.75,
          },
          {
            center: fPos,
            rx: 0.036 * scale,
            rz: 0.038 * scale,
            axisX: worldAxisX,
            axisZ: worldAxisZ,
            weights: [[idxOf(leg.shin), 0.65], [idxOf(leg.foot), 0.35]],
            v: 0.95,
          },
        ],
        14,
        legMatIdx,
        false,
        false
      );
    } else {
      // Lower ankle only, hidden safely inside skirt volume down to shoe
      acc.addLoft(
        [
          {
            center: sPos.clone().lerp(fPos, 0.68),
            rx: 0.038 * scale,
            rz: 0.04 * scale,
            axisX: worldAxisX,
            axisZ: worldAxisZ,
            weights: [[idxOf(leg.shin), 1.0]],
            v: 0.75,
          },
          {
            center: fPos,
            rx: 0.034 * scale,
            rz: 0.036 * scale,
            axisX: worldAxisX,
            axisZ: worldAxisZ,
            weights: [[idxOf(leg.shin), 0.65], [idxOf(leg.foot), 0.35]],
            v: 0.95,
          },
        ],
        12,
        legMatIdx,
        false,
        false
      );
    }

    // Sculpted Mojari / Jutti shoe (tucked discreetly beneath lehenga hem for women)
    const shoeLen = (isFemale ? 0.14 : 0.23) * scale;
    const shoeH = 0.055 * scale;
    const shoeGeo = new THREE.CapsuleGeometry(0.036 * scale, shoeLen * 0.48, 6, 12);
    shoeGeo.rotateX(Math.PI / 2);
    shoeGeo.scale(1.02, 0.7, 1.0);
    shoeGeo.translate(fPos.x, shoeH * 0.5, fPos.z + (isFemale ? 0.018 : 0.055) * scale);
    acc.addRigidGeometry(
      shoeGeo,
      [[idxOf(leg.foot), 0.75], [idxOf(leg.toe), 0.25]],
      6
    );
    shoeGeo.dispose();
  };

  buildLegMesh(legL);
  buildLegMesh(legR);

  // Neck & Sculpted Semi-Realistic Head
  const headBasePos = worldPos(head);
  acc.addLoft(
    [
      {
        center: neckPos.clone().add(new THREE.Vector3(0, -0.015 * scale, 0)),
        rx: 0.052 * scale,
        rz: 0.05 * scale,
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [[idxOf(neck), 0.7], [idxOf(chest), 0.3]],
        v: 0.1,
      },
      {
        center: neckPos.clone().lerp(headBasePos, 0.55),
        rx: 0.047 * scale,
        rz: 0.046 * scale,
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [[idxOf(neck), 0.85], [idxOf(head), 0.15]],
        v: 0.5,
      },
      {
        center: headBasePos.clone().add(new THREE.Vector3(0, 0.02 * scale, 0)),
        rx: 0.048 * scale,
        rz: 0.05 * scale,
        axisX: worldAxisX,
        axisZ: worldAxisZ,
        weights: [[idxOf(head), 0.8], [idxOf(neck), 0.2]],
        v: 0.9,
      },
    ],
    16,
    0,
    false,
    false
  );

  const headCenterY = headBasePos.y + headCenterOffset;
  const sculptedHead = createSculptedHeadGeometry(
    (isFemale ? 0.082 : 0.087) * scale,
    headRadiusY,
    (isFemale ? 0.095 : 0.1) * scale,
    isFemale
  );
  sculptedHead.translate(0, headCenterY, 0.005 * scale);
  acc.addRigidGeometry(sculptedHead, [[idxOf(head), 1.0]], 0);
  sculptedHead.dispose();

  // Sculpted Ears
  for (const sgn of [-1, 1]) {
    const earGeo = new THREE.SphereGeometry(0.016 * scale, 10, 8);
    earGeo.scale(0.45, 1.35, 0.75);
    earGeo.translate(sgn * (isFemale ? 0.08 : 0.086) * scale, headCenterY - 0.008 * scale, -0.005 * scale);
    acc.addRigidGeometry(earGeo, [[idxOf(head), 1.0]], 0);
    earGeo.dispose();
  }

  // Sculpted Lips (clearly visible warm natural mouth)
  const lipGeo = new THREE.CapsuleGeometry(0.0056 * scale, 0.024 * scale, 6, 10);
  lipGeo.rotateZ(Math.PI / 2);
  lipGeo.scale(1.0, 0.76, 0.72);
  lipGeo.translate(0, headCenterY - 0.048 * scale, (isFemale ? 0.089 : 0.094) * scale);
  acc.addRigidGeometry(lipGeo, [[idxOf(head), 0.7], [idxOf(jaw), 0.3]], 7);
  lipGeo.dispose();

  if (isAvni) {
    // Delicate crimson bindi between brows
    const bindi = new THREE.SphereGeometry(0.0036 * scale, 10, 8);
    bindi.scale(1, 1, 0.45);
    bindi.translate(0, headCenterY + 0.025 * scale, 0.093 * scale);
    acc.addRigidGeometry(bindi, [[idxOf(head), 1.0]], 3);
    bindi.dispose();
  }

  // Hair + Royal Adornments
  if (isFemale) {
    // Sleek center-parted hair cap + low braided bridal chignon bun
    const hairCap = new THREE.SphereGeometry(0.088 * scale, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.64);
    hairCap.scale(1.0, 1.15, 1.12);
    hairCap.rotateX(-0.32);
    hairCap.translate(0, headCenterY + 0.014 * scale, -0.008 * scale);
    acc.addRigidGeometry(hairCap, [[idxOf(head), 1.0]], 5);
    hairCap.dispose();

    const bun = new THREE.SphereGeometry(0.048 * scale, 16, 12);
    bun.scale(1.05, 0.92, 0.85);
    bun.translate(0, headCenterY - 0.02 * scale, -0.105 * scale);
    acc.addRigidGeometry(bun, [[idxOf(head), 1.0]], 5);
    bun.dispose();

    if (isAvni) {
      // Antique-gold Maang Tikka on forehead + Jhumka earrings + Gold choker
      const tikka = new THREE.SphereGeometry(0.007 * scale, 10, 8);
      tikka.scale(1, 1.2, 0.5);
      tikka.translate(0, headCenterY + 0.052 * scale, 0.084 * scale);
      acc.addRigidGeometry(tikka, [[idxOf(head), 1.0]], 4);
      tikka.dispose();

      for (const sgn of [-1, 1]) {
        const jhumka = new THREE.ConeGeometry(0.011 * scale, 0.022 * scale, 12);
        jhumka.translate(sgn * 0.084 * scale, headCenterY - 0.032 * scale, 0.0);
        acc.addRigidGeometry(jhumka, [[idxOf(head), 1.0]], 4);
        jhumka.dispose();
      }

      const choker = new THREE.TorusGeometry(0.052 * scale, 0.0055 * scale, 8, 22);
      choker.rotateX(Math.PI / 2 - 0.12);
      choker.translate(0, neckPos.y + 0.016 * scale, 0.006 * scale);
      acc.addRigidGeometry(choker, [[idxOf(neck), 0.75], [idxOf(chest), 0.25]], 4);
      choker.dispose();
    }
  } else {
    // Groom / Male hair + Royal Rajasthani Safa (turban) for Jugal
    const hairCap = new THREE.SphereGeometry(0.09 * scale, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56);
    hairCap.scale(1.0, 1.1, 1.12);
    hairCap.rotateX(-0.35);
    hairCap.translate(0, headCenterY + 0.016 * scale, -0.012 * scale);
    acc.addRigidGeometry(hairCap, [[idxOf(head), 1.0]], 5);
    hairCap.dispose();

    if (isJugal) {
      // Sculpted Burgundy & Gold Safa (regal folded turban)
      const safaBase = new THREE.TorusGeometry(0.082 * scale, 0.026 * scale, 12, 26);
      safaBase.rotateX(Math.PI / 2 + 0.16);
      safaBase.rotateZ(0.08);
      safaBase.translate(0, headCenterY + 0.072 * scale, -0.004 * scale);
      acc.addRigidGeometry(safaBase, [[idxOf(head), 1.0]], 3);
      safaBase.dispose();

      const safaCrown = new THREE.SphereGeometry(0.084 * scale, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.45);
      safaCrown.scale(1.05, 0.85, 1.08);
      safaCrown.translate(0, headCenterY + 0.076 * scale, -0.008 * scale);
      acc.addRigidGeometry(safaCrown, [[idxOf(head), 1.0]], 3);
      safaCrown.dispose();

      // Gold Kalgi brooch & subtle gold turban band
      const safaBand = new THREE.TorusGeometry(0.087 * scale, 0.005 * scale, 8, 24);
      safaBand.rotateX(Math.PI / 2 + 0.16);
      safaBand.translate(0, headCenterY + 0.068 * scale, 0.002 * scale);
      acc.addRigidGeometry(safaBand, [[idxOf(head), 1.0]], 4);
      safaBand.dispose();

      const kalgi = new THREE.ConeGeometry(0.012 * scale, 0.052 * scale, 8);
      kalgi.rotateZ(-0.22);
      kalgi.translate(0.048 * scale, headCenterY + 0.118 * scale, 0.068 * scale);
      acc.addRigidGeometry(kalgi, [[idxOf(head), 1.0]], 4);
      kalgi.dispose();
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Continuous Skinned Arms, Sleeves, Wrists, Palms & Articulated Fingers
  // ---------------------------------------------------------------------------
  const buildArmMesh = (arm: ArmBoneChain, side: HandSide) => {
    const sign = side === "L" ? 1 : -1;
    const clavPos = worldPos(arm.clavicle);
    const shPos = worldPos(arm.upperArm);
    const elPos = worldPos(arm.forearm);
    const wrPos = worldPos(arm.hand);

    const armDir = wrPos.clone().sub(shPos).normalize();
    const armUp = new THREE.Vector3().crossVectors(worldAxisZ, armDir).normalize();
    if (armUp.y < 0) armUp.negate();

    // Sleeve geometry (Jugal: full sherwani sleeve up to wrist cuff; Avni: 3/4 embroidered choli sleeve)
    const sleeveEndT = isFemale ? 0.42 : 0.87;
    const sleeveEndPos = elPos.clone().lerp(wrPos, sleeveEndT);
    const sleeveLipInPos = elPos.clone().lerp(wrPos, sleeveEndT - 0.015);
    const cuffWeights: [number, number][] = [[idxOf(arm.forearm), 1.0]];

    const sleeveRings = [
      {
        center: clavPos.clone(),
        rx: (isFemale ? 0.052 : 0.064) * scale,
        rz: (isFemale ? 0.056 : 0.07) * scale,
        axisX: worldAxisZ,
        axisZ: armUp,
        weights: [[idxOf(chest), 0.4], [idxOf(arm.clavicle), 0.6]] as [number, number][],
        v: 0.05,
      },
      {
        center: shPos.clone(),
        rx: (isFemale ? 0.047 : 0.058) * scale,
        rz: (isFemale ? 0.05 : 0.06) * scale,
        axisX: worldAxisZ,
        axisZ: armUp,
        weights: [[idxOf(arm.clavicle), 0.25], [idxOf(arm.upperArm), 0.75]] as [number, number][],
        v: 0.22,
      },
      {
        center: shPos.clone().lerp(elPos, 0.55),
        rx: (isFemale ? 0.041 : 0.049) * scale,
        rz: (isFemale ? 0.042 : 0.051) * scale,
        axisX: worldAxisZ,
        axisZ: armUp,
        weights: [[idxOf(arm.upperArm), 1.0]] as [number, number][],
        v: 0.45,
      },
      {
        center: elPos.clone(),
        rx: (isFemale ? 0.036 : 0.043) * scale,
        rz: (isFemale ? 0.037 : 0.044) * scale,
        axisX: worldAxisZ,
        axisZ: armUp,
        weights: [[idxOf(arm.upperArm), 0.48], [idxOf(arm.forearm), 0.52]] as [number, number][],
        v: 0.65,
      },
      {
        center: sleeveEndPos,
        rx: (isFemale ? 0.034 : 0.0305) * scale,
        rz: (isFemale ? 0.035 : 0.0315) * scale,
        axisX: worldAxisZ,
        axisZ: armUp,
        weights: cuffWeights,
        v: 0.94,
      },
      // Rolled-in cuff lip tucked inside the bare forearm so no hollow opening is ever visible
      {
        center: sleeveLipInPos,
        rx: (isFemale ? 0.028 : 0.023) * scale,
        rz: (isFemale ? 0.029 : 0.025) * scale,
        axisX: worldAxisZ,
        axisZ: armUp,
        weights: cuffWeights,
        v: 0.98,
      },
    ];
    acc.addLoft(sleeveRings, 16, 2, false, false);

    // Tight cuff border band hugging the rolled cuff edge
    const cuffGeo = new THREE.TorusGeometry((isFemale ? 0.033 : 0.0298) * scale, 0.0022 * scale, 8, 18);
    const forearmAxis = wrPos.clone().sub(elPos).normalize();
    const cuffMat = new THREE.Matrix4().makeRotationFromQuaternion(
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), forearmAxis)
    );
    cuffMat.setPosition(sleeveEndPos);
    acc.addRigidGeometry(cuffGeo, cuffWeights, isJugal ? 3 : 4, cuffMat);
    cuffGeo.dispose();

    // Bare forearm & wrist skin (starts well inside sleeve so ZERO seam/gap is ever possible!)
    const bareStartT = isFemale ? 0.34 : 0.72;
    const bareStartPos = elPos.clone().lerp(wrPos, bareStartT);
    const midForearmPos = elPos.clone().lerp(wrPos, 0.72);
    const wristOverlapPos = elPos.clone().lerp(wrPos, 0.96);

    acc.addLoft(
      [
        {
          center: bareStartPos,
          rx: (isFemale ? 0.032 : 0.034) * scale,
          rz: (isFemale ? 0.033 : 0.035) * scale,
          axisX: worldAxisZ,
          axisZ: armUp,
          weights: [[idxOf(arm.forearm), 1.0]],
          v: 0.1,
        },
        {
          center: midForearmPos,
          rx: (isFemale ? 0.027 : 0.03) * scale,
          rz: (isFemale ? 0.028 : 0.031) * scale,
          axisX: worldAxisZ,
          axisZ: armUp,
          weights: [[idxOf(arm.forearm), 0.92], [idxOf(arm.hand), 0.08]],
          v: 0.5,
        },
        {
          center: wristOverlapPos,
          rx: (isFemale ? 0.023 : 0.026) * scale,
          rz: (isFemale ? 0.026 : 0.029) * scale,
          axisX: worldAxisZ,
          axisZ: armUp,
          weights: [[idxOf(arm.forearm), 0.55], [idxOf(arm.hand), 0.45]],
          v: 0.82,
        },
        {
          center: wrPos.clone(),
          rx: (isFemale ? 0.023 : 0.026) * scale,
          rz: (isFemale ? 0.028 : 0.031) * scale,
          axisX: worldAxisZ,
          axisZ: armUp,
          weights: [[idxOf(arm.forearm), 0.2], [idxOf(arm.hand), 0.8]],
          v: 0.95,
        },
      ],
      16,
      1, // handSkinMat
      false,
      false
    );

    // Avni's antique-gold wedding bangles on forearm near wrist (hugging forearm tightly)
    if (isAvni) {
      for (let b = 0; b < 4; b++) {
        const bt = 0.81 + b * 0.03;
        const bPos = elPos.clone().lerp(wrPos, bt);
        const bangleGeo = new THREE.TorusGeometry(0.0252 * scale, 0.0024 * scale, 8, 20);
        const bMat = new THREE.Matrix4().makeRotationFromQuaternion(
          new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), armDir)
        );
        bMat.setPosition(bPos);
        acc.addRigidGeometry(
          bangleGeo,
          [[idxOf(arm.forearm), 1.0]],
          b % 2 === 0 ? 4 : 3,
          bMat
        );
        bangleGeo.dispose();
      }
    }

    // Continuous sculpted Palm bridging wrist -> knuckles in hand-local coordinates transformed to world
    arm.hand.updateMatrixWorld(true);
    const handMat = arm.hand.matrixWorld;
    const hPoint = (lx: number, ly: number, lz: number) =>
      new THREE.Vector3(lx, ly, lz).applyMatrix4(handMat);

    const hAxisX = new THREE.Vector3(1, 0, 0)
      .applyQuaternion(arm.hand.getWorldQuaternion(new THREE.Quaternion()))
      .normalize();
    const hAxisZ = new THREE.Vector3(0, 0, 1)
      .applyQuaternion(arm.hand.getWorldQuaternion(new THREE.Quaternion()))
      .normalize();

    const hs = handScale;
    const palmMatIdx = 1;
    acc.addLoft(
      [
        {
          center: hPoint(0, -0.004 * hs, 0),
          rx: 0.025 * hs,
          rz: 0.015 * hs,
          axisX: hAxisX,
          axisZ: hAxisZ,
          weights: [[idxOf(arm.forearm), 0.25], [idxOf(arm.hand), 0.75]],
          v: 0.12,
        },
        {
          center: hPoint(sign * 0.003 * hs, 0.022 * hs, -0.001 * hs),
          rx: 0.035 * hs,
          rz: 0.016 * hs,
          axisX: hAxisX,
          axisZ: hAxisZ,
          weights: [[idxOf(arm.hand), 1.0]],
          v: 0.35,
        },
        {
          center: hPoint(0, 0.056 * hs, -0.001 * hs),
          rx: 0.038 * hs,
          rz: 0.014 * hs,
          axisX: hAxisX,
          axisZ: hAxisZ,
          weights: [[idxOf(arm.hand), 1.0]],
          v: 0.65,
        },
        {
          center: hPoint(0, 0.083 * hs, 0),
          rx: 0.036 * hs,
          rz: 0.011 * hs,
          axisX: hAxisX,
          axisZ: hAxisZ,
          weights: [[idxOf(arm.hand), 1.0]],
          v: 0.9,
        },
      ],
      18,
      palmMatIdx,
      false,
      true
    );

    // Sculpted continuous 3-phalanx finger lofts + subtle anatomical knuckles
    const buildFingerMesh = (
      chain: FingerBoneChain,
      baseR: number,
      tipR: number,
      lens: [number, number, number]
    ) => {
      chain.proximal.updateMatrixWorld(true);
      const pMat = chain.proximal.matrixWorld;
      const fQuat = chain.proximal.getWorldQuaternion(new THREE.Quaternion());
      const fX = new THREE.Vector3(1, 0, 0).applyQuaternion(fQuat).normalize();
      const fZ = new THREE.Vector3(0, 0, 1).applyQuaternion(fQuat).normalize();
      const fPt = (ly: number) => new THREE.Vector3(0, ly, 0).applyMatrix4(pMat);

      const L1 = lens[0];
      const L2 = lens[1];
      const L3 = lens[2];
      const iHand = idxOf(arm.hand);
      const i1 = idxOf(chain.proximal);
      const i2 = idxOf(chain.intermediate);
      const i3 = idxOf(chain.distal);

      acc.addLoft(
        [
          {
            center: fPt(-0.005 * hs),
            rx: baseR * 1.12,
            rz: baseR * 1.02,
            axisX: fX,
            axisZ: fZ,
            weights: [[iHand, 0.55], [i1, 0.45]],
            v: 0.05,
          },
          {
            center: fPt(L1 * 0.5),
            rx: baseR * 0.98,
            rz: baseR * 0.94,
            axisX: fX,
            axisZ: fZ,
            weights: [[i1, 1.0]],
            v: 0.25,
          },
          {
            center: fPt(L1),
            rx: baseR * 1.02, // gentle PIP knuckle
            rz: baseR * 0.96,
            axisX: fX,
            axisZ: fZ,
            weights: [[i1, 0.5], [i2, 0.5]],
            v: 0.45,
          },
          {
            center: fPt(L1 + L2 * 0.55),
            rx: THREE.MathUtils.lerp(baseR, tipR, 0.55),
            rz: THREE.MathUtils.lerp(baseR, tipR, 0.55) * 0.94,
            axisX: fX,
            axisZ: fZ,
            weights: [[i2, 1.0]],
            v: 0.65,
          },
          {
            center: fPt(L1 + L2),
            rx: THREE.MathUtils.lerp(baseR, tipR, 0.72),
            rz: THREE.MathUtils.lerp(baseR, tipR, 0.72) * 0.92,
            axisX: fX,
            axisZ: fZ,
            weights: [[i2, 0.5], [i3, 0.5]],
            v: 0.8,
          },
          {
            center: fPt(L1 + L2 + L3 * 0.68),
            rx: tipR * 0.98,
            rz: tipR * 0.88,
            axisX: fX,
            axisZ: fZ,
            weights: [[i3, 1.0]],
            v: 0.94,
          },
          {
            center: fPt(L1 + L2 + L3),
            rx: tipR * 0.46,
            rz: tipR * 0.42,
            axisX: fX,
            axisZ: fZ,
            weights: [[i3, 1.0]],
            v: 1.0,
          },
        ],
        12,
        palmMatIdx,
        true,
        true
      );
    };

    buildFingerMesh(arm.thumb, 0.0088 * hs, 0.0072 * hs, [0.03 * hs, 0.024 * hs, 0.019 * hs]);
    buildFingerMesh(arm.index, 0.0078 * hs, 0.0063 * hs, [0.036 * hs, 0.023 * hs, 0.018 * hs]);
    buildFingerMesh(arm.middle, 0.008 * hs, 0.0065 * hs, [0.04 * hs, 0.026 * hs, 0.019 * hs]);
    buildFingerMesh(arm.ring, 0.0074 * hs, 0.006 * hs, [0.037 * hs, 0.024 * hs, 0.018 * hs]);
    buildFingerMesh(arm.pinky, 0.0065 * hs, 0.0052 * hs, [0.028 * hs, 0.018 * hs, 0.015 * hs]);
  };

  buildArmMesh(armL, "L");
  buildArmMesh(armR, "R");

  // ---------------------------------------------------------------------------
  // 4. Create Single Continuous SkinnedMesh & Bind Skeleton
  // ---------------------------------------------------------------------------
  const mergedGeo = acc.build();
  const skinnedMesh = new THREE.SkinnedMesh(mergedGeo, matArray);
  skinnedMesh.castShadow = isHero;
  skinnedMesh.receiveShadow = true;
  skinnedMesh.frustumCulled = false;

  const skeleton = new THREE.Skeleton(bones);
  skinnedMesh.add(root);
  skinnedMesh.bind(skeleton);

  // ---------------------------------------------------------------------------
  // 5. Attach Expressive Eyes & Eyelids directly to Head Bone (hero & family)
  // ---------------------------------------------------------------------------
  const eyeAnchor = new THREE.Object3D();
  eyeAnchor.position.set(0, headCenterOffset + 0.009 * scale, (isFemale ? 0.087 : 0.092) * scale);
  head.add(eyeAnchor);

  const eyeSep = (isFemale ? 0.027 : 0.029) * scale;
  const buildEye = (sgn: number) => {
    const socket = new THREE.Object3D();
    socket.position.set(sgn * eyeSep, 0, 0);
    eyeAnchor.add(socket);

    const sclera = new THREE.Mesh(
      new THREE.SphereGeometry(0.0118 * scale, 14, 12),
      materials.eyeSclera
    );
    sclera.scale.set(1.08, 0.82, 0.75);
    socket.add(sclera);

    const iris = new THREE.Mesh(
      new THREE.SphereGeometry(0.0072 * scale, 12, 10),
      materials.eyeIris
    );
    iris.position.set(0, 0, 0.0062 * scale);
    iris.scale.set(1, 1, 0.52);
    socket.add(iris);

    const eyelid = new THREE.Mesh(
      new THREE.SphereGeometry(0.0124 * scale, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.46),
      skinMat
    );
    eyelid.scale.set(1.1, 0.88, 0.82);
    eyelid.rotation.x = -0.35; // relaxed open upper eyelid
    socket.add(eyelid);

    // Subtle sculpted brow clearly visible above socket
    const brow = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.0024 * scale, 0.024 * scale, 4, 8),
      hairMat
    );
    brow.rotation.z = Math.PI / 2 - sgn * 0.08;
    brow.position.set(sgn * eyeSep, 0.018 * scale, 0.006 * scale);
    eyeAnchor.add(brow);

    return { socket, eyelid };
  };

  const leftEye = buildEye(1);
  const rightEye = buildEye(-1);

  const rootGroup = new THREE.Group();
  rootGroup.name = `character-${role}`;
  rootGroup.add(skinnedMesh);

  return {
    rootGroup,
    skinnedMesh,
    skeleton,
    bones: {
      root,
      hips,
      spine,
      chest,
      neck,
      head,
      jaw,
      eyeL: leftEye.socket,
      eyeR: rightEye.socket,
      eyelidL: leftEye.eyelid,
      eyelidR: rightEye.eyelid,
      armL,
      armR,
      legL,
      legR,
    },
    restPose,
    hipHeight,
    shoulderHeight: hipHeight + spineLen * 1.2 + chestLen * 0.84,
  };
}

export function resetCharacterToRestPose(char: RiggedCharacter) {
  for (const [bone, tr] of char.restPose) {
    bone.position.copy(tr.pos);
    bone.quaternion.copy(tr.quat);
    bone.scale.set(1, 1, 1);
  }
  char.bones.eyelidL.rotation.x = -0.35;
  char.bones.eyelidR.rotation.x = -0.35;
  char.bones.eyeL.rotation.set(0, 0, 0);
  char.bones.eyeR.rotation.set(0, 0, 0);
}
