"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * Rotating circular royal stamp with a live page-scroll progress ring
 * that pulls toward the pointer and returns smoothly to #hero.
 */
export function BackToTopSeal() {
  const wrapperRef = useRef<HTMLAnchorElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 200, damping: 16 });
  const springY = useSpring(rawY, { stiffness: 200, damping: 16 });

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(1);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(ratio);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      rawX.set(Math.max(-10, Math.min(10, dx * 0.22)));
      rawY.set(Math.max(-10, Math.min(10, dy * 0.22)));
    },
    [rawX, rawY]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  return (
    <motion.a
      ref={wrapperRef}
      href="#hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      aria-label="Return to top of wedding invitation"
      className="group relative inline-flex h-28 w-28 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8cb83]"
    >
      {/* Slowly rotating circular typography stamp */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="animate-mandala-slow h-full w-full text-[#e8cb83]/85 transition-transform duration-500 group-hover:scale-105"
      >
        <defs>
          <path
            id="footer-back-to-top-orbit"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.6"
          letterSpacing="3.1"
          className="font-[family-name:var(--font-display-royal)] uppercase"
        >
          <textPath href="#footer-back-to-top-orbit">
            JUGAL &amp; AVNI • JAIPUR 2027 • TOP •
          </textPath>
        </text>
      </svg>

      {/* Scroll Progress Halo Ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="pointer-events-none absolute h-16 w-16 -rotate-90"
      >
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="rgba(232,203,131,0.18)"
          strokeWidth="1.5"
        />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="#fae4a6"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-150 ease-out"
        />
      </svg>

      {/* Center magnetic orb with upward arrow */}
      <span className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-[#e8cb83]/60 bg-[#3a0718]/90 text-[#fae4a6] shadow-[0_8px_22px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:border-[#fae4a6] group-hover:bg-[#6a0f2c] group-hover:shadow-[0_0_24px_rgba(232,203,131,0.38)]">
        <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
      </span>
    </motion.a>
  );
}
