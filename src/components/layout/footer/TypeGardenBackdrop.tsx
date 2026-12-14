"use client";

import { useEffect, useRef } from "react";

interface PaletteEntry {
  petals: readonly [string, string, string];
  stem: string;
  line: string;
}

const GARDEN_PALETTES: readonly PaletteEntry[] = [
  // Dusk (rose / crimson on emerald)
  {
    petals: ["#FFB3C7", "#F06292", "#B0174F"],
    stem: "#3E8C72",
    line: "#FFE3EC",
  },
  // Peony (blush / deep rose)
  {
    petals: ["#F8BBD0", "#EC407A", "#9C0F4E"],
    stem: "#2F7D5B",
    line: "#FFF0F5",
  },
  // Saffron (warm gold / amber)
  {
    petals: ["#FFE7A3", "#FFC233", "#D97B00"],
    stem: "#46896B",
    line: "#FFF4E0",
  },
] as const;

interface WobblePoint {
  cos: number;
  sin: number;
  rScale: number;
}

interface LeafSpec {
  t: number;
  side: 1 | -1;
  length: number;
  width: number;
  angleOffset: number;
}

interface RosePlant {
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
  outerScale: number;
  midScale: number;
  heartScale: number;
  outerRing: WobblePoint[];
  midRing: WobblePoint[];
  heartRing: WobblePoint[];
  spiralTurns: number;
  spiralDir: 1 | -1;
}

function seededRandom(seed: number): () => number {
  let s = (seed + 1) * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function buildWobbleRing(
  rand: () => number,
  segments: number,
  jitter: number
): WobblePoint[] {
  const pts: WobblePoint[] = [];
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2 + (rand() - 0.5) * 0.14;
    pts.push({
      cos: Math.cos(angle),
      sin: Math.sin(angle),
      rScale: 1 + (rand() - 0.5) * jitter,
    });
  }
  return pts;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function createGardenPlants(): RosePlant[] {
  // Arranged in organic clumps framing behind & around the card edges without cluttering center text
  const anchors: Array<{ bx: number; by: number; ty: number; scale: number }> = [
    // Left flank rising stems
    { bx: 0.04, by: 0.96, ty: 0.24, scale: 1.05 },
    { bx: 0.07, by: 0.97, ty: 0.44, scale: 0.92 },
    { bx: 0.10, by: 0.95, ty: 0.68, scale: 0.85 },
    { bx: 0.03, by: 0.92, ty: 0.55, scale: 0.8 },
    { bx: 0.13, by: 0.98, ty: 0.18, scale: 0.96 },
    // Lower left cluster
    { bx: 0.19, by: 0.98, ty: 0.80, scale: 0.84 },
    { bx: 0.25, by: 0.99, ty: 0.86, scale: 0.72 },
    // Upper crest subtle peeking stems
    { bx: 0.22, by: 0.96, ty: 0.10, scale: 0.76 },
    { bx: 0.36, by: 0.98, ty: 0.08, scale: 0.72 },
    { bx: 0.64, by: 0.98, ty: 0.08, scale: 0.72 },
    { bx: 0.78, by: 0.96, ty: 0.10, scale: 0.76 },
    // Lower right cluster
    { bx: 0.75, by: 0.99, ty: 0.86, scale: 0.72 },
    { bx: 0.81, by: 0.98, ty: 0.80, scale: 0.84 },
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
    const baseRadius = (20 + rand() * 12) * anchor.scale;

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
      outerScale: baseRadius,
      midScale: baseRadius * (0.64 + rand() * 0.08),
      heartScale: baseRadius * (0.36 + rand() * 0.06),
      outerRing: buildWobbleRing(rand, 14, 0.34),
      midRing: buildWobbleRing(rand, 12, 0.32),
      heartRing: buildWobbleRing(rand, 10, 0.28),
      spiralTurns: 1.8 + rand() * 0.7,
      spiralDir: rand() > 0.5 ? 1 : -1,
    };
  });
}

function drawWobbledBand(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  ring: WobblePoint[],
  fillColor: string,
  strokeColor: string,
  strokeAlpha: number
) {
  const len = ring.length;
  if (len < 3 || radius <= 0.4) return;

  ctx.beginPath();
  for (let i = 0; i <= len; i++) {
    const curr = ring[i % len];
    const next = ring[(i + 1) % len];
    const x0 = cx + curr.cos * radius * curr.rScale;
    const y0 = cy + curr.sin * radius * curr.rScale * 0.86;
    const x1 = cx + next.cos * radius * next.rScale;
    const y1 = cy + next.sin * radius * next.rScale * 0.86;
    const mx = (x0 + x1) * 0.5;
    const my = (y0 + y1) * 0.5;
    if (i === 0) {
      ctx.moveTo(mx, my);
    } else {
      ctx.quadraticCurveTo(x0, y0, mx, my);
    }
  }
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();

  ctx.strokeStyle = strokeColor;
  ctx.globalAlpha *= strokeAlpha;
  ctx.lineWidth = 0.85;
  ctx.stroke();
  ctx.globalAlpha /= strokeAlpha;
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
 * TYPE GARDEN generative botanical canvas placed behind the Footer monograph card:
 * quadratic tapering stems, alternating teardrop leaves, three-band wobbled roses
 * with spiral heart lines, gentle Breathe sway, and a visiting butterfly — with zero text.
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
        ctx.globalAlpha = 0.68;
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

          ctx.lineWidth = Math.max(0.9, 3.2 * (1 - t0 * 0.72));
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

        // 3. Three-band wobbled rose & spiral heart at stem tip
        if (bloomScale > 0.02) {
          const tipX =
            (1 - stemProgress) * (1 - stemProgress) * bx +
            2 * (1 - stemProgress) * stemProgress * cx +
            stemProgress * stemProgress * tx;
          const tipY =
            (1 - stemProgress) * (1 - stemProgress) * by +
            2 * (1 - stemProgress) * stemProgress * cy +
            stemProgress * stemProgress * ty;

          ctx.globalAlpha = 0.82 * clamp(bloomScale, 0, 1);
          drawWobbledBand(
            ctx,
            tipX,
            tipY,
            plant.outerScale * bloomScale,
            plant.outerRing,
            plant.palette.petals[0],
            plant.palette.line,
            0.35
          );
          drawWobbledBand(
            ctx,
            tipX,
            tipY,
            plant.midScale * bloomScale,
            plant.midRing,
            plant.palette.petals[1],
            plant.palette.line,
            0.4
          );
          drawWobbledBand(
            ctx,
            tipX,
            tipY,
            plant.heartScale * bloomScale,
            plant.heartRing,
            plant.palette.petals[2],
            plant.palette.line,
            0.45
          );

          // Single spiral line over the heart
          const maxSpiralR = plant.heartScale * 0.72 * bloomScale;
          if (maxSpiralR > 2) {
            ctx.beginPath();
            const steps = 18;
            for (let si = 0; si <= steps; si++) {
              const frac = si / steps;
              const theta = frac * Math.PI * 2 * plant.spiralTurns * plant.spiralDir;
              const sr = frac * maxSpiralR;
              const sx = tipX + Math.cos(theta) * sr;
              const sy = tipY + Math.sin(theta) * sr * 0.86;
              if (si === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            }
            ctx.strokeStyle = plant.palette.line;
            ctx.globalAlpha = 0.72;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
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
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-6 -inset-y-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] [mask-image:radial-gradient(ellipse_96%_92%_at_50%_50%,black_62%,transparent_100%)] sm:-inset-x-14 sm:-inset-y-8 sm:h-[calc(100%+4rem)] sm:w-[calc(100%+7rem)]"
    />
  );
}
