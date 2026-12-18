"use client";

import React, { useCallback, useEffect, useRef } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import "./dress-curtain.css";

interface DressCodeCurtainStageProps {
  children: React.ReactNode;
}

// Exact opaque right-edge profile of flush-cropped side-curtain.webp (303x1045) across 33 vertical stops
const TIE_PROFILE = [
  0.985, 0.993, 0.98, 0.964, 0.947, 0.924, 0.901, 0.878, 0.848, 0.822, 0.789,
  0.759, 0.726, 0.686, 0.644, 0.591, 0.531, 0.455, 0.36, 0.195, 0.224, 0.248,
  0.264, 0.281, 0.294, 0.307, 0.32, 0.333, 0.347, 0.36, 0.373, 0.32, 0.089,
] as const;

function sampleTieProfile(yn: number): number {
  const clamped = yn < 0 ? 0 : yn > 1 ? 1 : yn;
  const scaled = clamped * (TIE_PROFILE.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const a = TIE_PROFILE[idx];
  const b = TIE_PROFILE[idx + 1 < TIE_PROFILE.length ? idx + 1 : idx];
  return a + (b - a) * frac;
}

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function DressCodeCurtainStage({ children }: DressCodeCurtainStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const untiedImgRef = useRef<HTMLImageElement | null>(null);
  const cordlessImgRef = useRef<HTMLImageElement | null>(null);
  const tiedImgRef = useRef<HTMLImageElement | null>(null);
  const wingCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef<number>(0);

  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 94%", "start 12%"],
  });

  // Plush slow-release silk spring for fluid scroll opening and closing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 42,
    damping: 20,
    mass: 1.05,
    restDelta: 0.0005,
  });

  const renderCanvas = useCallback(
    (rawP: number) => {
      const canvas = canvasRef.current;
      const untiedImg = untiedImgRef.current;
      const cordlessImg = cordlessImgRef.current;
      const tiedImg = tiedImgRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const cssW = canvas.clientWidth;
      const cssH = canvas.clientHeight;
      if (cssW <= 0 || cssH <= 0) return;

      // Cap internal render height <= 640px for sub-millisecond compositor updates
      const scale = Math.min(1, 640 / cssH);
      const w = Math.max(1, Math.round(cssW * scale));
      const h = Math.max(1, Math.round(cssH * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.clearRect(0, 0, w, h);

      // Gentle cubic S-curve cushions both departure and arrival
      const linearP = reduced ? 1 : clamp(rawP, 0, 1);
      const p = linearP * linearP * (3 - 2 * linearP);

      const finalMaxW =
        cssW < 768
          ? 0
          : cssW < 1280
            ? w * 0.12
            : Math.min(300 * scale, w * 0.175);

      // Fast 2-call final render when fully open
      if (linearP >= 0.995) {
        if (finalMaxW > 1 && tiedImg?.complete) {
          ctx.drawImage(tiedImg, 0, 0, finalMaxW, h);
          ctx.save();
          ctx.translate(w, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(tiedImg, 0, 0, finalMaxW, h);
          ctx.restore();
        }
        return;
      }

      const closedHalfW = Math.ceil(w * 0.505);
      const STEP = 10;

      // Render one wing into reusable offscreen buffer, then blit + mirror in 2 fast draws
      let wingCanvas = wingCanvasRef.current;
      if (!wingCanvas) {
        wingCanvas = document.createElement("canvas");
        wingCanvasRef.current = wingCanvas;
      }
      if (wingCanvas.width !== closedHalfW || wingCanvas.height !== h) {
        wingCanvas.width = closedHalfW;
        wingCanvas.height = h;
      }
      const wctx = wingCanvas.getContext("2d");
      if (!wctx) return;
      wctx.clearRect(0, 0, closedHalfW, h);

      if (
        !untiedImg?.complete ||
        !cordlessImg?.complete ||
        !tiedImg?.complete
      ) {
        wctx.fillStyle = `rgba(116, 12, 28, ${1 - p})`;
        wctx.fillRect(0, 0, closedHalfW * (1 - p), h);
      } else {
        // Base fabric NEVER drops below alpha=1.0
        const untiedAlpha = 1 - smoothstep(0.08, 0.38, p);
        const cordlessAlpha = untiedAlpha >= 0.99 ? 0 : 1;
        const tiedAlpha = smoothstep(0.7, 0.96, p);

        const uh = untiedImg.naturalHeight;
        const uw = untiedImg.naturalWidth;
        const ch = cordlessImg.naturalHeight;
        const cw = cordlessImg.naturalWidth;
        const th = tiedImg.naturalHeight;
        const tw = tiedImg.naturalWidth;

        const drawStrips = (
          img: HTMLImageElement,
          imgW: number,
          imgH: number,
          alpha: number,
          clipToProfile: boolean
        ) => {
          if (alpha <= 0.01) return;
          wctx.globalAlpha = alpha;
          for (let y = 0; y < h; y += STEP) {
            const sliceH = Math.min(STEP, h - y);
            const yn = (y + sliceH * 0.5) / h;
            const profileFrac = sampleTieProfile(yn);
            const waistFocus = Math.exp(-Math.pow((yn - 0.59) / 0.27, 2));
            const pRow = Math.pow(p, 1.0 - 0.24 * waistFocus);
            const curW = closedHalfW + (finalMaxW * profileFrac - closedHalfW) * pRow;
            if (curW <= 0.5) continue;

            const sy = clamp(Math.floor(yn * (imgH - 2)), 0, imgH - 2);
            const sh = Math.max(1, Math.ceil((sliceH / h) * imgH));
            const sxW = clipToProfile
              ? Math.max(2, Math.floor(imgW * profileFrac))
              : imgW;
            wctx.drawImage(
              img,
              0,
              sy,
              sxW,
              Math.min(sh, imgH - sy),
              0,
              y,
              curW,
              sliceH
            );
          }
        };

        drawStrips(cordlessImg, cw, ch, cordlessAlpha, true);
        drawStrips(untiedImg, uw, uh, untiedAlpha, false);
        drawStrips(tiedImg, tw, th, tiedAlpha, true);
        wctx.globalAlpha = 1;
      }

      // Blit Left Wing and Mirrored Right Wing
      ctx.drawImage(wingCanvas, 0, 0);
      ctx.save();
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(wingCanvas, 0, 0);
      ctx.restore();
    },
    [reduced]
  );

  useEffect(() => {
    const untied = new window.Image();
    const cordless = new window.Image();
    const tied = new window.Image();
    untiedImgRef.current = untied;
    cordlessImgRef.current = cordless;
    tiedImgRef.current = tied;

    const handleLoad = () => {
      renderCanvas(progressRef.current);
    };

    untied.onload = handleLoad;
    cordless.onload = handleLoad;
    tied.onload = handleLoad;
    untied.src = "/images/dress-code/curtain-untied.webp";
    cordless.src = "/images/dress-code/side-curtain-cordless.webp";
    tied.src = "/images/dress-code/side-curtain.webp";

    const stageEl = stageRef.current;
    if (!stageEl) return;

    const ro = new ResizeObserver(() => {
      renderCanvas(progressRef.current);
    });
    ro.observe(stageEl);

    return () => {
      ro.disconnect();
    };
  }, [renderCanvas]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const p = reduced ? 1 : clamp(latest, 0, 1);
    progressRef.current = p;
    renderCanvas(p);
  });

  useEffect(() => {
    progressRef.current = reduced ? 1 : smoothProgress.get();
    renderCanvas(progressRef.current);
  }, [reduced, smoothProgress, renderCanvas]);

  return (
    <div ref={stageRef} className="relative w-full overflow-hidden">
      {/* Center Heading & 4 Video Cards (Covered While Closed, Unobstructed Once Opened) */}
      <div className="relative z-10">{children}</div>

      {/* Unified Zero-Shadow-Blur Single-Curtain Scroll Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />
    </div>
  );
}
