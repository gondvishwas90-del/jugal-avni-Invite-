"use client";

import { cn } from "@/lib/utils";

interface RoyalCountdownArchProps {
  label: string;
  value: string;
  /** 0..1 fraction for the celestial horology progress ring */
  progress: number;
  isPulseUnit?: boolean;
  className?: string;
}

const DIAL_RADIUS = 44;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;

export function RoyalCountdownArch({
  label,
  value,
  progress,
  isPulseUnit = false,
  className,
}: RoyalCountdownArchProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const strokeOffset = DIAL_CIRCUMFERENCE * (1 - clamped);

  return (
    <div
      className={cn(
        "group relative rounded-t-[140px] rounded-b-[20px] p-[2px] shadow-[0_24px_54px_-18px_rgba(0,0,0,0.65),0_8px_20px_-8px_rgba(232,203,131,0.18)] transition-transform duration-500 hover:-translate-y-1.5",
        className
      )}
      style={{
        background:
          "linear-gradient(160deg, #fae5aa 0%, #c6963a 42%, #744d11 76%, #efd184 100%)",
      }}
    >
      {/* Inner Dark-Mahogany Alcove Frame */}
      <div className="relative overflow-hidden rounded-t-[138px] rounded-b-[18px] bg-gradient-to-b from-[#5d0c28] via-[#41071b] to-[#26030e] px-3 pt-9 pb-6 text-center sm:px-5 sm:pt-11 sm:pb-7">
        {/* Subtle Foil Sheen Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          <div className="animate-foil-sweep h-full w-1/2 bg-gradient-to-r from-transparent via-[#fae5aa]/14 to-transparent" />
        </div>

        {/* Fine Hairline Inner Gold Arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7px] rounded-t-[132px] rounded-b-[12px] border border-[#e8cb83]/30"
        />

        {/* Authentic Cusped Rajasthani Mehrab Arch Crown SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 78"
          className="pointer-events-none absolute top-1 left-1/2 w-[90%] -translate-x-1/2 text-[#e8cb83]"
          fill="none"
        >
          {/* Apex Kalash Finial */}
          <circle cx="90" cy="8" r="2.6" fill="currentColor" />
          <path
            d="M90 11 L90 17"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Scalloped Cusped Arch */}
          <path
            d="M10 74 C12 58 20 50 30 46 C34 34 45 27 57 26 C65 16 77 14 90 17 C103 14 115 16 123 26 C135 27 146 34 150 46 C160 50 168 58 170 74"
            stroke="currentColor"
            strokeOpacity="0.72"
            strokeWidth="1.25"
          />
          <path
            d="M22 74 C25 60 32 54 41 50 C45 40 54 35 64 34 C71 26 81 24 90 27 C99 24 109 26 116 34 C126 35 135 40 139 50 C148 54 155 60 158 74"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="0.9"
            strokeDasharray="2 3"
          />
          <circle cx="57" cy="26" r="1.4" fill="currentColor" fillOpacity="0.75" />
          <circle cx="123" cy="26" r="1.4" fill="currentColor" fillOpacity="0.75" />
        </svg>

        {/* Warm Ambient Diya Glow Behind Dial (radial-gradient avoids GPU blur-2xl jank) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full",
            isPulseUnit && "animate-diya-pulse"
          )}
          style={{
            background: isPulseUnit
              ? "radial-gradient(circle, rgba(232,203,131,0.28) 0%, rgba(232,203,131,0.08) 45%, transparent 72%)"
              : "radial-gradient(circle, rgba(216,30,91,0.22) 0%, rgba(216,30,91,0.06) 45%, transparent 72%)",
          }}
        />

        {/* Celestial Horology Progress Ring + Numeral */}
        <div className="relative mx-auto mt-2 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <svg
            aria-hidden="true"
            viewBox="0 0 108 108"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            {/* Outer Faint Degree Marks */}
            <circle
              cx="54"
              cy="54"
              r="50"
              fill="none"
              stroke="#e8cb83"
              strokeOpacity="0.22"
              strokeWidth="0.8"
              strokeDasharray="1.5 5.04"
            />
            {/* Track Circle */}
            <circle
              cx="54"
              cy="54"
              r={DIAL_RADIUS}
              fill="none"
              stroke="#e8cb83"
              strokeOpacity="0.16"
              strokeWidth="2.2"
            />
            {/* Live Progress Arc */}
            <circle
              cx="54"
              cy="54"
              r={DIAL_RADIUS}
              fill="none"
              stroke={`url(#royalDialGrad-${label})`}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray={DIAL_CIRCUMFERENCE}
              strokeDashoffset={strokeOffset}
              className="transition-[stroke-dashoffset] duration-700 ease-out"
            />
            <defs>
              <linearGradient id={`royalDialGrad-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fae5aa" />
                <stop offset="50%" stopColor="#d81e5b" />
                <stop offset="100%" stopColor="#e8cb83" />
              </linearGradient>
            </defs>
          </svg>

          {/* Numeral */}
          <span className="relative font-serif text-4xl font-semibold tracking-tight text-[#faecc2] tabular-nums drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:text-5xl">
            {value}
          </span>
        </div>

        {/* Hairline Ornament & Label */}
        <div className="relative mt-3 flex flex-col items-center">
          <div className="mb-2 flex items-center gap-2" aria-hidden="true">
            <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#e8cb83]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#e8cb83]/85" />
            <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[#e8cb83]/60" />
          </div>
          <span className="font-[family-name:var(--font-display-royal)] text-[11px] font-semibold tracking-[0.28em] text-[#f5dce3] uppercase sm:text-xs">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Ornate vertical astrolabe/lotus separator shown between countdown arches on desktop.
 */
export function RoyalTimeSeparator() {
  return (
    <div
      aria-hidden="true"
      className="hidden flex-col items-center justify-center gap-3 self-center px-1 lg:flex"
    >
      <span className="h-1.5 w-1.5 rotate-45 border border-[#e8cb83]/75 bg-[#d81e5b]/70" />
      <span className="h-6 w-[1px] bg-gradient-to-b from-transparent via-[#e8cb83]/50 to-transparent" />
      <span className="h-2 w-2 rotate-45 border border-[#fae5aa] bg-[#e8cb83]/80 shadow-[0_0_10px_rgba(232,203,131,0.65)]" />
      <span className="h-6 w-[1px] bg-gradient-to-b from-transparent via-[#e8cb83]/50 to-transparent" />
      <span className="h-1.5 w-1.5 rotate-45 border border-[#e8cb83]/75 bg-[#d81e5b]/70" />
    </div>
  );
}
