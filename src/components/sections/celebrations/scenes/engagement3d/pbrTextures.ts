import * as THREE from "three";

export interface EngagementPBRMaterialSet {
  skinJugal: THREE.MeshPhysicalMaterial;
  skinAvni: THREE.MeshPhysicalMaterial;
  skinAvniHand: THREE.MeshPhysicalMaterial;
  skinFamily: THREE.MeshPhysicalMaterial;
  sherwaniIvory: THREE.MeshPhysicalMaterial;
  burgundyVelvet: THREE.MeshPhysicalMaterial;
  lehengaRose: THREE.MeshPhysicalMaterial;
  dupattaSheerRose: THREE.MeshPhysicalMaterial;
  antiqueGold: THREE.MeshStandardMaterial;
  diamondStone: THREE.MeshPhysicalMaterial;
  hairDark: THREE.MeshStandardMaterial;
  hairSilver: THREE.MeshStandardMaterial;
  eyeSclera: THREE.MeshStandardMaterial;
  eyeIris: THREE.MeshPhysicalMaterial;
  lipWarm: THREE.MeshPhysicalMaterial;
  shoeLeather: THREE.MeshStandardMaterial;
  familyIvory: THREE.MeshPhysicalMaterial;
  familySaffron: THREE.MeshPhysicalMaterial;
  familySage: THREE.MeshPhysicalMaterial;
  courtyardFloor: THREE.MeshStandardMaterial;
  sandstone: THREE.MeshStandardMaterial;
  marbleIvory: THREE.MeshStandardMaterial;
  lanternGlow: THREE.MeshStandardMaterial;
  petalRose: THREE.MeshPhysicalMaterial;
  petalBlush: THREE.MeshPhysicalMaterial;
  envMap: THREE.Texture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function createSkinTextures(baseHex: string, blushHex: string, withMehendi: boolean) {
  const size = 512;
  const [colC, colCtx] = makeCanvas(size, size);
  const [bumpC, bumpCtx] = makeCanvas(size, size);

  colCtx.fillStyle = baseHex;
  colCtx.fillRect(0, 0, size, size);

  // Subtle warm undertone gradients
  const grad = colCtx.createRadialGradient(size * 0.5, size * 0.48, 20, size * 0.5, size * 0.5, size * 0.55);
  grad.addColorStop(0, blushHex);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  colCtx.globalAlpha = 0.16;
  colCtx.fillStyle = grad;
  colCtx.fillRect(0, 0, size, size);
  colCtx.globalAlpha = 1;

  bumpCtx.fillStyle = "#808080";
  bumpCtx.fillRect(0, 0, size, size);

  // Fine natural skin micro-grain (deterministic PRNG)
  let seed = withMehendi ? 9187 : 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 6500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 1.4;
    const shade = rand() > 0.5 ? "rgba(255,235,215,0.035)" : "rgba(110,60,40,0.04)";
    colCtx.fillStyle = shade;
    colCtx.beginPath();
    colCtx.arc(x, y, r, 0, Math.PI * 2);
    colCtx.fill();

    const bVal = Math.floor(118 + rand() * 20);
    bumpCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bumpCtx.fillRect(x, y, 1.5, 1.5);
  }

  // Delicate bridal henna motif on Avni's hand skin texture
  if (withMehendi) {
    colCtx.save();
    colCtx.strokeStyle = "rgba(122, 42, 24, 0.34)";
    colCtx.fillStyle = "rgba(122, 42, 24, 0.28)";
    colCtx.lineWidth = 2.2;
    const cx = size * 0.5;
    const cy = size * 0.52;
    // Mandala motif centered on dorsal/palm area
    for (let ring = 1; ring <= 3; ring++) {
      colCtx.beginPath();
      colCtx.arc(cx, cy, ring * 22, 0, Math.PI * 2);
      colCtx.stroke();
    }
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      colCtx.beginPath();
      colCtx.ellipse(
        cx + Math.cos(a) * 44,
        cy + Math.sin(a) * 44,
        10,
        5,
        a,
        0,
        Math.PI * 2
      );
      colCtx.stroke();
    }
    colCtx.restore();
  }

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function createEmbroideryTextures(options: {
  baseColor: string;
  slubColor: string;
  motifColor: string;
  accentColor: string;
  density: number;
  hasHemBorder?: boolean;
}) {
  const size = 512;
  const [colC, colCtx] = makeCanvas(size, size);
  const [bumpC, bumpCtx] = makeCanvas(size, size);
  const [roughC, roughCtx] = makeCanvas(size, size);

  colCtx.fillStyle = options.baseColor;
  colCtx.fillRect(0, 0, size, size);

  bumpCtx.fillStyle = "#787878";
  bumpCtx.fillRect(0, 0, size, size);

  roughCtx.fillStyle = "#b8b8b8"; // ~0.72 natural woven silk roughness
  roughCtx.fillRect(0, 0, size, size);

  // Raw silk horizontal & vertical fine weave slubs
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 1600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 8 + rand() * 34;
    colCtx.strokeStyle = options.slubColor;
    colCtx.globalAlpha = 0.14;
    colCtx.lineWidth = 1;
    colCtx.beginPath();
    if (rand() > 0.35) {
      colCtx.moveTo(x, y);
      colCtx.lineTo(x + len, y);
    } else {
      colCtx.moveTo(x, y);
      colCtx.lineTo(x, y + len * 0.6);
    }
    colCtx.stroke();

    bumpCtx.strokeStyle = rand() > 0.5 ? "#929292" : "#666666";
    bumpCtx.globalAlpha = 0.25;
    bumpCtx.beginPath();
    bumpCtx.moveTo(x, y);
    bumpCtx.lineTo(x + len, y);
    bumpCtx.stroke();
  }
  colCtx.globalAlpha = 1;
  bumpCtx.globalAlpha = 1;

  // Delicate zari floral bootis
  const step = Math.floor(size / options.density);
  for (let gx = step / 2; gx < size; gx += step) {
    for (let gy = step / 2; gy < size; gy += step) {
      const ox = gx + (Math.floor(gy / step) % 2 === 0 ? 0 : step * 0.5);
      const oy = gy;
      const drawMotif = (
        ctx: CanvasRenderingContext2D,
        color: string,
        acc: string,
        scale: number
      ) => {
        ctx.save();
        ctx.translate(ox % size, oy % size);
        ctx.fillStyle = color;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.6 * scale;
        // Center stem & teardrop paisley/floral
        for (let p = 0; p < 6; p++) {
          const a = (p / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.ellipse(
            Math.cos(a) * 6 * scale,
            Math.sin(a) * 6 * scale,
            3.2 * scale,
            1.7 * scale,
            a,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.fillStyle = acc;
        ctx.beginPath();
        ctx.arc(0, 0, 2.5 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      drawMotif(colCtx, options.motifColor, options.accentColor, 1.0);
      drawMotif(bumpCtx, "#d8d8d8", "#f0f0f0", 1.05);
      drawMotif(roughCtx, "#484848", "#505050", 1.0);
    }
  }

  // Ornate zari border band at bottom of UV (v ~ 0.84..0.98) for sherwani hem / lehenga border
  if (options.hasHemBorder) {
    const borderY = size * 0.84;
    const borderH = size * 0.14;
    colCtx.fillStyle = options.motifColor;
    colCtx.globalAlpha = 0.9;
    colCtx.fillRect(0, borderY, size, 5);
    colCtx.fillRect(0, borderY + borderH - 5, size, 5);
    colCtx.globalAlpha = 0.25;
    colCtx.fillStyle = options.accentColor;
    colCtx.fillRect(0, borderY + 6, size, borderH - 12);
    colCtx.globalAlpha = 1;

    bumpCtx.fillStyle = "#e0e0e0";
    bumpCtx.fillRect(0, borderY, size, 6);
    bumpCtx.fillRect(0, borderY + borderH - 6, size, 6);

    roughCtx.fillStyle = "#464646";
    roughCtx.fillRect(0, borderY, size, borderH);

    for (let x = 14; x < size; x += 28) {
      colCtx.strokeStyle = options.motifColor;
      colCtx.lineWidth = 2;
      colCtx.beginPath();
      colCtx.arc(x, borderY + borderH * 0.5, 9, 0, Math.PI * 2);
      colCtx.stroke();
      colCtx.fillStyle = options.accentColor;
      colCtx.beginPath();
      colCtx.arc(x, borderY + borderH * 0.5, 3.2, 0, Math.PI * 2);
      colCtx.fill();

      bumpCtx.strokeStyle = "#ececec";
      bumpCtx.lineWidth = 2.4;
      bumpCtx.beginPath();
      bumpCtx.arc(x, borderY + borderH * 0.5, 9, 0, Math.PI * 2);
      bumpCtx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughC);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap, roughnessMap };
}

function createCourtyardTileTexture() {
  const size = 512;
  const [colC, colCtx] = makeCanvas(size, size);
  const [bumpC, bumpCtx] = makeCanvas(size, size);

  // Warm Jaipur sandstone + cream marble diamond inlay
  colCtx.fillStyle = "#ecd7b8";
  colCtx.fillRect(0, 0, size, size);

  bumpCtx.fillStyle = "#909090";
  bumpCtx.fillRect(0, 0, size, size);

  const step = 128;
  for (let gx = 0; gx < size; gx += step) {
    for (let gy = 0; gy < size; gy += step) {
      const isAlt = ((gx + gy) / step) % 2 === 0;
      colCtx.fillStyle = isAlt ? "#f5e7cf" : "#e3c59b";
      colCtx.fillRect(gx + 3, gy + 3, step - 6, step - 6);

      // Subtle antique-gold / rose sandstone inlay diamond
      colCtx.strokeStyle = "rgba(176, 128, 56, 0.35)";
      colCtx.lineWidth = 2;
      colCtx.beginPath();
      colCtx.moveTo(gx + step * 0.5, gy + 14);
      colCtx.lineTo(gx + step - 14, gy + step * 0.5);
      colCtx.lineTo(gx + step * 0.5, gy + step - 14);
      colCtx.lineTo(gx + 14, gy + step * 0.5);
      colCtx.closePath();
      colCtx.stroke();

      // Grout seams in bump
      bumpCtx.strokeStyle = "#484848";
      bumpCtx.lineWidth = 4;
      bumpCtx.strokeRect(gx, gy, step, step);
    }
  }

  // Subtle stone mineral speckle
  let seed = 701;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 4000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    colCtx.fillStyle = rand() > 0.5 ? "rgba(255,250,240,0.08)" : "rgba(140,95,55,0.06)";
    colCtx.fillRect(x, y, 2, 2);
  }

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(5, 5);

  const bumpMap = new THREE.CanvasTexture(bumpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(5, 5);

  return { map, bumpMap };
}

function createWarmCourtyardEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  // Warm Rajasthani sunset/courtyard dome gradient
  const domeGeo = new THREE.SphereGeometry(20, 24, 16);
  const [c, ctx] = makeCanvas(256, 128);
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0.0, "#fff4de"); // warm sky zenith
  grad.addColorStop(0.45, "#ffd79d"); // golden horizon glow
  grad.addColorStop(0.6, "#f4b97c"); // amber courtyard walls
  grad.addColorStop(1.0, "#8f5934"); // warm sandstone bounce
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);
  // Warm key sun hotspot for subtle specular catchlights on gold rings
  const sunGrad = ctx.createRadialGradient(170, 36, 2, 170, 36, 36);
  sunGrad.addColorStop(0, "rgba(255, 252, 235, 1)");
  sunGrad.addColorStop(1, "rgba(255, 235, 190, 0)");
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, 256, 128);

  const domeTex = new THREE.CanvasTexture(c);
  domeTex.colorSpace = THREE.SRGBColorSpace;
  const domeMat = new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide });
  envScene.add(new THREE.Mesh(domeGeo, domeMat));

  const envRT = pmrem.fromScene(envScene, 0.04);
  domeGeo.dispose();
  domeMat.dispose();
  domeTex.dispose();
  pmrem.dispose();

  return envRT.texture;
}

export function createEngagementPBRMaterials(
  renderer: THREE.WebGLRenderer
): EngagementPBRMaterialSet {
  const disposables: (THREE.Texture | THREE.Material)[] = [];
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposables.push(t);
    return t;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };

  const envMap = trackTex(createWarmCourtyardEnvMap(renderer));

  const jugalSkinTex = createSkinTextures("#c68c65", "#d89474", false);
  trackTex(jugalSkinTex.map);
  trackTex(jugalSkinTex.bumpMap);

  const avniSkinTex = createSkinTextures("#d79f79", "#e6a488", false);
  trackTex(avniSkinTex.map);
  trackTex(avniSkinTex.bumpMap);

  const avniHandTex = createSkinTextures("#d79f79", "#e6a488", true);
  trackTex(avniHandTex.map);
  trackTex(avniHandTex.bumpMap);

  const sherwaniTex = createEmbroideryTextures({
    baseColor: "#efe2cc",
    slubColor: "#d9c4a3",
    motifColor: "#c29238",
    accentColor: "#781432",
    density: 6,
    hasHemBorder: true,
  });
  trackTex(sherwaniTex.map);
  trackTex(sherwaniTex.bumpMap);
  trackTex(sherwaniTex.roughnessMap);

  const lehengaTex = createEmbroideryTextures({
    baseColor: "#9c1942",
    slubColor: "#7d1033",
    motifColor: "#dbb056",
    accentColor: "#f4d78e",
    density: 6,
    hasHemBorder: true,
  });
  trackTex(lehengaTex.map);
  trackTex(lehengaTex.bumpMap);
  trackTex(lehengaTex.roughnessMap);

  const burgundyTex = createEmbroideryTextures({
    baseColor: "#6b102d",
    slubColor: "#4e0a20",
    motifColor: "#cfa34b",
    accentColor: "#e8c87a",
    density: 4,
    hasHemBorder: true,
  });
  trackTex(burgundyTex.map);
  trackTex(burgundyTex.bumpMap);
  trackTex(burgundyTex.roughnessMap);

  const floorTex = createCourtyardTileTexture();
  trackTex(floorTex.map);
  trackTex(floorTex.bumpMap);

  const skinJugal = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: jugalSkinTex.map,
      bumpMap: jugalSkinTex.bumpMap,
      bumpScale: 0.0025,
      roughness: 0.56,
      metalness: 0.0,
      sheen: 0.28,
      sheenRoughness: 0.65,
      sheenColor: new THREE.Color("#f4a68b"),
      clearcoat: 0.05,
      clearcoatRoughness: 0.65,
      envMapIntensity: 0.65,
    })
  );

  const skinAvni = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: avniSkinTex.map,
      bumpMap: avniSkinTex.bumpMap,
      bumpScale: 0.002,
      roughness: 0.53,
      metalness: 0.0,
      sheen: 0.32,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color("#ffb5a0"),
      clearcoat: 0.06,
      clearcoatRoughness: 0.6,
      envMapIntensity: 0.68,
    })
  );

  const skinAvniHand = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: avniHandTex.map,
      bumpMap: avniHandTex.bumpMap,
      bumpScale: 0.002,
      roughness: 0.53,
      metalness: 0.0,
      sheen: 0.32,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color("#ffb5a0"),
      clearcoat: 0.06,
      clearcoatRoughness: 0.6,
      envMapIntensity: 0.68,
    })
  );

  const skinFamily = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: jugalSkinTex.map,
      color: new THREE.Color("#f0d8c8"),
      roughness: 0.6,
      sheen: 0.2,
      sheenColor: new THREE.Color("#eba288"),
      envMapIntensity: 0.55,
    })
  );

  const sherwaniIvory = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: sherwaniTex.map,
      bumpMap: sherwaniTex.bumpMap,
      bumpScale: 0.006,
      roughnessMap: sherwaniTex.roughnessMap,
      roughness: 0.78,
      metalness: 0.03,
      sheen: 0.72,
      sheenRoughness: 0.48,
      sheenColor: new THREE.Color("#fff3dc"),
      envMapIntensity: 0.45,
    })
  );

  const burgundyVelvet = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: burgundyTex.map,
      bumpMap: burgundyTex.bumpMap,
      bumpScale: 0.005,
      roughnessMap: burgundyTex.roughnessMap,
      roughness: 0.76,
      metalness: 0.03,
      sheen: 0.85,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color("#d94872"),
      envMapIntensity: 0.45,
    })
  );

  const lehengaRose = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: lehengaTex.map,
      bumpMap: lehengaTex.bumpMap,
      bumpScale: 0.007,
      roughnessMap: lehengaTex.roughnessMap,
      roughness: 0.75,
      metalness: 0.04,
      sheen: 0.9,
      sheenRoughness: 0.42,
      sheenColor: new THREE.Color("#ff9cb8"),
      envMapIntensity: 0.48,
    })
  );

  const dupattaSheerRose = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#b4224e"),
      roughness: 0.42,
      metalness: 0.02,
      sheen: 0.9,
      sheenRoughness: 0.3,
      sheenColor: new THREE.Color("#ffd6e2"),
      transparent: true,
      opacity: 0.84,
      side: THREE.DoubleSide,
      envMapIntensity: 0.85,
    })
  );

  const antiqueGold = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#d6aa4f"),
      metalness: 0.88,
      roughness: 0.27,
      envMapIntensity: 0.92,
    })
  );

  const diamondStone = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#fffdf9"),
      metalness: 0.05,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 2.2,
      reflectivity: 1.0,
      envMapIntensity: 1.4,
    })
  );

  const hairDark = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1d1614"),
      roughness: 0.52,
      metalness: 0.04,
      envMapIntensity: 0.65,
    })
  );

  const hairSilver = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#9e9993"),
      roughness: 0.55,
      metalness: 0.08,
    })
  );

  const eyeSclera = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#f6f0ea"),
      roughness: 0.25,
      metalness: 0.0,
    })
  );

  const eyeIris = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2e1810"),
      roughness: 0.14,
      clearcoat: 0.95,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.1,
    })
  );

  const lipWarm = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#a85952"),
      roughness: 0.42,
      sheen: 0.25,
      sheenColor: new THREE.Color("#e89a90"),
    })
  );

  const shoeLeather = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#7b5122"),
      roughness: 0.45,
      metalness: 0.12,
    })
  );

  const familyIvory = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#efe3cd"),
      roughness: 0.68,
      sheen: 0.5,
      sheenColor: new THREE.Color("#fff7e8"),
    })
  );

  const familySaffron = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#c88433"),
      roughness: 0.62,
      sheen: 0.6,
      sheenColor: new THREE.Color("#f5cf87"),
    })
  );

  const familySage = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#6b7d64"),
      roughness: 0.66,
      sheen: 0.48,
      sheenColor: new THREE.Color("#b8c9b0"),
    })
  );

  const courtyardFloor = trackMat(
    new THREE.MeshStandardMaterial({
      map: floorTex.map,
      bumpMap: floorTex.bumpMap,
      bumpScale: 0.008,
      roughness: 0.78,
      metalness: 0.03,
      envMapIntensity: 0.48,
    })
  );

  const sandstone = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#cfa06d"),
      roughness: 0.88,
      metalness: 0.02,
      envMapIntensity: 0.38,
    })
  );

  const marbleIvory = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#efe1ca"),
      roughness: 0.56,
      metalness: 0.03,
      envMapIntensity: 0.55,
    })
  );

  const lanternGlow = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ffdf94"),
      emissive: new THREE.Color("#ffb647"),
      emissiveIntensity: 1.6,
      roughness: 0.3,
    })
  );

  const petalRose = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#b41e49"),
      roughness: 0.55,
      sheen: 0.75,
      sheenColor: new THREE.Color("#ff7b9e"),
      side: THREE.DoubleSide,
    })
  );

  const petalBlush = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e4879f"),
      roughness: 0.55,
      sheen: 0.75,
      sheenColor: new THREE.Color("#ffd8e2"),
      side: THREE.DoubleSide,
    })
  );

  return {
    skinJugal,
    skinAvni,
    skinAvniHand,
    skinFamily,
    sherwaniIvory,
    burgundyVelvet,
    lehengaRose,
    dupattaSheerRose,
    antiqueGold,
    diamondStone,
    hairDark,
    hairSilver,
    eyeSclera,
    eyeIris,
    lipWarm,
    shoeLeather,
    familyIvory,
    familySaffron,
    familySage,
    courtyardFloor,
    sandstone,
    marbleIvory,
    lanternGlow,
    petalRose,
    petalBlush,
    envMap,
    dispose: () => {
      for (const item of disposables) {
        item.dispose();
      }
    },
  };
}
