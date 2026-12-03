"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
}

interface Ember {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface PointerSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface TwilightCelestialCanvasProps {
  /** Incremented each time the guest taps the Royal Blessing Seal */
  blessingPulse: number;
  /** Normalized horizontal pointer position (0..1) relative to footer */
  pointerRef: React.RefObject<{ x: number; y: number; active: boolean }>;
}

/**
 * Interactive HTML5 Canvas backdrop rendering twinkling Jaipur night stars,
 * rising golden diya embers, subtle pointer gold-dust, and expanding
 * concentric shockwaves whenever a wedding blessing is showered.
 */
export function TwilightCelestialCanvas({
  blessingPulse,
  pointerRef,
}: TwilightCelestialCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shockwavesRef = useRef<Shockwave[]>([]);
  const sparksRef = useRef<PointerSpark[]>([]);
  const lastPulseRef = useRef(0);

  // Spawn golden & rose concentric shockwaves on every blessing click
  useEffect(() => {
    if (blessingPulse <= lastPulseRef.current) return;
    lastPulseRef.current = blessingPulse;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth || 1200;
    const height = canvas.clientHeight || 520;
    const originX = width * 0.5;
    const originY = Math.min(height * 0.22, 160);

    shockwavesRef.current.push(
      {
        x: originX,
        y: originY,
        radius: 18,
        maxRadius: Math.max(width * 0.48, 380),
        alpha: 0.72,
        color: "250, 228, 166",
      },
      {
        x: originX,
        y: originY,
        radius: 6,
        maxRadius: Math.max(width * 0.34, 260),
        alpha: 0.55,
        color: "216, 30, 91",
      }
    );
  }, [blessingPulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = width < 640 ? 42 : 76;
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * (height * 0.68),
      r: 0.6 + Math.random() * 1.4,
      baseAlpha: 0.22 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.4,
    }));

    const emberCount = width < 640 ? 14 : 26;
    const createEmber = (randomY = false): Ember => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      vy: -(0.22 + Math.random() * 0.42),
      vx: (Math.random() - 0.5) * 0.25,
      size: 1 + Math.random() * 2,
      alpha: 0.25 + Math.random() * 0.55,
      life: 0,
      maxLife: 240 + Math.random() * 220,
    });
    const embers: Ember[] = Array.from({ length: emberCount }, () =>
      createEmber(true)
    );

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 226, 165, ${s.baseAlpha})`;
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStaticFrame();
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    let rafId = 0;
    let isVisible = true;
    let tick = 0;
    let prevPointerX = -1;
    let prevPointerY = -1;

    const render = () => {
      if (!isVisible) return;
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Subtle pointer parallax offset for stars
      const ptr = pointerRef.current;
      const offsetX = ptr && ptr.active ? (ptr.x - 0.5) * -14 : 0;
      const offsetY = ptr && ptr.active ? (ptr.y - 0.5) * -8 : 0;

      // 1. Twinkling constellations
      for (const s of stars) {
        const alpha =
          s.baseAlpha * (0.6 + 0.4 * Math.sin(tick * s.speed + s.phase));
        const sx = s.x + offsetX * (s.r * 0.6);
        const sy = s.y + offsetY * (s.r * 0.6);
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 228, 166, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Rising diya golden embers
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx + Math.sin(tick * 1.4 + i) * 0.14;
        e.y += e.vy;
        e.life += 1;
        const fade =
          Math.sin((e.life / e.maxLife) * Math.PI) * e.alpha;
        if (e.life >= e.maxLife || e.y < -12) {
          embers[i] = createEmber(false);
          continue;
        }
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.size * 3.2);
        grad.addColorStop(0, `rgba(255, 236, 180, ${Math.max(0, fade)})`);
        grad.addColorStop(1, "rgba(232, 203, 131, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Pointer gold dust trail
      if (ptr && ptr.active) {
        const px = ptr.x * width;
        const py = ptr.y * height;
        const moved = Math.hypot(px - prevPointerX, py - prevPointerY);
        if (moved > 8 && sparksRef.current.length < 28) {
          sparksRef.current.push({
            x: px,
            y: py,
            vx: (Math.random() - 0.5) * 0.6,
            vy: -0.25 - Math.random() * 0.5,
            size: 1 + Math.random() * 1.6,
            alpha: 0.75,
          });
          prevPointerX = px;
          prevPointerY = py;
        }
      }

      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const sp = sparksRef.current[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= 0.02;
        if (sp.alpha <= 0) {
          sparksRef.current.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 232, 163, ${sp.alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 4. Expanding golden/crimson shockwaves from Royal Blessing Seal
      for (let i = shockwavesRef.current.length - 1; i >= 0; i--) {
        const w = shockwavesRef.current[i];
        w.radius += (w.maxRadius - w.radius) * 0.045 + 1.8;
        w.alpha *= 0.968;
        if (w.alpha < 0.015 || w.radius >= w.maxRadius) {
          shockwavesRef.current.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${w.color}, ${w.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible) {
          isVisible = true;
          rafId = requestAnimationFrame(render);
        } else if (!nowVisible) {
          isVisible = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    rafId = requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
