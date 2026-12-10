"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { WEDDING_CONFIG } from "@/data/wedding";

const BLESSINGS = [
  "Tap the royal seal to shower blessings & kindle the palace lights",
  "Shubh Vivah — May their forever shine like Jaipur gold",
  "Two souls, one timeless journey in Kukas, Jaipur",
  "May every star over Shiv Vilas guard their sacred bond",
  "With heartfelt blessings from The Panchal Family",
] as const;

const BURST_PARTICLES = [
  { angle: -160, dist: 84, size: 6, color: "#f6df98", type: "spark" },
  { angle: -135, dist: 106, size: 9, color: "#e54c7c", type: "petal" },
  { angle: -105, dist: 96, size: 5, color: "#fae6ab", type: "spark" },
  { angle: -75, dist: 110, size: 10, color: "#f29fb9", type: "petal" },
  { angle: -45, dist: 88, size: 6, color: "#e8cb83", type: "spark" },
  { angle: -15, dist: 102, size: 8, color: "#d81e5b", type: "petal" },
  { angle: 15, dist: 90, size: 5, color: "#f6df98", type: "spark" },
  { angle: 45, dist: 104, size: 9, color: "#e54c7c", type: "petal" },
  { angle: 78, dist: 84, size: 5, color: "#fae6ab", type: "spark" },
  { angle: 112, dist: 98, size: 9, color: "#f29fb9", type: "petal" },
  { angle: 145, dist: 84, size: 6, color: "#e8cb83", type: "spark" },
  { angle: 175, dist: 96, size: 8, color: "#d81e5b", type: "petal" },
] as const;

interface BurstInstance {
  id: number;
}

interface RoyalBlessingSealProps {
  blessingCount: number;
  onBlessing: () => void;
}

/**
 * Heirloom velvet & gold-foil wax seal crest ("J & A") framed in a delicate
 * Rajasthani lotus-halo filigree. Clicking releases rose petals & gold sparks,
 * triggers celestial ripples, and illuminates the palace lanterns below.
 */
export function RoyalBlessingSeal({
  blessingCount,
  onBlessing,
}: RoyalBlessingSealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [bursts, setBursts] = useState<BurstInstance[]>([]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 220, damping: 18, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 220, damping: 18, mass: 0.5 });

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      rawX.set(Math.max(-12, Math.min(12, dx * 0.2)));
      rawY.set(Math.max(-12, Math.min(12, dy * 0.2)));
    },
    [rawX, rawY]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const handleShowerBlessing = useCallback(() => {
    const id = Date.now() + Math.random();
    onBlessing();
    setBursts((prev) => [...prev.slice(-3), { id }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== id));
    }, 1150);
  }, [onBlessing]);

  const activeMessage = BLESSINGS[blessingCount % BLESSINGS.length];

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex h-36 w-36 items-center justify-center"
      >
        {/* Warm candlelit radial glow */}
        <div
          aria-hidden="true"
          className="animate-diya-pulse pointer-events-none absolute inset-3 rounded-full bg-radial from-[#e8cb83]/26 via-[#b81d4d]/12 to-transparent blur-lg"
        />

        {/* Delicate Rotating 12-Petal Lotus Filigree Halo */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="animate-mandala-slow pointer-events-none absolute inset-0 h-full w-full text-[#e8cb83]/45"
          fill="none"
        >
          <circle
            cx="80"
            cy="80"
            r="68"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeDasharray="2 4"
          />
          <circle
            cx="80"
            cy="80"
            r="59"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeOpacity="0.65"
          />
          {Array.from({ length: 12 }).map((_, idx) => (
            <g key={idx} transform={`rotate(${idx * 30} 80 80)`}>
              <path
                d="M80 12 Q84 18 80 23 Q76 18 80 12 Z"
                fill="currentColor"
                fillOpacity="0.35"
              />
              <circle cx="80" cy="8" r="1.2" fill="currentColor" fillOpacity="0.7" />
            </g>
          ))}
        </svg>

        {/* Celebratory petal & spark bursts */}
        <AnimatePresence>
          {bursts.map((burst) => (
            <div
              key={burst.id}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {BURST_PARTICLES.map((particle, idx) => {
                const rad = (particle.angle * Math.PI) / 180;
                const tx = Math.cos(rad) * particle.dist;
                const ty = Math.sin(rad) * particle.dist;
                return (
                  <motion.span
                    key={idx}
                    initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
                    animate={{
                      x: tx,
                      y: ty,
                      scale: particle.type === "petal" ? 1.15 : 0.95,
                      opacity: 0,
                      rotate: particle.type === "petal" ? 145 : 45,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.95,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      width: particle.size,
                      height:
                        particle.type === "petal"
                          ? particle.size * 1.35
                          : particle.size,
                      backgroundColor: particle.color,
                      boxShadow: `0 0 10px ${particle.color}`,
                    }}
                    className={
                      particle.type === "petal"
                        ? "absolute rounded-[65%_35%_60%_40%]"
                        : "absolute rounded-full"
                    }
                  />
                );
              })}
            </div>
          ))}
        </AnimatePresence>

        {/* Sculpted Velvet & Antique Brass Monogram Seal */}
        <motion.button
          type="button"
          onClick={handleShowerBlessing}
          style={{ x: springX, y: springY }}
          whileTap={{ scale: 0.93 }}
          aria-label="Tap the royal J and A seal to shower wedding blessings and light the palace"
          className="group relative flex h-[86px] w-[86px] cursor-pointer items-center justify-center rounded-full border border-[#e8cb83]/65 bg-gradient-to-br from-[#7e1134] via-[#4a081d] to-[#23030d] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,236,184,0.38)] transition-all duration-300 hover:border-[#fae4a6] hover:shadow-[0_0_32px_rgba(232,203,131,0.36),inset_0_1px_2px_rgba(255,236,184,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8cb83]"
        >
          {/* Fine Inner Engraved Rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 h-full w-full text-[#e8cb83]"
            fill="none"
          >
            <circle
              data-footer-draw
              cx="50"
              cy="50"
              r="44"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="0.8"
            />
            <circle
              data-footer-draw
              cx="50"
              cy="50"
              r="38"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="0.6"
              strokeDasharray="2 2.5"
            />
          </svg>

          <span className="relative font-[family-name:var(--font-display-royal)] text-[17px] font-medium tracking-[0.12em] text-[#fae4a6] transition-transform duration-300 group-hover:scale-105">
            {WEDDING_CONFIG.couple.monogram}
          </span>
        </motion.button>
      </div>

      {/* Poetic Italic Blessing Prompt & Subtle Offered Counter */}
      <div className="mt-1 flex flex-col items-center gap-2">
        <div className="min-h-[24px] px-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={blessingCount % BLESSINGS.length}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.35 }}
              className="text-center font-serif text-[15px] italic tracking-wide text-[#f4dfba]/90"
            >
              {activeMessage}
            </motion.p>
          </AnimatePresence>
        </div>

        {blessingCount > 0 && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#e8cb83]/30 bg-[#2d0513]/75 px-3.5 py-0.5 font-[family-name:var(--font-display-royal)] text-[9.5px] tracking-[0.22em] text-[#f2d694] uppercase"
          >
            <span className="h-1 w-1 rotate-45 bg-[#e8cb83]" />
            {blessingCount} {blessingCount === 1 ? "Blessing" : "Blessings"} Offered
          </motion.span>
        )}
      </div>
    </div>
  );
}
