"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Calendar, MapPin, Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { FloatingPetals, MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";
import {
  RoyalCountdownArch,
  RoyalTimeSeparator,
} from "@/components/sections/countdown/RoyalCountdownArch";

interface TimeLeft {
  completed: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetTimestamp: number): TimeLeft {
  const diff = targetTimestamp - Date.now();
  if (diff <= 0) {
    return { completed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { completed: false, days, hours, minutes, seconds };
}

export function CountdownSection() {
  const targetTimestamp = new Date(WEDDING_CONFIG.countdown.targetIso).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft(targetTimestamp));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  const units = [
    {
      label: "Days",
      value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--",
      progress: timeLeft ? Math.min(1, timeLeft.days / 365) : 0.72,
      isPulseUnit: false,
    },
    {
      label: "Hours",
      value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
      progress: timeLeft ? timeLeft.hours / 24 : 0.5,
      isPulseUnit: false,
    },
    {
      label: "Minutes",
      value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
      progress: timeLeft ? timeLeft.minutes / 60 : 0.5,
      isPulseUnit: false,
    },
    {
      label: "Seconds",
      value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
      progress: timeLeft ? timeLeft.seconds / 60 : 0.5,
      isPulseUnit: true,
    },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-[#2b0411] text-[#fdf9f3]"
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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e8cb83]/45 bg-[#3e071a]/75 px-4 py-1.5 backdrop-blur-sm">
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

        {/* Centerpiece: Sculptural Royal Timepiece Pavilion */}
        <ScrollReveal delayMs={120} className="mt-12 sm:mt-14">
          {timeLeft?.completed ? (
            <div className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#e8cb83]/60 bg-gradient-to-b from-[#4f0921]/90 via-[#380617]/95 to-[#27030f]/98 px-8 py-14 text-center shadow-[0_32px_80px_rgba(0,0,0,0.55)] backdrop-blur-md">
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
          ) : (
            <div className="relative mx-auto max-w-5xl rounded-[28px] p-[2px] shadow-[0_36px_90px_-20px_rgba(0,0,0,0.7),0_10px_34px_-12px_rgba(232,203,131,0.22)]"
              style={{
                background:
                  "linear-gradient(145deg, rgba(250,229,170,0.75) 0%, rgba(198,150,58,0.45) 45%, rgba(116,77,17,0.6) 75%, rgba(242,214,148,0.7) 100%)",
              }}
            >
              <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-b from-[#4a081e]/92 via-[#360515]/96 to-[#24030d]/98 px-4 pt-8 pb-6 backdrop-blur-md sm:px-8 sm:pt-10 sm:pb-8 lg:px-10">
                {/* Inner Hairline Frame & Ornate Corners */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#e8cb83]/22"
                />
                <RoyalCornerOrnament className="absolute top-3 left-3 h-10 w-10 opacity-75 sm:h-12 sm:w-12" />
                <RoyalCornerOrnament flipX className="absolute top-3 right-3 h-10 w-10 opacity-75 sm:h-12 sm:w-12" />
                <RoyalCornerOrnament flipY className="absolute bottom-3 left-3 h-10 w-10 opacity-75 sm:h-12 sm:w-12" />
                <RoyalCornerOrnament flipX flipY className="absolute right-3 bottom-3 h-10 w-10 opacity-75 sm:h-12 sm:w-12" />

                {/* 4 Royal Jharokha Timepiece Arches */}
                <div
                  aria-live="off"
                  className="relative z-10 grid grid-cols-2 items-stretch gap-4 sm:gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-4"
                >
                  {units.map((unit, idx) => (
                    <div key={unit.label} className="contents">
                      <RoyalCountdownArch
                        label={unit.label}
                        value={unit.value}
                        progress={unit.progress}
                        isPulseUnit={unit.isPulseUnit}
                      />
                      {idx < units.length - 1 ? <RoyalTimeSeparator /> : null}
                    </div>
                  ))}
                </div>

                {/* Royal Pavilion Keepsake Bar */}
                <div className="relative z-10 mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#e8cb83]/22 pt-6 text-xs text-[#f6e3dc]/90 md:flex-row">
                  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#e8cb83]" />
                      <span>
                        Celebrations:{" "}
                        <strong className="font-semibold text-[#fae5aa]">
                          {WEDDING_CONFIG.hero.datesLabel}
                        </strong>
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#e8cb83]" />
                      <span>{WEDDING_CONFIG.hero.locationLabel}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href="#celebrations"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/50 bg-[#5d0c28]/70 px-4 py-2 text-[11px] font-semibold tracking-wider text-[#fae5aa] uppercase transition-all hover:border-[#fae5aa] hover:bg-[#7b1034]"
                    >
                      <span>View Celebrations</span>
                      <ArrowDown className="h-3 w-3" />
                    </a>
                    <a
                      href="#rsvp"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#fae5aa]/70 bg-gradient-to-r from-[#b41848] to-[#d81e5b] px-4 py-2 text-[11px] font-semibold tracking-wider text-[#fdf9f3] uppercase shadow-[0_8px_22px_rgba(216,30,91,0.35)] transition-all hover:-translate-y-0.5"
                    >
                      <span>Confirm RSVP</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>

      {/* Bottom Woven Zari Ribbon Seam */}
      <div aria-hidden="true" className="bg-zari-ribbon relative z-20 h-[6px] w-full" />
    </section>
  );
}
