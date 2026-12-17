"use client";

import React, { createContext, useContext, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import "./dress-curtain.css";

const DressCurtainOpenContext = createContext(false);

export function useDressCurtainOpen() {
  return useContext(DressCurtainOpenContext);
}

interface DressCodeCurtainStageProps {
  children: React.ReactNode;
}

const FAIRY_SPARKS = Array.from({ length: 10 }, (_, i) => ({
  left: `${((i * 23 + 9) % 84) + 8}%`,
  top: `${((i * 31 + 13) % 78) + 11}%`,
  size: i % 2 === 0 ? 6 : 4,
  time: `${(2.8 + (i % 4) * 0.5).toFixed(2)}s`,
  delay: `${((i * 0.45) % 2.4).toFixed(2)}s`,
}));

const BURST_MOTES = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  const radius = 115 + (i % 2) * 55;
  return {
    dx: Math.round(Math.cos(angle) * radius),
    dy: Math.round(Math.sin(angle) * radius * 0.75),
    size: i % 2 === 0 ? 6 : 4.5,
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
    ? { duration: 0.3 }
    : { duration: 1.25, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <DressCurtainOpenContext.Provider value={opened}>
      <div className="relative w-full overflow-hidden">
        {/* Main Dress Code Content */}
        <div className="relative z-10">{children}</div>

        {/* Subtle Replay Pill Below Grid Once Curtains Are Parted */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="relative z-20 mb-10 flex justify-center"
            >
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c6963a]/50 bg-[#fffaf0]/95 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#7f1030] uppercase shadow-sm transition-colors hover:border-[#8c1238] hover:bg-[#f6eadb]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#c6963a]" />
                <span>Close Royal Curtains</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Scalloped Royal Pelmet / Valance */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-25 overflow-hidden"
        >
          <div className="dc-valance-scallop h-4 w-full border-b-2 border-[#e8cb83]/80 sm:h-5" />
        </div>

        {/* Left Fairy Curtain Panel — 100% GPU Transform Only (Zero Width/Clip Reflow) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={opened ? { x: "-78%" } : { x: "0%" }}
          transition={openTransition}
          style={{ willChange: "transform" }}
          className={`dc-velvet-left pointer-events-none absolute inset-y-0 left-0 w-[50.5%] overflow-hidden shadow-[14px_0_42px_rgba(24,3,10,0.45)] ${
            opened ? "z-[5] xl:z-20" : "z-30"
          }`}
        >
          <div className="dc-sheer-overlay absolute inset-0" />
          <div className="dc-zari-edge absolute inset-y-0 right-0 w-[3px] sm:w-[4px]" />

          {/* Corner Golden Tieback Rope & Tassel */}
          <motion.div
            initial={false}
            animate={{ opacity: opened ? 1 : 0, scale: opened ? 1 : 0.7 }}
            transition={{ duration: 0.5, delay: opened ? 0.35 : 0 }}
            className="absolute top-[50%] right-1.5 flex -translate-y-1/2 items-center gap-1 sm:right-2.5"
          >
            <span className="h-2.5 w-8 rounded-full border border-[#fae5aa] bg-gradient-to-r from-[#b68429] via-[#fae5aa] to-[#9e7121] shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:w-12" />
            <span className="h-4 w-4 rounded-full border border-[#fff3cf] bg-[#e8cb83] shadow-[0_0_14px_rgba(250,229,170,0.85)]" />
          </motion.div>
        </motion.div>

        {/* Right Fairy Curtain Panel — 100% GPU Transform Only */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={opened ? { x: "78%" } : { x: "0%" }}
          transition={openTransition}
          style={{ willChange: "transform" }}
          className={`dc-velvet-right pointer-events-none absolute inset-y-0 right-0 w-[50.5%] overflow-hidden shadow-[-14px_0_42px_rgba(24,3,10,0.45)] ${
            opened ? "z-[5] xl:z-20" : "z-30"
          }`}
        >
          <div className="dc-sheer-overlay absolute inset-0" />
          <div className="dc-zari-edge absolute inset-y-0 left-0 w-[3px] sm:w-[4px]" />

          {/* Corner Golden Tieback Rope & Tassel */}
          <motion.div
            initial={false}
            animate={{ opacity: opened ? 1 : 0, scale: opened ? 1 : 0.7 }}
            transition={{ duration: 0.5, delay: opened ? 0.35 : 0 }}
            className="absolute top-[50%] left-1.5 flex -translate-y-1/2 items-center gap-1 sm:left-2.5"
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
                  initial={{ opacity: 0.9, scale: 1.05, x: 0, y: 0 }}
                  animate={{ opacity: 0, scale: 0.15, x: m.dx, y: m.dy }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    width: m.size,
                    height: m.size,
                    background:
                      "radial-gradient(circle, #fffbe8 0%, #fae5aa 55%, #d4a64a 100%)",
                  }}
                  className="absolute rounded-full"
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
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="group absolute inset-0 z-40 flex w-full cursor-pointer flex-col items-center justify-center px-6 text-center focus:outline-none"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                {FAIRY_SPARKS.map((sp, i) => (
                  <span
                    key={i}
                    className="dc-fairy-spark absolute rounded-full bg-[#fae5aa]"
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

              <div className="relative flex flex-col items-center rounded-3xl border border-[#e8cb83]/65 bg-[#290410]/90 px-7 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-[1.03] sm:px-10 sm:py-8">
                <span
                  aria-hidden="true"
                  className="dc-tieback-halo pointer-events-none absolute -inset-2 rounded-[28px] border border-[#fae5aa]/45"
                />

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
    </DressCurtainOpenContext.Provider>
  );
}
