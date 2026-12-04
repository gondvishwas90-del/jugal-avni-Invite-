import * as THREE from "three";
import type { EngagementPBRMaterialSet } from "./pbrTextures";

export interface CourtyardDecorHandles {
  group: THREE.Group;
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
  dispose: () => void;
}

function createCuspedArchMesh(
  span: number,
  height: number,
  depth: number,
  material: THREE.Material
): THREE.Mesh {
  const half = span * 0.5;
  const shape = new THREE.Shape();
  shape.moveTo(-half - 0.16, 0);
  shape.lineTo(-half - 0.16, height);
  shape.lineTo(half + 0.16, height);
  shape.lineTo(half + 0.16, 0);
  shape.lineTo(half, 0);
  shape.lineTo(half, height * 0.62);

  // Scalloped Rajasthani cusped arch profile
  const cusps = 5;
  for (let i = cusps; i >= 1; i--) {
    const t0 = i / cusps;
    const t1 = (i - 1) / cusps;
    const x0 = THREE.MathUtils.lerp(-half, half, t0);
    const x1 = THREE.MathUtils.lerp(-half, half, t1);
    const xm = (x0 + x1) * 0.5;
    const archY0 = height * (0.62 + 0.27 * Math.sin(t0 * Math.PI));
    const archY1 = height * (0.62 + 0.27 * Math.sin(t1 * Math.PI));
    const archYm = height * (0.62 + 0.27 * Math.sin(((t0 + t1) * 0.5) * Math.PI)) - 0.08;
    shape.quadraticCurveTo(xm, archYm, x1, archY1);
    void archY0;
  }

  shape.lineTo(-half, 0);
  shape.closePath();

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  const mesh = new THREE.Mesh(extrudeGeo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function createBrassLantern(materials: EngagementPBRMaterialSet): THREE.Group {
  const g = new THREE.Group();
  const chain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.55, 6),
    materials.antiqueGold
  );
  chain.position.y = 0.28;
  g.add(chain);

  const cap = new THREE.Mesh(
    new THREE.ConeGeometry(0.095, 0.08, 8),
    materials.antiqueGold
  );
  cap.position.y = 0.02;
  g.add(cap);

  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.056, 0.14, 8),
    materials.lanternGlow
  );
  glass.position.y = -0.07;
  g.add(glass);

  const base = new THREE.Mesh(
    new THREE.ConeGeometry(0.065, 0.06, 8),
    materials.antiqueGold
  );
  base.rotation.x = Math.PI;
  base.position.y = -0.16;
  g.add(base);

  return g;
}

function createPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.018, 0.01, 0.024, 0.032, 0.004, 0.044);
  shape.bezierCurveTo(-0.02, 0.035, -0.018, 0.01, 0, 0);
  const geo = new THREE.ShapeGeometry(shape, 6);
  // Subtle natural petal curl
  const pos = geo.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, Math.sin(y * 55) * 0.005 + x * x * 4);
  }
  geo.computeVertexNormals();
  return geo;
}

export function createEngagementRing(
  fingerRadius: number,
  isBrideRing: boolean,
  materials: EngagementPBRMaterialSet
): THREE.Group {
  const ringGroup = new THREE.Group();
  ringGroup.name = isBrideRing ? "avni-engagement-ring" : "jugal-engagement-ring";

  // Ring tube thickness sized so inner radius hugs fingerRadius cleanly without clipping
  const tubeR = isBrideRing ? 0.0019 : 0.0026;
  const majorR = fingerRadius + tubeR * 0.92;

  // Torus sits in XY plane (hole along +Z). Rotate +90deg around X so hole aligns with +Y (finger axis!)
  const bandGeo = new THREE.TorusGeometry(majorR, tubeR, 14, 32);
  bandGeo.rotateX(Math.PI / 2);
  const band = new THREE.Mesh(bandGeo, materials.antiqueGold);
  band.castShadow = true;
  ringGroup.add(band);

  if (isBrideRing) {
    // Delicate antique-gold prong crown + solitaire stone on dorsal (+Z) side of finger
    const bezelGeo = new THREE.CylinderGeometry(0.0036, 0.0025, 0.0034, 8);
    bezelGeo.rotateX(Math.PI / 2);
    const bezel = new THREE.Mesh(bezelGeo, materials.antiqueGold);
    bezel.position.set(0, 0, majorR + tubeR * 0.95);
    ringGroup.add(bezel);

    const gemGeo = new THREE.OctahedronGeometry(0.0034, 1);
    gemGeo.scale(1.0, 1.0, 0.72);
    const gem = new THREE.Mesh(gemGeo, materials.diamondStone);
    gem.position.set(0, 0, majorR + tubeR * 2.2);
    ringGroup.add(gem);
  } else {
    // Refined dual-bevel groom's band with subtle central diamond inset on +Z dorsal face
    const ridgeGeo = new THREE.TorusGeometry(majorR + tubeR * 0.25, tubeR * 0.35, 8, 28);
    ridgeGeo.rotateX(Math.PI / 2);
    const ridge = new THREE.Mesh(ridgeGeo, materials.antiqueGold);
    ringGroup.add(ridge);

    const insetGeo = new THREE.BoxGeometry(0.0032, 0.0028, 0.002);
    const inset = new THREE.Mesh(insetGeo, materials.diamondStone);
    inset.position.set(0, 0, majorR + tubeR * 0.85);
    ringGroup.add(inset);
  }

  return ringGroup;
}

export function buildRajasthaniCourtyard(
  scene: THREE.Scene,
  materials: EngagementPBRMaterialSet
): CourtyardDecorHandles {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  // Warm sunset courtyard atmosphere & sky fog
  scene.background = new THREE.Color("#efdab9");
  scene.fog = new THREE.FogExp2("#edd6b2", 0.045);
  scene.environment = materials.envMap;

  // Lighting: Warm Golden-Hour Key + Soft Courtyard Sky Fill + Warm Rim + Brass Lanterns
  const hemi = new THREE.HemisphereLight("#fff3dc", "#b88456", 0.95);
  group.add(hemi);

  const keyLight = new THREE.DirectionalLight("#ffe4b8", 1.85);
  keyLight.position.set(2.4, 4.2, 3.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 14;
  keyLight.shadow.camera.left = -2.6;
  keyLight.shadow.camera.right = 2.6;
  keyLight.shadow.camera.top = 2.8;
  keyLight.shadow.camera.bottom = -0.5;
  keyLight.shadow.bias = -0.0005;
  group.add(keyLight);

  const fillLight = new THREE.DirectionalLight("#ffd9e2", 0.65);
  fillLight.position.set(-2.6, 2.2, 2.2);
  group.add(fillLight);

  const rimLight = new THREE.DirectionalLight("#ffd085", 0.9);
  rimLight.position.set(-0.6, 3.1, -3.2);
  group.add(rimLight);

  // Subtle close-up hand fill light (soft, warm, non-intrusive)
  const handLight = new THREE.PointLight("#fff2da", 0.65, 3.5, 1.5);
  handLight.position.set(0.0, 1.35, 1.25);
  group.add(handLight);

  // Courtyard Marble & Sandstone Floor
  const floorGeo = trackGeo(new THREE.PlaneGeometry(16, 14));
  floorGeo.rotateX(-Math.PI / 2);
  const floor = new THREE.Mesh(floorGeo, materials.courtyardFloor);
  floor.receiveShadow = true;
  group.add(floor);

  // Subtle raised ceremony marble carpet / lotus dais at center
  const daisGeo = trackGeo(new THREE.CylinderGeometry(1.75, 1.82, 0.018, 48));
  const dais = new THREE.Mesh(daisGeo, materials.marbleIvory);
  dais.position.set(0, 0.009, 0.05);
  dais.receiveShadow = true;
  group.add(dais);

  const daisRimGeo = trackGeo(new THREE.TorusGeometry(1.76, 0.014, 8, 48));
  daisRimGeo.rotateX(Math.PI / 2);
  const daisRim = new THREE.Mesh(daisRimGeo, materials.antiqueGold);
  daisRim.position.set(0, 0.02, 0.05);
  group.add(daisRim);

  // Background Rajasthani Sandstone Arcade (3 grand cusped arches behind family)
  const archWallZ = -2.85;
  const archSpans = [-2.2, 0, 2.2];
  for (const ax of archSpans) {
    const arch = createCuspedArchMesh(1.9, 2.85, 0.28, materials.sandstone);
    trackGeo(arch.geometry);
    arch.position.set(ax, 0, archWallZ);
    group.add(arch);

    // Carved pillar bases & capitals
    for (const px of [ax - 0.98, ax + 0.98]) {
      const colGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.13, 2.75, 14));
      const col = new THREE.Mesh(colGeo, materials.marbleIvory);
      col.position.set(px, 1.375, archWallZ + 0.26);
      col.castShadow = true;
      col.receiveShadow = true;
      group.add(col);
    }

    // Hanging Brass Lantern in each arch
    const lantern = createBrassLantern(materials);
    lantern.position.set(ax, 2.28, archWallZ + 0.16);
    group.add(lantern);
  }

  // Side Courtyard Walls (warm sandstone enclosure for wide & close-up angles)
  for (const side of [-1, 1]) {
    const sideArch = createCuspedArchMesh(2.4, 2.9, 0.26, materials.sandstone);
    trackGeo(sideArch.geometry);
    sideArch.rotation.y = side * -Math.PI * 0.48;
    sideArch.position.set(side * 3.5, 0, -1.0);
    group.add(sideArch);
  }

  // Back wall behind arches (warm sunlit pavilion courtyard backdrop)
  const backdropGeo = trackGeo(new THREE.PlaneGeometry(14, 5));
  const backdrop = new THREE.Mesh(backdropGeo, materials.marbleIvory);
  backdrop.position.set(0, 2.4, archWallZ - 0.75);
  group.add(backdrop);

  // Subtle courtyard sandstone step separating ceremony foreground from family background
  const stepGeo = trackGeo(new THREE.BoxGeometry(7.2, 0.12, 1.8));
  const step = new THREE.Mesh(stepGeo, materials.sandstone);
  step.position.set(0, 0.06, -1.75);
  step.receiveShadow = true;
  group.add(step);

  // Two wide scalloped brass urli floral bowls flanking the rear arches
  for (const ux of [-1.55, 1.55]) {
    const urnGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.14, 0.14, 20));
    const urn = new THREE.Mesh(urnGeo, materials.antiqueGold);
    urn.position.set(ux, 0.19, -1.55);
    urn.castShadow = true;
    group.add(urn);

    const rimGeo = trackGeo(new THREE.TorusGeometry(0.24, 0.015, 8, 24));
    rimGeo.rotateX(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, materials.antiqueGold);
    rim.position.set(ux, 0.26, -1.55);
    group.add(rim);

    // Floating rose blooms inside the wide urli bowl
    for (let f = 0; f < 6; f++) {
      const a = (f / 6) * Math.PI * 2;
      const r = f === 0 ? 0 : 0.11;
      const bloomGeo = trackGeo(new THREE.SphereGeometry(0.042, 8, 6));
      bloomGeo.scale(1, 0.55, 1);
      const bloom = new THREE.Mesh(
        bloomGeo,
        f % 2 === 0 ? materials.petalRose : materials.petalBlush
      );
      bloom.position.set(ux + Math.cos(a) * r, 0.262, -1.55 + Math.sin(a) * r);
      group.add(bloom);
    }
  }

  // Warm ambient courtyard point lights near lanterns
  const lanternLightL = new THREE.PointLight("#ffbe6b", 1.2, 5.5, 1.6);
  lanternLightL.position.set(-1.6, 2.1, -2.2);
  group.add(lanternLightL);

  const lanternLightR = new THREE.PointLight("#ffbe6b", 1.2, 5.5, 1.6);
  lanternLightR.position.set(1.6, 2.1, -2.2);
  group.add(lanternLightR);

  // 3D Rose Petals (confined behind couple z < -0.35 so faces & hands stay clear!)
  const petalGeo = trackGeo(createPetalGeometry());
  const petals: CourtyardDecorHandles["petals"] = [];
  let seed = 31415;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 24; i++) {
    const mat = i % 3 === 0 ? materials.petalBlush : materials.petalRose;
    const mesh = new THREE.Mesh(petalGeo, mat);
    const baseX = (rand() - 0.5) * 2.5;
    const baseY = 1.9 + rand() * 0.9;
    const baseZ = -0.45 - rand() * 1.1; // strictly behind couple!
    mesh.position.set(baseX, baseY, baseZ);
    mesh.visible = false;
    group.add(mesh);

    petals.push({
      mesh,
      baseX,
      baseY,
      baseZ,
      speedY: 0.35 + rand() * 0.25,
      swayAmp: 0.08 + rand() * 0.1,
      swayFreq: 1.6 + rand() * 1.4,
      rotSpeed: [1.1 + rand(), 1.5 + rand(), 0.9 + rand()],
      phase: rand() * Math.PI * 2,
    });
  }

  scene.add(group);

  return {
    group,
    petals,
    dispose: () => {
      for (const g of geometries) g.dispose();
    },
  };
}
