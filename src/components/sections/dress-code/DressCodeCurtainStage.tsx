"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import "./dress-curtain.css";

interface DressCodeCurtainStageProps {
  children: React.ReactNode;
}

const FAIRY_SPARKS = Array.from({ length: 22 }, (_, i) => ({
  left: `${((i * 19 + 7) % 88) + 6}%`,
  top: `${((i * 29 + 11) % 82) + 9}%`,
  size: i % 3 === 0 ? 7 : i % 2 === 0 ? 5 : 3.5,
  time: `${(2.6 + (i % 5) * 0.55).toFixed(2)}s`,
  delay: `${((i * 0.37) % 2.5).toFixed(2)}s`,
}));

const BURST_MOTES = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2;
  const radius = 110 + (i % 3) * 70;
  return {
    dx: Math.round(Math.cos(angle) * radius),
    dy: Math.round(Math.sin(angle) * radius * 0.75),
    size: i % 2 === 0 ? 7 : 5,
  };
});

export function DressCodeCurtainStage({ children }: DressCodeCurtainStageProps) {
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
  };

  const handleReset = () => {
    setOpened(false);
  };

  const openTransition = reduced
    ? { duration: 0.35 }
    : { duration: 1.75, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="relative w-full">
      {/* Main Dress Code Content (Centered z-10, Completely Unobstructed Once Opened) */}
      <div className="relative z-10">{children}</div>

      {/* Subtle Replay Pill Below Grid Once Curtains Are Arranged in Corners */}
      <AnimatePresence>
        {opened && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="relative z-20 mt-8 flex justify-center"
          >
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c6963a]/50 bg-[#fffaf0]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#7f1030] uppercase shadow-sm transition-colors hover:border-[#8c1238] hover:bg-[#f6eadb]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#c6963a]" />
              <span>Close Royal Curtains</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Scalloped Royal Pelmet / Valance (Framing Top Corner Curtains) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-25 overflow-hidden"
      >
        <div className="dc-valance-scallop h-4 w-full border-b-2 border-[#e8cb83]/80 sm:h-5" />
      </div>

      {/* Left Fairy Curtain Panel (Sweeps Smoothly & Arranges in Left Corner) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          opened
            ? {
                width: "12%",
                borderBottomRightRadius: "58% 44%",
                clipPath: "polygon(0 0, 100% 0, 62% 52%, 94% 100%, 0 100%)",
              }
            : {
                width: "50.6%",
                borderBottomRightRadius: "0% 0%",
                clipPath: "polygon(0 0, 100% 0, 100% 52%, 100% 100%, 0 100%)",
              }
        }
        transition={openTransition}
        className={`dc-velvet-left pointer-events-none absolute inset-y-0 left-0 origin-top-left overflow-hidden shadow-[14px_0_42px_rgba(24,3,10,0.45)] ${
          opened ? "z-[5] min-w-[44px] sm:min-w-[78px] xl:z-20 xl:min-w-[140px]" : "z-30"
        }`}
      >
        {/* Sheer Fairy Shimmer Overlay */}
        <div className="dc-sheer-overlay absolute inset-0" />

        {/* Inner Gold Zari Lace Edge */}
        <div className="dc-zari-edge absolute inset-y-0 right-0 w-[3px] sm:w-[4px]" />

        {/* Corner Golden Tieback Rope & Tassel (Visible Once Arranged in Corner) */}
        <motion.div
          initial={false}
          animate={{ opacity: opened ? 1 : 0, scale: opened ? 1 : 0.7 }}
          transition={{ duration: 0.7, delay: opened ? 0.55 : 0 }}
          className="absolute top-[50%] right-1 flex -translate-y-1/2 items-center gap-1 sm:right-2"
        >
          <span className="h-2.5 w-8 rounded-full border border-[#fae5aa] bg-gradient-to-r from-[#b68429] via-[#fae5aa] to-[#9e7121] shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:w-12" />
          <span className="h-4 w-4 rounded-full border border-[#fff3cf] bg-[#e8cb83] shadow-[0_0_14px_rgba(250,229,170,0.85)]" />
        </motion.div>
      </motion.div>

      {/* Right Fairy Curtain Panel (Sweeps Smoothly & Arranges in Right Corner) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          opened
            ? {
                width: "12%",
                borderBottomLeftRadius: "58% 44%",
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 6% 100%, 38% 52%)",
              }
            : {
                width: "50.6%",
                borderBottomLeftRadius: "0% 0%",
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 52%)",
              }
        }
        transition={openTransition}
        className={`dc-velvet-right pointer-events-none absolute inset-y-0 right-0 origin-top-right overflow-hidden shadow-[-14px_0_42px_rgba(24,3,10,0.45)] ${
          opened ? "z-[5] min-w-[44px] sm:min-w-[78px] xl:z-20 xl:min-w-[140px]" : "z-30"
        }`}
      >
        {/* Sheer Fairy Shimmer Overlay */}
        <div className="dc-sheer-overlay absolute inset-0" />

        {/* Inner Gold Zari Lace Edge */}
        <div className="dc-zari-edge absolute inset-y-0 left-0 w-[3px] sm:w-[4px]" />

        {/* Corner Golden Tieback Rope & Tassel (Visible Once Arranged in Corner) */}
        <motion.div
          initial={false}
          animate={{ opacity: opened ? 1 : 0, scale: opened ? 1 : 0.7 }}
          transition={{ duration: 0.7, delay: opened ? 0.55 : 0 }}
          className="absolute top-[50%] left-1 flex -translate-y-1/2 items-center gap-1 sm:left-2"
        >
          <span className="h-4 w-4 rounded-full border border-[#fff3cf] bg-[#e8cb83] shadow-[0_0_14px_rgba(250,229,170,0.85)]" />
          <span className="h-2.5 w-8 rounded-full border border-[#fae5aa] bg-gradient-to-r from-[#9e7121] via-[#fae5aa] to-[#b68429] shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:w-12" />
        </motion.div>
      </motion.div>

      {/* Fairy Stardust Burst on Opening */}
      <AnimatePresence>
        {opened && !reduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
          >
            {BURST_MOTES.map((m, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0.95, scale: 1.1, x: 0, y: 0 }}
                animate={{ opacity: 0, scale: 0.15, x: m.dx, y: m.dy }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  width: m.size,
                  height: m.size,
                  background:
                    "radial-gradient(circle, #fffbe8 0%, #fae5aa 55%, #d4a64a 100%)",
                }}
                className="absolute rounded-full shadow-[0_0_14px_rgba(250,229,170,0.95)]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Fairy Curtain Click Layer & Center Emblem (Active Only While Closed) */}
      <AnimatePresence>
        {!opened && (
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label="Open royal curtains to reveal Wedding Dress Code"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="group absolute inset-0 z-40 flex w-full cursor-pointer flex-col items-center justify-center px-6 text-center focus:outline-none"
          >
            {/* Ambient Floating Fairy Sparkles Across Closed Curtains */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {FAIRY_SPARKS.map((sp, i) => (
                <span
                  key={i}
                  className="dc-fairy-spark absolute rounded-full bg-[#fae5aa] shadow-[0_0_10px_rgba(250,229,170,0.9)]"
                  style={
                    {
                      left: sp.left,
                      top: sp.top,
                      width: `${sp.size}px`,
                      height: `${sp.size}px`,
                      "--dc-time": sp.time,
                      "--dc-delay": sp.delay,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>

            {/* Center Royal Tieback Medallion */}
            <div className="dc-tieback-pulse relative flex flex-col items-center rounded-3xl border border-[#e8cb83]/65 bg-[#290410]/78 px-7 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.03] sm:px-10 sm:py-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#fae5aa]/80 bg-gradient-to-br from-[#e8cb83] via-[#fae5aa] to-[#b68429] text-[#360918] shadow-[0_0_24px_rgba(232,203,131,0.6)]">
                <Sparkles className="h-5 w-5" />
              </span>

              <p className="mt-4 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.34em] text-[#fae5aa] uppercase sm:text-xs">
                Royal Attire Showcase
              </p>

              <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#fdf9f3] sm:text-4xl">
                Wedding Dress Code
              </h3>

              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#fae5aa]/70 bg-gradient-to-r from-[#8c1238] via-[#b41848] to-[#8c1238] px-5 py-2 text-xs font-semibold tracking-[0.2em] text-[#fdf9f3] uppercase shadow-[0_10px_26px_rgba(0,0,0,0.45)] transition-colors group-hover:border-[#fff3cf]">
                <Sparkles className="h-3.5 w-3.5 text-[#fae5aa]" />
                <span>Tap to Part Curtains</span>
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
