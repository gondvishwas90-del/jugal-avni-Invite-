"use client";

import { useEffect, useRef } from "react";
import { WatercolorRoseCorner } from "@/components/ornaments/WatercolorRoseCorner";

interface PaletteEntry {
  stem: string;
}

const GARDEN_PALETTES: readonly PaletteEntry[] = [
  { stem: "#2e6b57" },
  { stem: "#245746" },
  { stem: "#377861" },
] as const;

interface LeafSpec {
  t: number;
  side: 1 | -1;
  length: number;
  width: number;
  angleOffset: number;
}

interface LotusPlant {
  baseXRatio: number;
  baseYRatio: number;
  tipXOffset: number;
  tipYRatio: number;
  ctrlXOffset: number;
  bornOffsetMs: number;
  swayPhase: number;
  swayAmp: number;
  palette: PaletteEntry;
  leaves: LeafSpec[];
  bloomWidth: number;
  tiltBias: number;
}

function seededRandom(seed: number): () => number {
  let s = (seed + 1) * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function createGardenPlants(): LotusPlant[] {
  // Exact same organic arrangement framing behind & around the Footer monograph card edges
  const anchors: Array<{ bx: number; by: number; ty: number; scale: number }> = [
    // Left flank rising stems
    { bx: 0.04, by: 0.96, ty: 0.24, scale: 1.05 },
    { bx: 0.07, by: 0.97, ty: 0.44, scale: 0.92 },
    { bx: 0.10, by: 0.95, ty: 0.68, scale: 0.85 },
    { bx: 0.03, by: 0.92, ty: 0.55, scale: 0.8 },
    { bx: 0.13, by: 0.98, ty: 0.18, scale: 0.96 },
    // Lower left cluster (framed clearly to outer edge)
    { bx: 0.14, by: 0.98, ty: 0.80, scale: 0.82 },
    { bx: 0.19, by: 0.99, ty: 0.88, scale: 0.72 },
    // Upper crest subtle peeking stems
    { bx: 0.22, by: 0.96, ty: 0.10, scale: 0.76 },
    { bx: 0.36, by: 0.98, ty: 0.08, scale: 0.72 },
    { bx: 0.64, by: 0.98, ty: 0.08, scale: 0.72 },
    { bx: 0.78, by: 0.96, ty: 0.10, scale: 0.76 },
    // Lower right cluster (framed clearly to outer edge)
    { bx: 0.81, by: 0.99, ty: 0.88, scale: 0.72 },
    { bx: 0.86, by: 0.98, ty: 0.80, scale: 0.82 },
    // Right flank rising stems
    { bx: 0.87, by: 0.98, ty: 0.18, scale: 0.96 },
    { bx: 0.90, by: 0.95, ty: 0.68, scale: 0.85 },
    { bx: 0.93, by: 0.97, ty: 0.44, scale: 0.92 },
    { bx: 0.96, by: 0.96, ty: 0.24, scale: 1.05 },
    { bx: 0.97, by: 0.92, ty: 0.55, scale: 0.8 },
  ];

  return anchors.map((anchor, idx) => {
    const rand = seededRandom(idx * 37 + 11);
    const palette = GARDEN_PALETTES[idx % GARDEN_PALETTES.length];
    const bloomWidth = (56 + rand() * 24) * anchor.scale;

    const leafCount = 3 + Math.floor(rand() * 2);
    const leaves: LeafSpec[] = Array.from({ length: leafCount }, (_, li) => ({
      t: 0.24 + (li / leafCount) * 0.56 + (rand() - 0.5) * 0.06,
      side: li % 2 === 0 ? 1 : -1,
      length: (16 + rand() * 12) * anchor.scale,
      width: (7 + rand() * 4) * anchor.scale,
      angleOffset: 0.45 + rand() * 0.35,
    }));

    return {
      baseXRatio: anchor.bx,
      baseYRatio: anchor.by,
      tipXOffset: (rand() - 0.5) * 44,
      tipYRatio: anchor.ty,
      ctrlXOffset: (rand() - 0.5) * 65,
      bornOffsetMs: idx * 95,
      swayPhase: rand() * Math.PI * 2,
      swayAmp: 3.5 + rand() * 4.5,
      palette,
      leaves,
      bloomWidth,
      tiltBias: (rand() - 0.5) * 0.14,
    };
  });
}

function drawTeardropLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  length: number,
  width: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.48, -width, length, 0);
  ctx.quadraticCurveTo(length * 0.48, width, 0, 0);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  // Delicate center vein
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(length * 0.78, 0);
  ctx.strokeStyle = "rgba(255, 248, 232, 0.28)";
  ctx.lineWidth = 0.7;
  ctx.stroke();
  ctx.restore();
}

/**
 * Botanical garden backdrop placed behind the Footer monograph card:
 * quadratic tapering stems, alternating teardrop leaves, uploaded lotus flower
 * cutout blooms with easeOutBack growth & breeze sway, and a visiting butterfly.
 */
export function TypeGardenBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const plants = createGardenPlants();

    const lotusImg = new window.Image();
    let imgReady = false;
    lotusImg.src = "/images/footer/lotus-head-cutout.png";

    let width = canvas.clientWidth || 1000;
    let height = canvas.clientHeight || 540;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.clientWidth || 1000;
      height = canvas.clientHeight || 540;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let startMs: number | null = null;
    let rafId = 0;
    let isVisible = false;

    const drawGardenFrame = (nowMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = startMs === null ? 0 : nowMs - startMs;
      const swaySec = nowMs * 0.001;

      for (let p = 0; p < plants.length; p++) {
        const plant = plants[p];
        const rawProgress = prefersReducedMotion
          ? 1
          : clamp((elapsed - plant.bornOffsetMs) / 900, 0, 1);

        if (rawProgress <= 0.005) continue;

        const stemProgress = clamp(rawProgress / 0.78, 0, 1);
        const bloomRaw = clamp((rawProgress - 0.35) / 0.65, 0, 1);
        const bloomScale = prefersReducedMotion
          ? 1
          : Math.max(0, easeOutBack(bloomRaw));

        const bx = plant.baseXRatio * width;
        const by = plant.baseYRatio * height;
        const swayX = prefersReducedMotion
          ? 0
          : Math.sin((swaySec * Math.PI * 2) / 3 + plant.swayPhase) *
            plant.swayAmp;
        const tx = bx + plant.tipXOffset + swayX;
        const ty = plant.tipYRatio * height;
        const cx = bx + plant.ctrlXOffset + swayX * 0.45;
        const cy = (by + ty) * 0.5;

        // 1. Quadratic tapering stem
        const segments = 12;
        const maxSeg = Math.max(1, Math.floor(segments * stemProgress));
        ctx.save();
        ctx.globalAlpha = 0.74;
        ctx.lineCap = "round";
        ctx.strokeStyle = plant.palette.stem;

        for (let s = 0; s < maxSeg; s++) {
          const t0 = s / segments;
          const t1 = Math.min(stemProgress, (s + 1) / segments);
          if (t1 <= t0) break;

          const x0 =
            (1 - t0) * (1 - t0) * bx +
            2 * (1 - t0) * t0 * cx +
            t0 * t0 * tx;
          const y0 =
            (1 - t0) * (1 - t0) * by +
            2 * (1 - t0) * t0 * cy +
            t0 * t0 * ty;
          const x1 =
            (1 - t1) * (1 - t1) * bx +
            2 * (1 - t1) * t1 * cx +
            t1 * t1 * tx;
          const y1 =
            (1 - t1) * (1 - t1) * by +
            2 * (1 - t1) * t1 * cy +
            t1 * t1 * ty;

          ctx.lineWidth = Math.max(1.1, 3.4 * (1 - t0 * 0.72));
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        }

        // 2. Alternating teardrop leaves along the stem
        for (let l = 0; l < plant.leaves.length; l++) {
          const leaf = plant.leaves[l];
          if (stemProgress < leaf.t) continue;
          const leafGrowth = clamp((stemProgress - leaf.t) / 0.24, 0, 1);
          const lt = leaf.t;
          const lx =
            (1 - lt) * (1 - lt) * bx +
            2 * (1 - lt) * lt * cx +
            lt * lt * tx;
          const ly =
            (1 - lt) * (1 - lt) * by +
            2 * (1 - lt) * lt * cy +
            lt * lt * ty;
          const dx = 2 * (1 - lt) * (cx - bx) + 2 * lt * (tx - cx);
          const dy = 2 * (1 - lt) * (cy - by) + 2 * lt * (ty - cy);
          const tangent = Math.atan2(dy, dx);
          const leafAngle = tangent + leaf.side * leaf.angleOffset;

          drawTeardropLeaf(
            ctx,
            lx,
            ly,
            leafAngle,
            leaf.length * leafGrowth,
            leaf.width * leafGrowth,
            plant.palette.stem
          );
        }

        // 3. Uploaded lotus flower cutout bloom at stem tip
        if (bloomScale > 0.02 && imgReady) {
          const tipX =
            (1 - stemProgress) * (1 - stemProgress) * bx +
            2 * (1 - stemProgress) * stemProgress * cx +
            stemProgress * stemProgress * tx;
          const tipY =
            (1 - stemProgress) * (1 - stemProgress) * by +
            2 * (1 - stemProgress) * stemProgress * cy +
            stemProgress * stemProgress * ty;

          const tdx =
            2 * (1 - stemProgress) * (cx - bx) +
            2 * stemProgress * (tx - cx);
          const tdy =
            2 * (1 - stemProgress) * (cy - by) +
            2 * stemProgress * (ty - cy);
          const stemTilt = clamp(
            Math.atan2(tdy, tdx) + Math.PI * 0.5 + plant.tiltBias,
            -0.38,
            0.38
          );

          const aspect = lotusImg.naturalHeight / lotusImg.naturalWidth;
          const drawW = plant.bloomWidth * bloomScale;
          const drawH = drawW * aspect;

          ctx.save();
          ctx.translate(tipX, tipY);
          ctx.rotate(stemTilt);

          // Soft warm pearl-petal aura behind each bloom
          const glow = ctx.createRadialGradient(0, -drawH * 0.42, 2, 0, -drawH * 0.42, drawW * 0.65);
          glow.addColorStop(0, "rgba(255, 232, 214, 0.24)");
          glow.addColorStop(1, "rgba(255, 232, 214, 0)");
          ctx.globalAlpha = 0.9 * clamp(bloomScale, 0, 1);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, -drawH * 0.42, drawW * 0.65, 0, Math.PI * 2);
          ctx.fill();

          // Anchor the calyx base (84% down the cutout) directly onto the stem tip
          ctx.globalAlpha = 0.94 * clamp(bloomScale, 0, 1);
          ctx.drawImage(lotusImg, -drawW * 0.5, -drawH * 0.84, drawW, drawH);
          ctx.restore();
        }

        ctx.restore();
      }

      // Delicate Visitor butterfly drifting smoothly over the blooming garden
      if (!prefersReducedMotion && elapsed > 1100) {
        const cycle = ((elapsed - 1100) % 7000) / 7000;
        const bx = width * (0.04 + cycle * 0.92);
        const by =
          height * 0.24 +
          Math.sin(cycle * Math.PI * 3.5) * 32 +
          Math.cos(cycle * Math.PI * 2) * 14;
        const wingFlap = 0.45 + 0.55 * Math.abs(Math.sin(elapsed * 0.014));
        const fade =
          cycle < 0.1
            ? cycle / 0.1
            : cycle > 0.88
              ? (1 - cycle) / 0.12
              : 1;

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(Math.cos(cycle * Math.PI * 3.5) * 0.18);
        ctx.globalAlpha = 0.72 * fade;

        // Upper & lower wings
        ctx.fillStyle = "#FFE7A3";
        ctx.beginPath();
        ctx.ellipse(-4, -3, 6.5 * wingFlap, 4.5, -0.4, 0, Math.PI * 2);
        ctx.ellipse(4, -3, 6.5 * wingFlap, 4.5, 0.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#F06292";
        ctx.beginPath();
        ctx.ellipse(-3, 3, 4.5 * wingFlap, 3.2, 0.3, 0, Math.PI * 2);
        ctx.ellipse(3, 3, 4.5 * wingFlap, 3.2, -0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#FDF9F3";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(0, 5);
        ctx.stroke();
        ctx.restore();
      }
    };

    lotusImg.onload = () => {
      imgReady = lotusImg.naturalWidth > 0;
      if (prefersReducedMotion && isVisible) {
        drawGardenFrame(performance.now());
      }
    };
    if (lotusImg.complete && lotusImg.naturalWidth > 0) {
      imgReady = true;
    }

    const tick = (nowMs: number) => {
      if (!isVisible || document.hidden) return;
      if (startMs === null) startMs = nowMs;
      drawGardenFrame(nowMs);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else if (isVisible && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const nowVisible = Boolean(entries[0]?.isIntersecting);
        if (nowVisible && !isVisible) {
          isVisible = true;
          if (prefersReducedMotion) {
            drawGardenFrame(performance.now());
          } else if (!document.hidden) {
            rafId = window.requestAnimationFrame(tick);
          }
        } else if (!nowVisible && isVisible) {
          isVisible = false;
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(canvas);

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] [mask-image:radial-gradient(ellipse_96%_92%_at_50%_50%,black_62%,transparent_100%)] sm:-inset-x-14 sm:-inset-y-8 sm:h-[calc(100%+4rem)] sm:w-[calc(100%+7rem)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-8 z-20 overflow-visible sm:-inset-x-16 sm:-inset-y-10 lg:-inset-x-28 lg:-inset-y-12"
      >
        <WatercolorRoseCorner
          corner="top-left"
          className="absolute top-0 left-0 h-32 w-32 opacity-95 sm:h-52 sm:w-52 lg:h-60 lg:w-60"
        />
        <WatercolorRoseCorner
          corner="top-right"
          className="absolute top-0 right-0 h-32 w-32 opacity-95 sm:h-52 sm:w-52 lg:h-60 lg:w-60"
        />
        <WatercolorRoseCorner
          corner="bottom-left"
          className="absolute bottom-0 left-0 h-28 w-28 opacity-95 sm:h-44 sm:w-44 lg:h-52 lg:w-52"
        />
        <WatercolorRoseCorner
          corner="bottom-right"
          className="absolute right-0 bottom-0 h-28 w-28 opacity-95 sm:h-44 sm:w-44 lg:h-52 lg:w-52"
        />
      </div>
    </>
  );
}

