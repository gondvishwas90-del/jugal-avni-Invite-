"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { FestivityEvent } from "./royalFestivitiesData";

interface VelvetScrollCardProps {
  event: FestivityEvent;
  assetBase: string;
}

export default function VelvetScrollCard({
  event,
  assetBase,
}: VelvetScrollCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 90%", "start 25%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001,
  });

  // Unroll velvet body down from behind top rod
  const bodyClip = useTransform(smoothProgress, (raw) => {
    const p = reduced ? 1 : Math.min(1, Math.max(0, raw));
    const revealFrac = (118 + 1152 * p + 90 - 180) / 1110;
    const bottomInset = 100 * Math.max(0, Math.min(1, 1 - revealFrac));
    return `inset(0px 0px ${bottomInset}% 0px)`;
  });

  const contentOpacity = useTransform(
    smoothProgress,
    [0.45, 0.85],
    reduced ? [1, 1] : [0, 1]
  );

  const bottomRodY = useTransform(smoothProgress, (raw) => {
    const p = reduced ? 1 : Math.min(1, Math.max(0, raw));
    return `${-(115200 * (1 - p)) / 266}%`;
  });

  const bottomRodRotate = useTransform(
    smoothProgress,
    [0, 1],
    reduced ? [0, 0] : [-1.2, 0]
  );

  const titleClass =
    event.title.length >= 15
      ? "text-[5.2cqw] tracking-[0.02em]"
      : event.title.length >= 10
        ? "text-[6.4cqw] tracking-[0.03em]"
        : event.title.length >= 8
          ? "text-[7.4cqw] tracking-[0.04em]"
          : "text-[9.2cqw] tracking-[0.06em]";

  const dressCodeClass =
    event.dressCode.length > 15 ? "text-[4.9cqw]" : "text-[5.5cqw]";

  return (
    <article
      ref={cardRef}
      className="relative mx-auto aspect-[1024/1536] w-full max-w-[28.5rem] [container-type:inline-size]"
    >
      {/* Layer 1: Velvet Body (scroll-unrolled via clip-path) */}
      <motion.div
        className="absolute inset-x-0"
        style={{
          top: "11.7188%",
          height: "72.2656%",
          clipPath: bodyClip,
        }}
      >
        <img
          src={`${assetBase}/scroll/body.webp`}
          alt=""
          className="h-full w-full object-fill select-none"
          draggable={false}
        />

        {/* Crisp Editable Event Typography */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="absolute inset-x-[23%] bottom-[10%] top-[14%] flex flex-col items-center justify-center text-center"
        >
          <span className="rf-font-display text-[3.2cqw] uppercase tracking-[0.35em] text-[#dea645]">
            EVENT {event.eventNumber}
          </span>

          <span
            className="rf-sway my-[1.8cqw] inline-block text-[7.5cqw] leading-none md:drop-shadow-[0_3px_4px_rgba(30,0,0,0.45)]"
            style={{
              ["--rf-time" as string]: "3.2s",
              ["--rf-tilt" as string]: "4deg",
              ["--rf-by" as string]: "-2px",
            }}
          >
            {event.emoji}
          </span>

          <h3
            className={`rf-font-display rf-text-gold-grad max-w-full px-[1cqw] font-bold uppercase leading-[1.05] drop-shadow-[0_2px_2px_rgba(40,0,0,0.6)] ${titleClass}`}
          >
            {event.title}
          </h3>

          {event.note && (
            <p className="rf-font-script mt-[1cqw] text-[6.4cqw] leading-[1.1] text-[#fbe3b4]">
              {event.note}
            </p>
          )}

          {/* Ornamental Divider */}
          <div
            aria-hidden="true"
            className="my-[2.8cqw] flex w-[68%] items-center justify-center gap-[2.2cqw] text-[#dea645]"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#dea645]/80" />
            <span className="text-[3cqw] leading-none">❖</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#dea645]/80" />
          </div>

          {/* Date & Time */}
          <div className="flex items-center justify-center gap-[1.8cqw] text-[4.2cqw] font-semibold text-[#fff1d6]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[3.8cqw] w-[3.8cqw] shrink-0 text-[#dea645]"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span>{event.date}</span>
          </div>
          <p className="mt-[0.6cqw] text-[4.2cqw] font-semibold text-[#fff1d6]">
            {event.time}
          </p>

          {/* Venue */}
          <div className="mt-[2.2cqw] flex items-center justify-center gap-[1.6cqw] text-[4.2cqw] italic text-[#fbe3b4]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[3.8cqw] w-[3.8cqw] shrink-0 text-[#dea645]"
              aria-hidden="true"
            >
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{event.venue}</span>
          </div>

          {/* Dress Code Divider + Pill */}
          <div
            aria-hidden="true"
            className="mb-[1.8cqw] mt-[3cqw] flex w-[76%] items-center justify-center gap-[2cqw]"
          >
            <span className="h-px flex-1 bg-[#dea645]/45" />
            <span className="rf-font-display text-[2.6cqw] uppercase tracking-[0.3em] text-[#dea645]">
              DRESS CODE
            </span>
            <span className="h-px flex-1 bg-[#dea645]/45" />
          </div>

          <span
            className={`rf-font-script inline-block rounded-full border border-[#dea645]/60 bg-[#dea645]/10 px-[3.8cqw] py-[0.8cqw] leading-[1.15] text-[#fbe3b4] ${dressCodeClass}`}
            style={{ boxShadow: "inset 0 0 8px rgba(222, 166, 69, 0.25)" }}
          >
            {event.dressCode}
          </span>
        </motion.div>
      </motion.div>

      {/* Layer 2: Top Brass Rod & Tassels */}
      <img
        src={`${assetBase}/scroll/top.webp`}
        alt=""
        className="pointer-events-none absolute inset-x-0 top-0 z-10 w-full select-none"
        style={{ height: "52.0833%" }}
        draggable={false}
      />

      {/* Layer 3: Bottom Brass Rod & Pendant (moves downward on unroll) */}
      <motion.img
        src={`${assetBase}/scroll/bottom.webp`}
        alt=""
        className="pointer-events-none absolute inset-x-0 z-10 w-full select-none md:drop-shadow-[0_8px_10px_rgba(60,10,0,0.35)]"
        style={{
          top: "82.6823%",
          height: "17.3177%",
          y: bottomRodY,
          rotate: bottomRodRotate,
        }}
        draggable={false}
      />
    </article>
  );
}
