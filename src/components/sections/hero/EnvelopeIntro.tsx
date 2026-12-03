"use client";

import { WEDDING_CONFIG } from "@/data/wedding";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import {
  GaneshaLineCrest,
  PaperTextureOverlay,
} from "@/components/ornaments/PalaceIllustrations";

/**
 * Handcrafted Pehla Khat-inspired bright ivory cotton-rag paper stage,
 * sacred Ganesha invocation, and 3D layered ivory-gold & crimson wedding envelope.
 */
export function EnvelopeIntro() {
  const { couple, hero, invitation } = WEDDING_CONFIG;

  return (
    <div
      data-intro-stage
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#fdf8ef] via-[#faeedb] to-[#f4e1c4] px-3 pt-16 pb-6 sm:px-6 sm:pt-20 sm:pb-10"
    >
      {/* Textured Ivory Handmade Cotton-Rag Paper Folio */}
      <div
        data-intro-paper
        className="bg-cotton-paper relative flex h-full max-h-[820px] w-full max-w-[1160px] flex-col items-center justify-center overflow-hidden border border-[#c6963a]/60 px-4 py-8 shadow-[0_28px_75px_rgba(92,58,24,0.16)] sm:px-10 sm:py-12"
      >
        <PaperTextureOverlay />

        {/* Engraved Double Antique-Gold Hairline Border */}
        <div className="pointer-events-none absolute inset-2.5 border border-[#c6963a]/50 sm:inset-4" />
        <div className="pointer-events-none absolute inset-4 border border-[#8c1238]/18 sm:inset-6" />

        {/* Ornate Filigree Corners */}
        <RoyalCornerOrnament className="absolute top-3 left-3 h-9 w-9 opacity-80 sm:top-5 sm:left-5 sm:h-12 sm:w-12" />
        <RoyalCornerOrnament
          flipX
          className="absolute top-3 right-3 h-9 w-9 opacity-80 sm:top-5 sm:right-5 sm:h-12 sm:w-12"
        />
        <RoyalCornerOrnament
          flipY
          className="absolute bottom-3 left-3 h-9 w-9 opacity-80 sm:bottom-5 sm:left-5 sm:h-12 sm:w-12"
        />
        <RoyalCornerOrnament
          flipX
          flipY
          className="absolute right-3 bottom-3 h-9 w-9 opacity-80 sm:right-5 sm:bottom-5 sm:h-12 sm:w-12"
        />

        {/* Step 2: Sacred Shree Ganeshaya Namah Greeting */}
        <div
          data-intro-ganesha
          className="relative z-10 mb-5 flex flex-col items-center text-center sm:mb-7"
        >
          <GaneshaLineCrest className="h-12 w-12 sm:h-14 sm:w-14" />
          <p className="mt-1.5 font-serif text-sm font-semibold tracking-wider text-[#8a1834] sm:text-base">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <p className="mt-0.5 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.34em] text-[#8f641b] uppercase sm:text-xs">
            {invitation.sacredInvocation}
          </p>
          <p className="mt-2 font-serif text-xs italic tracking-wide text-[#5d2635] sm:text-sm">
            {invitation.host} cordially invites you
          </p>
        </div>

        {/* Step 3-5: Decorative 3D Royal Ivory & Gold Envelope + Emerging Card */}
        <div
          data-intro-envelope
          className="relative z-10 w-[min(86vw,390px)] [perspective:1500px] sm:w-[430px]"
        >
          {/* Soft ambient paper shadow */}
          <div className="absolute -bottom-5 left-1/2 h-7 w-[86%] -translate-x-1/2 rounded-full bg-[#6d4621]/20 blur-xl" />

          <div className="relative aspect-[1.48/1] w-full [transform-style:preserve-3d]">
            {/* Envelope Interior Back + Crimson-Gold Mughal Lattice Liner */}
            <div className="absolute inset-0 overflow-hidden rounded-[6px] border border-[#c6963a]/75 bg-gradient-to-b from-[#7a1230] via-[#600c24] to-[#480719] shadow-[0_22px_50px_-14px_rgba(88,52,22,0.32)]">
              <svg
                viewBox="0 0 400 270"
                className="h-full w-full opacity-40"
                preserveAspectRatio="none"
              >
                <defs>
                  <pattern
                    id="envelope-liner-jali"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M16 2 L30 16 L16 30 L2 16 Z"
                      fill="none"
                      stroke="#f0d38c"
                      strokeWidth="0.9"
                    />
                    <circle cx="16" cy="16" r="2.2" fill="#f0d38c" />
                  </pattern>
                </defs>
                <rect width="400" height="270" fill="url(#envelope-liner-jali)" />
              </svg>
            </div>

            {/* Step 5: Emerging Handcrafted Wedding Invitation Card */}
            <div
              data-intro-card
              className="bg-cotton-paper absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center overflow-hidden border border-[#c6963a]/85 px-5 py-5 text-center shadow-[0_14px_38px_rgba(64,34,14,0.22)] sm:inset-x-5"
            >
              <PaperTextureOverlay className="opacity-20" />
              <div className="pointer-events-none absolute inset-1.5 border border-[#c6963a]/50" />
              <div className="pointer-events-none absolute inset-2.5 border border-[#8c1238]/20" />

              {/* Mini Cusped Arch Crest inside emerging card */}
              <svg
                viewBox="0 0 220 44"
                className="relative z-10 h-6 w-36 text-[#c6963a] sm:h-7 sm:w-44"
                fill="none"
              >
                <path
                  d="M10 40 Q42 36 62 20 Q86 24 110 6 Q134 24 158 20 Q178 36 210 40"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="110" cy="6" r="2.5" fill="#8c1238" />
              </svg>

              <p className="relative z-10 mt-1 font-[family-name:var(--font-display-royal)] text-[9px] tracking-[0.28em] text-[#8b6219] uppercase sm:text-[10px]">
                Royal Wedding Invitation
              </p>
              <p className="font-calligraphy relative z-10 mt-1.5 text-4xl leading-none text-[#7f1030] sm:text-5xl">
                {couple.groomFirst} &amp; {couple.brideFirst}
              </p>
              <p className="relative z-10 mt-1.5 font-serif text-xs italic text-[#5e2334] sm:text-sm">
                {hero.heading}
              </p>
              <div className="relative z-10 mt-2.5 h-px w-20 bg-gradient-to-r from-transparent via-[#c6963a] to-transparent" />
              <p className="relative z-10 mt-2 font-[family-name:var(--font-display-royal)] text-[9px] tracking-[0.2em] text-[#4b1827] uppercase sm:text-[10px]">
                {hero.datesLabel}
              </p>
            </div>

            {/* Envelope Front Pocket (Warm Handcrafted Ivory-Champagne Paper + Gold Trim) */}
            <svg
              viewBox="0 0 430 290"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            >
              <defs>
                <linearGradient id="env-pocket-ivory" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fbf2e2" />
                  <stop offset="52%" stopColor="#f3e2c6" />
                  <stop offset="100%" stopColor="#e7d0ac" />
                </linearGradient>
                <linearGradient id="env-pocket-bottom" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f8ecda" />
                  <stop offset="100%" stopColor="#ead5b3" />
                </linearGradient>
              </defs>

              <polygon
                points="0,0 218,154 0,290"
                fill="url(#env-pocket-ivory)"
                stroke="#c6963a"
                strokeOpacity="0.65"
                strokeWidth="1.1"
              />
              <polygon
                points="430,0 212,154 430,290"
                fill="url(#env-pocket-ivory)"
                stroke="#c6963a"
                strokeOpacity="0.65"
                strokeWidth="1.1"
              />
              <path
                d="M0 290 L195 142 Q215 128 235 142 L430 290 Z"
                fill="url(#env-pocket-bottom)"
                stroke="#c6963a"
                strokeOpacity="0.8"
                strokeWidth="1.3"
              />
              <path
                d="M14 282 L198 152 Q215 140 232 152 L416 282"
                fill="none"
                stroke="#a57622"
                strokeOpacity="0.4"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
            </svg>

            {/* Step 4: 3D Top Scalloped Envelope Flap */}
            <div
              data-intro-flap
              className="absolute inset-x-0 top-0 z-30 h-[58%] origin-top [transform-style:preserve-3d]"
            >
              {/* Front of flap */}
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <svg
                  viewBox="0 0 430 168"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_8px_16px_rgba(88,52,22,0.22)]"
                >
                  <defs>
                    <linearGradient id="env-flap-ivory" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fdf7eb" />
                      <stop offset="70%" stopColor="#f4e4c9" />
                      <stop offset="100%" stopColor="#ead4b2" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 0 L430 0 L236 154 Q215 168 194 154 Z"
                    fill="url(#env-flap-ivory)"
                    stroke="#c6963a"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M16 8 L414 8 L230 142 Q215 152 200 142 Z"
                    fill="none"
                    stroke="#9b6e1d"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                </svg>
              </div>

              {/* Inner crimson-gold lining of flap when opened */}
              <div className="absolute inset-0 [transform:rotateX(180deg)] [backface-visibility:hidden]">
                <svg
                  viewBox="0 0 430 168"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <path
                    d="M0 0 L430 0 L236 154 Q215 168 194 154 Z"
                    fill="#78102f"
                    stroke="#e8cb83"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M22 10 L408 10 L228 140 Q215 150 202 140 Z"
                    fill="none"
                    stroke="#e8cb83"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Royal Crimson & Antique Gold Embossed Wax Seal */}
              <div
                data-intro-seal
                className="absolute bottom-[-18px] left-1/2 z-40 flex h-16 w-16 -translate-x-1/2 items-center justify-center sm:bottom-[-20px] sm:h-[72px] sm:w-[72px]"
              >
                <div className="absolute inset-0 rounded-full bg-[#d81e5b]/25 blur-md" />
                <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-[#f3d999] bg-gradient-to-br from-[#a61942] via-[#7c0f2f] to-[#52081e] shadow-[0_8px_20px_rgba(68,12,28,0.4)]">
                  <div className="absolute inset-1.5 rounded-full border border-[#e8cb83]/60" />
                  <span className="font-[family-name:var(--font-display-royal)] text-xs font-bold tracking-[0.14em] text-[#f8e3ab] sm:text-sm">
                    J&amp;A
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
