"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";

const BLESSINGS = [
  "Tap the royal seal to illuminate the palace & shower blessings",
  "Shubh Vivah — May their forever shine like Jaipur gold",
  "Two souls, one timeless journey in Kukas, Jaipur",
  "May every star over Shiv Vilas guard their sacred bond",
  "With heartfelt blessings from The Panchal Family",
] as const;

const BURST_PARTICLES = [
  { angle: -160, dist: 92, size: 7, color: "#f6df98", type: "spark" },
  { angle: -135, dist: 118, size: 10, color: "#e54c7c", type: "petal" },
  { angle: -105, dist: 104, size: 6, color: "#fae6ab", type: "spark" },
  { angle: -75, dist: 122, size: 11, color: "#f29fb9", type: "petal" },
  { angle: -45, dist: 96, size: 7, color: "#e8cb83", type: "spark" },
  { angle: -15, dist: 112, size: 9, color: "#d81e5b", type: "petal" },
  { angle: 15, dist: 98, size: 6, color: "#f6df98", type: "spark" },
  { angle: 45, dist: 115, size: 10, color: "#e54c7c", type: "petal" },
  { angle: 78, dist: 90, size: 6, color: "#fae6ab", type: "spark" },
  { angle: 112, dist: 108, size: 10, color: "#f29fb9", type: "petal" },
  { angle: 145, dist: 92, size: 7, color: "#e8cb83", type: "spark" },
  { angle: 175, dist: 106, size: 9, color: "#d81e5b", type: "petal" },
] as const;

interface BurstInstance {
  id: number;
}

interface RoyalBlessingSealProps {
  blessingCount: number;
  onBlessing: () => void;
}

/**
 * Interactive magnetic royal crest ("J & A") framed in an orbital stamp.
 * Clicking releases rose petals & sparks, triggers canvas shockwaves,
 * and progressively illuminates the Shiv Vilas palace skyline.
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
      rawX.set(Math.max(-16, Math.min(16, dx * 0.24)));
      rawY.set(Math.max(-16, Math.min(16, dy * 0.24)));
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
        className="relative flex h-40 w-40 items-center justify-center"
      >
        {/* Soft pulsing gold radial halo */}
        <div
          aria-hidden="true"
          className="animate-diya-pulse pointer-events-none absolute inset-2 rounded-full bg-radial from-[#e8cb83]/32 via-[#d81e5b]/14 to-transparent blur-lg"
        />

        {/* Rotating Sanskrit/Editorial Orbit Stamp */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="animate-mandala-slow pointer-events-none absolute inset-0 h-full w-full text-[#e8cb83]/55"
        >
          <defs>
            <path
              id="royal-seal-orbit-text"
              d="M 80, 80 m -62, 0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="7.4"
            letterSpacing="3.35"
            className="font-[family-name:var(--font-display-royal)] uppercase"
          >
            <textPath href="#royal-seal-orbit-text">
              SHUBH VIVAH • JAIPUR 2027 • JUGAL &amp; AVNI •
            </textPath>
          </text>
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
                      boxShadow: `0 0 12px ${particle.color}`,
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

        {/* Magnetic Sculpted Brass & Velvet Wax Seal Button */}
        <motion.button
          type="button"
          onClick={handleShowerBlessing}
          style={{ x: springX, y: springY }}
          whileTap={{ scale: 0.91 }}
          aria-label="Tap the royal J and A seal to shower wedding blessings and light the palace"
          className="group relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border border-[#e8cb83]/70 bg-gradient-to-br from-[#891439] via-[#4a081d] to-[#24030e] shadow-[0_16px_38px_-8px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,236,184,0.4)] transition-shadow duration-300 hover:border-[#fae4a6] hover:shadow-[0_0_38px_rgba(232,203,131,0.42),inset_0_1px_2px_rgba(255,236,184,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8cb83]"
        >
          {/* Decorative filigree ring */}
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
              r="45"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
            <circle
              data-footer-draw
              cx="50"
              cy="50"
              r="38"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="0.7"
            />
          </svg>

          <div className="relative flex flex-col items-center">
            <span className="font-[family-name:var(--font-display-royal)] text-lg font-semibold tracking-[0.14em] text-[#fae4a6] transition-transform duration-300 group-hover:scale-105">
              {WEDDING_CONFIG.couple.monogram}
            </span>
            <Sparkles className="mt-0.5 h-3 w-3 text-[#e8cb83]/85 transition-transform duration-300 group-hover:rotate-12" />
          </div>
        </motion.button>
      </div>

      {/* Rotating poetic blessing prompt + live session counter */}
      <div className="mt-1 flex flex-col items-center gap-2">
        <div className="min-h-[20px]">
          <AnimatePresence mode="wait">
            <motion.p
              key={blessingCount % BLESSINGS.length}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="text-center text-[11px] tracking-[0.16em] text-[#f2d694]/90 uppercase"
            >
              {activeMessage}
            </motion.p>
          </AnimatePresence>
        </div>

        {blessingCount > 0 && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/35 bg-[#360717]/80 px-3 py-0.5 font-[family-name:var(--font-display-royal)] text-[9.5px] tracking-[0.2em] text-[#fae4a6] uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8cb83] shadow-[0_0_8px_#fae4a6]" />
            {blessingCount} {blessingCount === 1 ? "Blessing" : "Blessings"} Illuminated
          </motion.span>
        )}
      </div>
    </div>
  );
}
