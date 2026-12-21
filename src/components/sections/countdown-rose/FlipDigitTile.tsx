"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface FlipDigitTileProps {
  value: string;
  label: string;
  left: string;
  width: string;
  revealDelay: number;
  inView: boolean;
}

export default function FlipDigitTile({
  value,
  label,
  left,
  width,
  revealDelay,
  inView,
}: FlipDigitTileProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      aria-label={value === "--" ? label : `${Number(value)} ${label}`}
      initial={reduced ? undefined : { opacity: 0, y: "18%", scale: 0.75 }}
      animate={inView ? { opacity: 1, y: "0%", scale: 1 } : undefined}
      transition={{
        opacity: { duration: 0.6, delay: revealDelay, ease: "easeOut" },
        y: { duration: 0.8, delay: revealDelay, ease: [0.3, 1.5, 0.5, 1] },
        scale: { duration: 0.8, delay: revealDelay, ease: [0.3, 1.5, 0.5, 1] },
      }}
      className="rcd-tile-face absolute top-[51.45%] grid h-[13.64%] place-items-center overflow-hidden rounded-[10%/11%] [container-type:size] [perspective:320px]"
      style={{ left, width }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={reduced ? { opacity: 1 } : { rotateX: -48, opacity: 0.2 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { rotateX: 42, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="rcd-font-caps select-none text-[64cqh] font-bold leading-none text-[#8b1d3b] [font-variant-numeric:lining-nums_tabular-nums] [text-shadow:0_1px_0_hsla(0,0%,100%,0.52)] will-change-transform"
          style={{ backfaceVisibility: "hidden", transformOrigin: "50% 53%" }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  );
}
