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

function createCuspedArchMesh(
  span: number,
  height: number,
  depth: number,
  material: THREE.Material,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T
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
    const archY1 = height * (0.62 + 0.27 * Math.sin(t1 * Math.PI));
    const archYm =
      height * (0.62 + 0.27 * Math.sin(((t0 + t1) * 0.5) * Math.PI)) - 0.08;
    shape.quadraticCurveTo(xm, archYm, x1, archY1);
    void x0;
  }

  shape.lineTo(-half, 0);
  shape.closePath();

  const extrudeGeo = trackGeo(
    new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.028,
      bevelSize: 0.022,
      bevelSegments: 2,
    })
  );
  const mesh = new THREE.Mesh(extrudeGeo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function createBrassLantern(
  materials: EngagementPBRMaterialSet,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T
): THREE.Group {
  const g = new THREE.Group();
  const chain = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.007, 0.007, 0.56, 6)),
    materials.antiqueGold
  );
  chain.position.y = 0.28;
  g.add(chain);

  const crown = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.024, 0.006, 6, 12)),
    materials.antiqueGold
  );
  crown.position.y = 0.06;
  g.add(crown);

  const cap = new THREE.Mesh(
    trackGeo(new THREE.ConeGeometry(0.105, 0.085, 8)),
    materials.antiqueGold
  );
  cap.position.y = 0.02;
  g.add(cap);

  const glass = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.072, 0.058, 0.15, 8)),
    materials.lanternGlow
  );
  glass.position.y = -0.075;
  g.add(glass);

  // Thin vertical brass cage ribs
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const rib = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.004, 0.004, 0.155, 5)),
      materials.antiqueGold
    );
    rib.position.set(Math.cos(a) * 0.068, -0.075, Math.sin(a) * 0.068);
    g.add(rib);
  }

  const base = new THREE.Mesh(
    trackGeo(new THREE.ConeGeometry(0.068, 0.065, 8)),
    materials.antiqueGold
  );
  base.rotation.x = Math.PI;
  base.position.y = -0.17;
  g.add(base);

  return g;
}

function createPalaceChhatri(
  scale: number,
  materials: EngagementPBRMaterialSet,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T
): THREE.Group {
  const g = new THREE.Group();

  // Base platform
  const plinth = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.46, 0.5, 0.08, 8)),
    materials.sandstoneTrim
  );
  plinth.position.y = 0.04;
  g.add(plinth);

  // 4 slender sandstone chhatri pillars
  const pGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.038, 0.52, 8));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const p = new THREE.Mesh(pGeo, materials.marbleIvory);
    p.position.set(Math.cos(a) * 0.3, 0.34, Math.sin(a) * 0.3);
    g.add(p);
  }

  // Eaves (Chhajja)
  const eave = new THREE.Mesh(
    trackGeo(new THREE.ConeGeometry(0.54, 0.12, 8)),
    materials.sandstoneTrim
  );
  eave.position.y = 0.64;
  g.add(eave);

  // Ribbed Rajasthani Dome
  const dome = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.36, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.62)),
    materials.marbleIvory
  );
  dome.scale.set(1, 1.18, 1);
  dome.position.y = 0.68;
  g.add(dome);

  // Inverted lotus cap + golden kalash finial
  const finialStem = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.015, 0.035, 0.18, 10)),
    materials.antiqueGold
  );
  finialStem.position.y = 1.14;
  g.add(finialStem);

  const kalashOrb = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.042, 10, 8)),
    materials.antiqueGold
  );
  kalashOrb.position.y = 1.12;
  g.add(kalashOrb);

  g.scale.setScalar(scale);
  return g;
}

function createFloralToran(
  span: number,
  sag: number,
  materials: EngagementPBRMaterialSet,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T
): THREE.Group {
  const g = new THREE.Group();
  const count = 19;
  const bloomGeo = trackGeo(new THREE.SphereGeometry(0.036, 8, 6));

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = THREE.MathUtils.lerp(-span * 0.46, span * 0.46, t);
    const y = -Math.sin(t * Math.PI) * sag;
    const mat =
      i % 4 === 0 ? materials.marigoldCrimson : materials.marigoldGold;
    const bloom = new THREE.Mesh(bloomGeo, mat);
    bloom.position.set(x, y, 0);
    bloom.scale.setScalar(i % 2 === 0 ? 1.05 : 0.88);
    g.add(bloom);
  }

  return g;
}

function createDiyaPedestal(
  materials: EngagementPBRMaterialSet,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T
): { group: THREE.Group; flame: THREE.Mesh } {
  const g = new THREE.Group();

  const base = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.055, 0.085, 0.04, 14)),
    materials.antiqueGold
  );
  base.position.y = 0.02;
  g.add(base);

  const stem = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.018, 0.028, 0.24, 10)),
    materials.antiqueGold
  );
  stem.position.y = 0.16;
  g.add(stem);

  const bowl = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.072, 0.025, 0.04, 14)),
    materials.antiqueGold
  );
  bowl.position.y = 0.29;
  g.add(bowl);

  const flameGeo = trackGeo(new THREE.ConeGeometry(0.018, 0.055, 8));
  const flame = new THREE.Mesh(flameGeo, materials.flameEmissive);
  flame.position.y = 0.335;
  g.add(flame);

  return { group: g, flame };
}

function createPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.018, 0.01, 0.024, 0.032, 0.004, 0.044);
  shape.bezierCurveTo(-0.02, 0.035, -0.018, 0.01, 0, 0);
  const geo = new THREE.ShapeGeometry(shape, 6);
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

  const tubeR = isBrideRing ? 0.0019 : 0.0026;
  const majorR = fingerRadius + tubeR * 0.92;

  const bandGeo = new THREE.TorusGeometry(majorR, tubeR, 16, 36);
  bandGeo.rotateX(Math.PI / 2);
  const band = new THREE.Mesh(bandGeo, materials.antiqueGold);
  band.castShadow = true;
  ringGroup.add(band);

  if (isBrideRing) {
    const bezelGeo = new THREE.CylinderGeometry(0.0036, 0.0025, 0.0034, 8);
    bezelGeo.rotateX(Math.PI / 2);
    const bezel = new THREE.Mesh(bezelGeo, materials.antiqueGold);
    bezel.position.set(0, 0, majorR + tubeR * 0.95);
    ringGroup.add(bezel);

    const gemGeo = new THREE.OctahedronGeometry(0.0036, 1);
    gemGeo.scale(1.0, 1.0, 0.72);
    const gem = new THREE.Mesh(gemGeo, materials.diamondStone);
    gem.position.set(0, 0, majorR + tubeR * 2.25);
    ringGroup.add(gem);
  } else {
    const ridgeGeo = new THREE.TorusGeometry(majorR + tubeR * 0.25, tubeR * 0.35, 10, 32);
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

  // Warm Jaipur twilight sky dome & crisp horizon depth
  scene.background = new THREE.Color("#ecc49e");
  scene.fog = new THREE.FogExp2("#e8c19b", 0.014);
  scene.environment = materials.envMap;

  const skyGeo = trackGeo(new THREE.SphereGeometry(22, 32, 20));
  const skyDome = new THREE.Mesh(skyGeo, materials.skyDome);
  skyDome.position.set(0, 1.4, -2);
  group.add(skyDome);

  // Lighting: Balanced Golden-Hour Key + Rose Sky Fill + Warm Rim + Gentle Hand Catchlight
  const hemi = new THREE.HemisphereLight("#fff1d6", "#a87048", 0.85);
  group.add(hemi);

  const keyLight = new THREE.DirectionalLight("#ffe2b5", 1.55);
  keyLight.position.set(2.5, 4.4, 3.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 14;
  keyLight.shadow.camera.left = -2.8;
  keyLight.shadow.camera.right = 2.8;
  keyLight.shadow.camera.top = 3.0;
  keyLight.shadow.camera.bottom = -0.5;
  keyLight.shadow.bias = -0.0005;
  group.add(keyLight);

  const fillLight = new THREE.DirectionalLight("#ffd4df", 0.52);
  fillLight.position.set(-2.7, 2.3, 2.3);
  group.add(fillLight);

  const rimLight = new THREE.DirectionalLight("#ffc875", 0.75);
  rimLight.position.set(-0.5, 3.2, -3.4);
  group.add(rimLight);

  const handLight = new THREE.PointLight("#fff0d4", 0.28, 3.2, 1.6);
  handLight.position.set(0.0, 1.36, 1.25);
  group.add(handLight);

  // Courtyard Sandstone & Cream Marble Inlay Floor
  const floorGeo = trackGeo(new THREE.PlaneGeometry(18, 16));
  floorGeo.rotateX(-Math.PI / 2);
  const floor = new THREE.Mesh(floorGeo, materials.courtyardFloor);
  floor.receiveShadow = true;
  group.add(floor);

  // Ceremony Makrana Marble Lotus Mandala Dais (exact top y = 0.018 preserved!)
  const daisGeo = trackGeo(new THREE.CylinderGeometry(1.76, 1.84, 0.018, 64));
  const dais = new THREE.Mesh(daisGeo, materials.daisTop);
  dais.position.set(0, 0.009, 0.05);
  dais.receiveShadow = true;
  group.add(dais);

  const daisRimGeo = trackGeo(new THREE.TorusGeometry(1.77, 0.016, 10, 64));
  daisRimGeo.rotateX(Math.PI / 2);
  const daisRim = new THREE.Mesh(daisRimGeo, materials.antiqueGold);
  daisRim.position.set(0, 0.02, 0.05);
  group.add(daisRim);

  // Grand Rear Rajasthani Palace Arcade (3 cusped arches + sculpted columns + rooftop chhatris)
  const archWallZ = -2.85;
  const archSpans = [-2.2, 0, 2.2];

  for (const ax of archSpans) {
    const arch = createCuspedArchMesh(1.9, 2.85, 0.28, materials.sandstone, trackGeo);
    arch.position.set(ax, 0, archWallZ);
    group.add(arch);

    // Floral Marigold & Rose Toran draped gracefully beneath each cusped arch
    const toran = createFloralToran(1.76, 0.22, materials, trackGeo);
    toran.position.set(ax, 2.48, archWallZ + 0.29);
    group.add(toran);

    // Carved pillar shafts with Makrana marble bases & sandstone bracket capitals
    for (const px of [ax - 0.98, ax + 0.98]) {
      const baseGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.22, 0.32));
      const base = new THREE.Mesh(baseGeo, materials.sandstoneTrim);
      base.position.set(px, 0.11, archWallZ + 0.26);
      base.castShadow = true;
      base.receiveShadow = true;
      group.add(base);

      const colGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.13, 2.38, 14));
      const col = new THREE.Mesh(colGeo, materials.marbleIvory);
      col.position.set(px, 1.41, archWallZ + 0.26);
      col.castShadow = true;
      col.receiveShadow = true;
      group.add(col);

      const capGeo = trackGeo(new THREE.CylinderGeometry(0.19, 0.12, 0.18, 8));
      const cap = new THREE.Mesh(capGeo, materials.sandstoneTrim);
      cap.position.set(px, 2.66, archWallZ + 0.26);
      group.add(cap);
    }

    // Hanging Brass Lantern inside each arch
    const lantern = createBrassLantern(materials, trackGeo);
    lantern.position.set(ax, 2.24, archWallZ + 0.16);
    group.add(lantern);
  }

  // Carved Palace Rooftop Cornice (Chhajja) & Crested Parapet
  const corniceGeo = trackGeo(new THREE.BoxGeometry(7.2, 0.14, 0.56));
  const cornice = new THREE.Mesh(corniceGeo, materials.sandstoneTrim);
  cornice.position.set(0, 2.92, archWallZ + 0.14);
  group.add(cornice);

  const parapetGeo = trackGeo(new THREE.BoxGeometry(7.0, 0.18, 0.24));
  const parapet = new THREE.Mesh(parapetGeo, materials.sandstone);
  parapet.position.set(0, 3.08, archWallZ + 0.14);
  group.add(parapet);

  // Three Royal Palace Chhatri Domes crowning the skyline
  const centerChhatri = createPalaceChhatri(1.0, materials, trackGeo);
  centerChhatri.position.set(0, 3.16, archWallZ + 0.14);
  group.add(centerChhatri);

  for (const cx of [-2.2, 2.2]) {
    const sideChhatri = createPalaceChhatri(0.76, materials, trackGeo);
    sideChhatri.position.set(cx, 3.16, archWallZ + 0.14);
    group.add(sideChhatri);
  }

  // Side Courtyard Enclosure Arches
  for (const side of [-1, 1]) {
    const sideArch = createCuspedArchMesh(2.4, 2.9, 0.26, materials.sandstone, trackGeo);
    sideArch.rotation.y = side * -Math.PI * 0.48;
    sideArch.position.set(side * 3.55, 0, -1.0);
    group.add(sideArch);
  }

  // Rear Courtyard Sandstone Step (top y = 0.12 preserved for family members!)
  const stepGeo = trackGeo(new THREE.BoxGeometry(7.2, 0.12, 1.8));
  const step = new THREE.Mesh(stepGeo, materials.sandstone);
  step.position.set(0, 0.06, -1.75);
  step.receiveShadow = true;
  group.add(step);

  const stepTrimGeo = trackGeo(new THREE.BoxGeometry(7.22, 0.025, 0.06));
  const stepTrim = new THREE.Mesh(stepTrimGeo, materials.sandstoneTrim);
  stepTrim.position.set(0, 0.122, -0.86);
  group.add(stepTrim);

  // Two wide scalloped brass urli floral bowls flanking the rear arches
  for (const ux of [-1.58, 1.58]) {
    const urnGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.14, 0.14, 24));
    const urn = new THREE.Mesh(urnGeo, materials.antiqueGold);
    urn.position.set(ux, 0.19, -1.52);
    urn.castShadow = true;
    group.add(urn);

    const rimGeo = trackGeo(new THREE.TorusGeometry(0.24, 0.015, 10, 28));
    rimGeo.rotateX(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, materials.antiqueGold);
    rim.position.set(ux, 0.26, -1.52);
    group.add(rim);

    for (let f = 0; f < 7; f++) {
      const a = (f / 6) * Math.PI * 2;
      const r = f === 0 ? 0 : 0.115;
      const bloomGeo = trackGeo(new THREE.SphereGeometry(0.042, 8, 6));
      bloomGeo.scale(1, 0.55, 1);
      const bloom = new THREE.Mesh(
        bloomGeo,
        f % 2 === 0 ? materials.petalRose : materials.petalBlush
      );
      bloom.position.set(ux + Math.cos(a) * r, 0.262, -1.52 + Math.sin(a) * r);
      group.add(bloom);
    }
  }

  // Six Sculpted Brass Diya Pedestals with Flickering Candle Flames
  const flames: CourtyardDecorHandles["flames"] = [];
  const diyaPositions: [number, number, number][] = [
    [-1.62, 0.0, -0.45],
    [1.62, 0.0, -0.45],
    [-1.88, 0.12, -1.05],
    [1.88, 0.12, -1.05],
    [-2.42, 0.12, -1.58],
    [2.42, 0.12, -1.58],
  ];

  diyaPositions.forEach(([dx, dy, dz], idx) => {
    const { group: diya, flame } = createDiyaPedestal(materials, trackGeo);
    diya.position.set(dx, dy, dz);
    group.add(diya);
    flames.push({ mesh: flame, baseScaleY: 1, phase: idx * 1.37 });
  });

  // Warm ambient courtyard point lights near lanterns & diyas
  const lanternLightL = new THREE.PointLight("#ffbd66", 1.35, 6.0, 1.5);
  lanternLightL.position.set(-1.6, 2.05, -2.15);
  group.add(lanternLightL);

  const lanternLightR = new THREE.PointLight("#ffbd66", 1.35, 6.0, 1.5);
  lanternLightR.position.set(1.6, 2.05, -2.15);
  group.add(lanternLightR);

  // 3D Rose Petals (confined behind couple z < -0.45 so faces & hands stay clear!)
  const petalGeo = trackGeo(createPetalGeometry());
  const petals: CourtyardDecorHandles["petals"] = [];
  let seed = 31415;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 28; i++) {
    const mat = i % 3 === 0 ? materials.petalBlush : materials.petalRose;
    const mesh = new THREE.Mesh(petalGeo, mat);
    const baseX = (rand() - 0.5) * 2.8;
    const baseY = 1.9 + rand() * 1.1;
    const baseZ = -0.48 - rand() * 1.2;
    mesh.position.set(baseX, baseY, baseZ);
    mesh.visible = false;
    group.add(mesh);

    petals.push({
      mesh,
      baseX,
      baseY,
      baseZ,
      speedY: 0.34 + rand() * 0.25,
      swayAmp: 0.08 + rand() * 0.1,
      swayFreq: 1.5 + rand() * 1.3,
      rotSpeed: [1.1 + rand(), 1.5 + rand(), 0.9 + rand()],
      phase: rand() * Math.PI * 2,
    });
  }

  // Soft Golden Bokeh Light Motes drifting in background courtyard air
  const moteGeo = trackGeo(new THREE.SphereGeometry(0.014, 6, 6));
  const motes: CourtyardDecorHandles["motes"] = [];
  for (let i = 0; i < 26; i++) {
    const mesh = new THREE.Mesh(moteGeo, materials.dustMoteGold);
    const baseX = (rand() - 0.5) * 4.4;
    const baseY = 0.55 + rand() * 2.2;
    const baseZ = -0.75 - rand() * 1.85;
    mesh.position.set(baseX, baseY, baseZ);
    group.add(mesh);

    motes.push({
      mesh,
      baseX,
      baseY,
      baseZ,
      speedY: 0.06 + rand() * 0.08,
      driftAmp: 0.06 + rand() * 0.08,
      phase: rand() * Math.PI * 2,
    });
  }

  scene.add(group);

  return {
    group,
    petals,
    flames,
    motes,
    dispose: () => {
      for (const g of geometries) g.dispose();
    },
  };
}
