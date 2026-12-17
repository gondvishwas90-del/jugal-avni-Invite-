"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Calendar, MapPin, Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { FloatingPetals, MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";
import "@/components/sections/countdown-rose/rose-countdown.css";
import {
  FlipDigitTile,
  ROSE_COUNTDOWN_DATA,
  RosePetalsLayer,
} from "@/components/sections/countdown-rose";

interface CountdownParts {
  completed: boolean;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function computeRemaining(targetTimestamp: number): CountdownParts {
  const diff = Math.max(0, targetTimestamp - Date.now());
  return {
    completed: diff === 0,
    days: pad2(Math.floor(diff / 86400000)),
    hours: pad2(Math.floor((diff % 86400000) / 3600000)),
    minutes: pad2(Math.floor((diff % 3600000) / 60000)),
    seconds: pad2(Math.floor((diff % 60000) / 1000)),
  };
}

/** Isolated ticking state + Rosé Romance Floral Flip Plaque inside the Royal Pavilion */
function CountdownPavilion({ inView }: { inView: boolean }) {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(Boolean(reduced));
  const [parts, setParts] = useState<CountdownParts | null>(null);

  const targetTimestamp = new Date(WEDDING_CONFIG.countdown.targetIso).getTime();

  useEffect(() => {
    const update = () => setParts(computeRemaining(targetTimestamp));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  useEffect(() => {
    if (reduced) {
      setRevealed(true);
      return;
    }
    const el = cardRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  if (parts?.completed) {
    return (
      <div className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#e8cb83]/60 bg-gradient-to-b from-[#4f0921] via-[#380617] to-[#27030f] px-8 py-14 text-center shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
        <RoyalCornerOrnament className="absolute top-3 left-3 opacity-80" />
        <RoyalCornerOrnament flipX className="absolute top-3 right-3 opacity-80" />
        <RoyalCornerOrnament flipY className="absolute bottom-3 left-3 opacity-80" />
        <RoyalCornerOrnament flipX flipY className="absolute right-3 bottom-3 opacity-80" />

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#fae5aa]/70 bg-[#8c1238] shadow-[0_0_32px_rgba(232,203,131,0.4)]">
          <Sparkles className="h-8 w-8 text-[#fae5aa]" />
        </div>
        <p className="mt-5 font-serif text-3xl font-semibold text-[#fdf9f3] sm:text-5xl">
          {WEDDING_CONFIG.countdown.completedMessage}
        </p>
        <p className="mt-3 text-sm text-[#f5ddd5]/85">
          Welcome to Jaipur for the wedding celebrations of {WEDDING_CONFIG.couple.displayTitle}.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      className="relative mx-auto max-w-4xl rounded-[28px] p-[2px] shadow-[0_36px_90px_-20px_rgba(0,0,0,0.7),0_10px_34px_-12px_rgba(232,203,131,0.22)]"
      style={{
        background:
          "linear-gradient(145deg, rgba(250,229,170,0.8) 0%, rgba(198,150,58,0.5) 45%, rgba(116,77,17,0.65) 75%, rgba(242,214,148,0.75) 100%)",
      }}
    >
      <div
        className={`rcd-root rcd-paper-col relative overflow-hidden rounded-[26px] px-4 pt-8 pb-6 sm:px-8 sm:pt-10 sm:pb-8 lg:px-10 ${
          !inView ? "rcd-paused" : ""
        }`}
        style={{ backgroundImage: `url(${ROSE_COUNTDOWN_DATA.assetBase}/paper.webp)` }}
      >
        {/* Subtle Warm Rose Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(255,250,242,0.55) 0%, rgba(255,241,223,0.15) 60%, rgba(239,169,201,0.22) 100%)",
          }}
        />

        {/* Inner Hairline Frame & Ornate Corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#c6963a]/40"
        />
        <RoyalCornerOrnament className="absolute top-3 left-3 h-10 w-10 text-[#b16f23] opacity-75 sm:h-12 sm:w-12" />
        <RoyalCornerOrnament flipX className="absolute top-3 right-3 h-10 w-10 text-[#b16f23] opacity-75 sm:h-12 sm:w-12" />
        <RoyalCornerOrnament flipY className="absolute bottom-3 left-3 h-10 w-10 text-[#b16f23] opacity-75 sm:h-12 sm:w-12" />
        <RoyalCornerOrnament flipX flipY className="absolute right-3 bottom-3 h-10 w-10 text-[#b16f23] opacity-75 sm:h-12 sm:w-12" />

        {/* Rosé Romance — Floral Flip Countdown Plaque */}
        <div
          aria-live="off"
          className="relative z-10 mx-auto w-full max-w-[330px] sm:max-w-[380px] md:max-w-[420px]"
        >
          {/* Plane 0: Back Floating Petals & Blossoms */}
          <RosePetalsLayer layer="back" />

          {/* Plane 1: Blooming Floral Plaque + Percentage-Locked Split-Flap Tiles */}
          <motion.div
            initial={
              reduced
                ? { opacity: 1, scale: 1, rotate: 0 }
                : { opacity: 0, scale: 0.85, rotate: -3 }
            }
            animate={revealed ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{
              opacity: { duration: 0.9, ease: "easeOut" },
              scale: { duration: 1.2, ease: [0.2, 0.8, 0.25, 1.1] },
              rotate: { duration: 1.2, ease: [0.2, 0.8, 0.25, 1.1] },
            }}
            className="relative z-10 will-change-transform"
          >
            <div className="rcd-card-float relative aspect-[990/1083] w-full">
              <img
                src={`${ROSE_COUNTDOWN_DATA.assetBase}/frame.webp`}
                alt="Floral wedding countdown"
                width={990}
                height={1083}
                className="pointer-events-none block h-full w-full select-none drop-shadow-[0_14px_20px_rgba(112,26,53,0.16)]"
                draggable={false}
              />

              {ROSE_COUNTDOWN_DATA.slots.map((slot) => (
                <FlipDigitTile
                  key={slot.key}
                  value={parts ? parts[slot.key] : "--"}
                  label={slot.label}
                  left={slot.left}
                  width={slot.width}
                  revealDelay={slot.delay}
                  inView={revealed}
                />
              ))}
            </div>
          </motion.div>

          {/* Plane 2: Front Falling Rose Petals & Blossoms */}
          <RosePetalsLayer layer="front" />
        </div>

        {/* Royal Pavilion Keepsake Bar */}
        <div className="relative z-10 mt-6 flex flex-col items-center justify-between gap-4 border-t border-[#c6963a]/30 pt-6 text-xs text-[#653543] md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-[#9e7121]" />
              <span>
                Celebrations:{" "}
                <strong className="font-semibold text-[#7f1030]">
                  {WEDDING_CONFIG.hero.datesLabel}
                </strong>
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#9e7121]" />
              <span>{WEDDING_CONFIG.hero.locationLabel}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="#celebrations"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#c6963a]/60 bg-[#fffaf0] px-4 py-2 text-[11px] font-semibold tracking-wider text-[#7f1030] uppercase transition-colors hover:border-[#8c1238] hover:bg-[#f6eadb]"
            >
              <span>View Celebrations</span>
              <ArrowDown className="h-3 w-3" />
            </a>
            <a
              href="#rsvp"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#c6963a]/50 bg-gradient-to-r from-[#8c1238] to-[#d81e5b] px-4 py-2 text-[11px] font-semibold tracking-wider text-[#fdf9f3] uppercase shadow-[0_8px_22px_rgba(140,18,56,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <span>Confirm RSVP</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CountdownSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className={`relative overflow-hidden bg-[#2b0411] text-[#fdf9f3] [contain:layout_paint] ${
        !inView ? "countdown-paused" : ""
      }`}
    >
      {/* Top Woven Zari Ribbon Seam */}
      <div aria-hidden="true" className="bg-zari-ribbon relative z-20 h-[6px] w-full" />

      {/* Layered Royal Crimson-to-Rani-Pink Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 72% 54% at 50% 48%, rgba(216, 30, 91, 0.34) 0%, rgba(140, 18, 56, 0.75) 45%, rgba(45, 5, 18, 0.96) 100%),
            radial-gradient(circle at 50% 12%, rgba(242, 214, 148, 0.16) 0%, transparent 52%)
          `,
        }}
      />

      {/* Subtle Palace Jali Lattice Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(232, 203, 131, 0.35) 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Architectural Rajasthani Palace Chhatri & Arch Horizon Silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-[0.12] sm:h-60"
        fill="none"
      >
        <path
          d="M0 240 L0 190 L65 190 L65 142 Q95 105 125 142 L125 190 L195 190 L195 152 Q240 112 285 152 L285 190 L370 190 L370 135 Q430 85 490 135 L490 190 L570 190 L570 115 Q645 48 720 30 Q795 48 870 115 L870 190 L950 190 L950 135 Q1010 85 1070 135 L1070 190 L1155 190 L1155 152 Q1200 112 1245 152 L1245 190 L1315 190 L1315 142 Q1345 105 1375 142 L1375 190 L1440 190 L1440 240 Z"
          fill="#e8cb83"
          fillOpacity="0.22"
          stroke="#fae5aa"
          strokeWidth="1.2"
        />
      </svg>

      {/* Dual Counter-Rotating Mandala Halos & Drifting Rose-Marigold Petals */}
      <MandalaPattern className="absolute -top-28 -left-28 h-[360px] w-[360px] opacity-[0.12] sm:h-[460px] sm:w-[460px]" />
      <MandalaPattern
        reverse
        className="absolute -right-28 -bottom-28 h-[360px] w-[360px] opacity-[0.12] sm:h-[460px] sm:w-[460px]"
      />
      <MandalaPattern className="absolute top-1/2 left-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" />
      <FloatingPetals />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        {/* Editorial Royal Header */}
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e8cb83]/45 bg-[#3e071a]/90 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#e8cb83]" aria-hidden="true" />
            <span className="font-[family-name:var(--font-display-royal)] text-[11px] tracking-[0.28em] text-[#f4db96] uppercase">
              Auspicious Muhurat &bull; Jaipur
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#e8cb83]" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#fdf9f3] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-b from-[#fffaf0] via-[#f9e6b3] to-[#d4a64a] bg-clip-text text-transparent">
              {WEDDING_CONFIG.countdown.targetLabel}
            </span>
          </h2>

          <p className="font-calligraphy mt-2 text-2xl text-[#f7c8d6] sm:text-3xl">
            {WEDDING_CONFIG.hero.heading}
          </p>

          <RoyalDivider className="mt-4" light />

          <p className="mt-4 text-sm leading-relaxed text-[#f7e3db]/90 sm:text-base">
            Every moment brings us closer to welcoming you beneath the royal domes of{" "}
            <span className="font-medium text-[#fae5aa]">
              {WEDDING_CONFIG.venue.name}
            </span>
            .
          </p>
        </ScrollReveal>

        {/* Centerpiece: Rosé Romance Floral Flip Countdown Pavilion */}
        <ScrollReveal delayMs={120} className="mt-12 sm:mt-14">
          <CountdownPavilion inView={inView} />
        </ScrollReveal>
      </div>

      {/* Bottom Woven Zari Ribbon Seam */}
      <div aria-hidden="true" className="bg-zari-ribbon relative z-20 h-[6px] w-full" />
    </section>
  );
}
