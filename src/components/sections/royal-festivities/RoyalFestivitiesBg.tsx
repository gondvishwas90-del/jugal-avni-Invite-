"use client";

import React, { useMemo } from "react";
import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";

interface RoyalFestivitiesBgProps {
  assetBase: string;
  pageProgress: MotionValue<number>;
}

const TWINKLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${((i * 19 + 7) % 92) + 4}%`,
  top: `${((i * 29 + 11) % 88) + 6}%`,
  size: i % 3 === 0 ? 4 : 3,
  delay: `${(i * 0.45) % 4}s`,
  duration: `${3 + (i % 4) * 0.7}s`,
  desktopOnly: i >= 8,
}));

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${((i * 17 + 5) % 94) + 3}%`,
  size: 20 + (i % 4) * 5,
  delay: `${-((i * 1.4) % 14)}s`,
  duration: `${11 + (i % 5) * 2.2}s`,
  spinTime: `${5 + (i % 4) * 1.3}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 14)}px`,
  desktopOnly: i >= 8,
}));

export default function RoyalFestivitiesBg({
  assetBase,
  pageProgress,
}: RoyalFestivitiesBgProps) {
  const reduced = useReducedMotion();
  const topRightRotate = useTransform(pageProgress, [0, 1], [0, reduced ? 0 : 360]);
  const bottomLeftRotate = useTransform(pageProgress, [0, 1], [0, reduced ? 0 : -270]);
  const gradientPrefix = useMemo(() => "rf-petal-grad", []);

  return (
    <>
      {/* Pinned Background Canvas, Glows, Lattice & Corner Mandalas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-x-clip"
      >
        <div className="sticky top-12 h-[calc(100vh-3rem)] w-full overflow-hidden">
          {/* Warm Radial Cream-Peach Base */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 50% 45%, #fffaf2 0%, #fbeedd 45%, #f3d9c4 80%, #e9c3a6 100%)",
            }}
          />

          {/* Ambient Color Glow Pools */}
          <div
            className="absolute -left-[15vmax] -top-[15vmax] h-[60vmax] w-[60vmax] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(244, 190, 200, 0.55), transparent 65%)",
            }}
          />
          <div
            className="absolute -bottom-[15vmax] -right-[15vmax] h-[60vmax] w-[60vmax] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(240, 200, 130, 0.5), transparent 65%)",
            }}
          />

          {/* Lattice Tile Overlay */}
          <div className="rf-lattice-bg absolute inset-0 opacity-[0.18]" />

          {/* Top-Right Rotating Blue Mandala */}
          <motion.div
            style={{ rotate: topRightRotate }}
            className="absolute -right-[18vmin] -top-[18vmin] h-[58vmin] w-[58vmin] opacity-[0.35] md:-right-[11vmax] md:-top-[11vmax] md:h-[38vmax] md:w-[38vmax]"
          >
            <img
              src={`${assetBase}/blue-mandala.webp`}
              srcSet={`${assetBase}/blue-mandala-640.webp 640w, ${assetBase}/blue-mandala.webp 1100w`}
              sizes="(min-width: 768px) 38vmax, 58vmin"
              alt=""
              className="rf-spin h-full w-full object-contain"
              style={{ ["--rf-time" as string]: "90s" }}
            />
          </motion.div>

          {/* Bottom-Left Counter-Rotating Blue Mandala */}
          <motion.div
            style={{ rotate: bottomLeftRotate }}
            className="absolute -bottom-[18vmin] -left-[18vmin] h-[58vmin] w-[58vmin] opacity-[0.35] md:-bottom-[18vmax] md:-left-[18vmax] md:h-[58vmax] md:w-[58vmax]"
          >
            <img
              src={`${assetBase}/blue-mandala.webp`}
              srcSet={`${assetBase}/blue-mandala-640.webp 640w, ${assetBase}/blue-mandala.webp 1100w`}
              sizes="(min-width: 768px) 58vmax, 58vmin"
              alt=""
              className="rf-spin-back h-full w-full object-contain"
              style={{ ["--rf-time" as string]: "90s" }}
            />
          </motion.div>

          {/* Double Inner Hairline Borders + Corner Florals */}
          <div className="absolute inset-2 border border-[#c9973a]/60 md:inset-4" />
          <div className="absolute inset-[13px] border border-dashed border-[#c9973a]/40 md:inset-[25px]" />
          <span className="absolute left-3.5 top-3.5 text-xs text-[#b8862b] md:left-6 md:top-6">❖</span>
          <span className="absolute right-3.5 top-3.5 text-xs text-[#b8862b] md:right-6 md:top-6">❖</span>
          <span className="absolute bottom-3.5 left-3.5 text-xs text-[#b8862b] md:bottom-6 md:left-6">❖</span>
          <span className="absolute bottom-3.5 right-3.5 text-xs text-[#b8862b] md:bottom-6 md:right-6">❖</span>

          {/* Twinkling Gold Dust Dots */}
          {TWINKLES.map((t) => (
            <span
              key={t.id}
              className={`rf-twinkle absolute rounded-full bg-[#dea645] ${
                t.desktopOnly ? "hidden md:block" : "block"
              }`}
              style={{
                left: t.left,
                top: t.top,
                width: `${t.size}px`,
                height: `${t.size}px`,
                ["--rf-delay" as string]: t.delay,
                ["--rf-time" as string]: t.duration,
              }}
            />
          ))}
        </div>
      </div>

      {/* Floating Rose Petals Foreground Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-x-clip"
      >
        <div className="sticky top-12 h-[calc(100vh-3rem)] w-full overflow-hidden opacity-60">
          {PETALS.map((p) => (
            <span
              key={p.id}
              className={`rf-petal absolute top-0 ${p.desktopOnly ? "hidden md:block" : "block"}`}
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                ["--rf-delay" as string]: p.delay,
                ["--rf-time" as string]: p.duration,
                ["--rf-drift" as string]: p.drift,
              }}
            >
              <span
                className="rf-tumble h-full w-full"
                style={{ ["--rf-spin-time" as string]: p.spinTime }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-full w-full drop-shadow-[0_2px_3px_rgba(120,10,30,0.22)]"
                >
                  <defs>
                    <radialGradient id={`${gradientPrefix}-${p.id}`} cx="40%" cy="35%" r="70%">
                      <stop offset="0%" stopColor="#ff7f98" />
                      <stop offset="55%" stopColor="#e0244f" />
                      <stop offset="100%" stopColor="#8e0d2c" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M12 2 C 19 5 22 12 18 18 C 15 22 9 22 6 18 C 2 12 5 5 12 2 Z"
                    fill={`url(#${gradientPrefix}-${p.id})`}
                  />
                  <path
                    d="M12 4 C 10 9 10 14 12 20"
                    stroke="#ffd0da"
                    strokeWidth="0.8"
                    fill="none"
                    opacity="0.5"
                  />
                </svg>
              </span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
