"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import { RoyalSealTrigger } from "./RoyalSealTrigger";

interface JharokhaGatefoldDoorsProps {
  isOpen: boolean;
  sacredInvocation: string;
  coupleTitle: string;
  host: string;
  monogram: string;
  onUnseal: () => void;
}

/**
 * Twin double-sided 3D Jharokha palace doors:
 * - Front face: crushed crimson velvet, mirrored jaali lattice, outer gold trim & cusped arch crown
 * - Back face: champagne-gold silk brocade lining revealed as shutters swing wide open
 * - Center split woven Zari silk ribbon that glides apart on unseal
 */
export function JharokhaGatefoldDoors({
  isOpen,
  sacredInvocation,
  coupleTitle,
  host,
  monogram,
  onUnseal,
}: JharokhaGatefoldDoorsProps) {
  return (
    <div
      data-patrika-doors
      aria-hidden={isOpen}
      className={cn(
        "absolute inset-0 z-20 [transform-style:preserve-3d]",
        isOpen ? "pointer-events-none" : "pointer-events-auto"
      )}
    >
      {/* Dynamic cursor-tracked antique-gold specular sheen across closed velvet doors */}
      <div
        aria-hidden="true"
        data-patrika-sheen
        className={cn(
          "pointer-events-none absolute inset-0 z-30 rounded-t-[327px] rounded-b-[23px] mix-blend-soft-light transition-opacity duration-500",
          isOpen ? "opacity-0" : "opacity-75"
        )}
        style={{
          background:
            "radial-gradient(460px circle at var(--sheen-x, 50%) var(--sheen-y, 38%), rgba(250, 228, 162, 0.48), transparent 64%)",
        }}
      />

      <div className="relative flex h-full w-full [transform-style:preserve-3d]">
        {/* LEFT DOUBLE-SIDED JHAROKHA SHUTTER */}
        <div
          data-door-left
          className="relative h-full w-1/2 origin-left [transform-style:preserve-3d] will-change-transform"
        >
          {/* Front Crimson Velvet Face */}
          <div
            className="absolute inset-0 overflow-hidden rounded-tl-[327px] rounded-bl-[23px] border-r border-[#e8cb83]/55 shadow-[inset_-14px_0_30px_rgba(18,2,7,0.58)] [backface-visibility:hidden]"
            style={{
              background:
                "radial-gradient(125% 90% at 92% 38%, #9c1641 0%, #660a26 52%, #330312 100%)",
            }}
          >
            <MirroredJaaliPanel side="left" />

            {/* Subtle top cusped arch gold filigree (left half) */}
            <CuspedArchHalf side="left" />

            {/* Outer-only double gold hairline trim (no stacked center border) */}
            <div className="pointer-events-none absolute inset-y-3 left-3 right-0 rounded-tl-[315px] rounded-bl-2xl border-y border-l border-[#e8cb83]/42 sm:inset-y-4 sm:left-4 sm:rounded-tl-[311px]" />
            <div className="pointer-events-none absolute inset-y-5 left-5 right-0 rounded-tl-[307px] rounded-bl-xl border-y border-l border-[#e8cb83]/20 sm:inset-y-6 sm:left-6 sm:rounded-tl-[303px]" />

            {/* Center hinge / meeting bevel */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-[#1c020a]/45 to-transparent" />
          </div>

          {/* Back Champagne-Gold Brocade Face (Visible past 90 deg swing) */}
          <div className="bg-gold-brocade absolute inset-0 overflow-hidden rounded-tr-[327px] rounded-br-[23px] border-l border-[#c6963a]/70 shadow-[inset_10px_0_26px_rgba(122,82,18,0.18)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <MirroredJaaliPanel side="right" tone="brocade" />
            <div className="pointer-events-none absolute inset-3 rounded-tr-[315px] rounded-br-2xl border border-[#b3822c]/45 sm:inset-4 sm:rounded-tr-[311px]" />
            <div className="pointer-events-none absolute inset-5 rounded-tr-[307px] rounded-br-xl border border-[#8c1238]/15 sm:inset-6 sm:rounded-tr-[303px]" />
          </div>
        </div>

        {/* RIGHT DOUBLE-SIDED JHAROKHA SHUTTER */}
        <div
          data-door-right
          className="relative h-full w-1/2 origin-right [transform-style:preserve-3d] will-change-transform"
        >
          {/* Front Crimson Velvet Face */}
          <div
            className="absolute inset-0 overflow-hidden rounded-tr-[327px] rounded-br-[23px] border-l border-[#e8cb83]/55 shadow-[inset_14px_0_30px_rgba(18,2,7,0.58)] [backface-visibility:hidden]"
            style={{
              background:
                "radial-gradient(125% 90% at 8% 38%, #9c1641 0%, #660a26 52%, #330312 100%)",
            }}
          >
            <MirroredJaaliPanel side="right" />

            {/* Subtle top cusped arch gold filigree (right half) */}
            <CuspedArchHalf side="right" />

            {/* Outer-only double gold hairline trim (no stacked center border) */}
            <div className="pointer-events-none absolute inset-y-3 right-3 left-0 rounded-tr-[315px] rounded-br-2xl border-y border-r border-[#e8cb83]/42 sm:inset-y-4 sm:right-4 sm:rounded-tr-[311px]" />
            <div className="pointer-events-none absolute inset-y-5 right-5 left-0 rounded-tr-[307px] rounded-br-xl border-y border-r border-[#e8cb83]/20 sm:inset-y-6 sm:right-6 sm:rounded-tr-[303px]" />

            {/* Center hinge / meeting bevel */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#1c020a]/45 to-transparent" />
          </div>

          {/* Back Champagne-Gold Brocade Face (Visible past 90 deg swing) */}
          <div className="bg-gold-brocade absolute inset-0 overflow-hidden rounded-tl-[327px] rounded-bl-[23px] border-r border-[#c6963a]/70 shadow-[inset_-10px_0_26px_rgba(122,82,18,0.18)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <MirroredJaaliPanel side="left" tone="brocade" />
            <div className="pointer-events-none absolute inset-3 rounded-tl-[315px] rounded-bl-2xl border border-[#b3822c]/45 sm:inset-4 sm:rounded-tl-[311px]" />
            <div className="pointer-events-none absolute inset-5 rounded-tl-[307px] rounded-bl-xl border border-[#8c1238]/15 sm:inset-6 sm:rounded-tl-[303px]" />
          </div>
        </div>
      </div>

      {/* Split Woven Crimson-and-Gold Zari Silk Ribbon (Slides apart on unseal) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center overflow-hidden"
      >
        <div
          data-ribbon-left
          className="bg-zari-ribbon relative h-10 w-1/2 shadow-[0_8px_22px_rgba(16,2,6,0.55)] sm:h-11"
        >
          <div className="absolute inset-x-0 top-1.5 bottom-1.5 border-y border-dashed border-[#f7e1a0]/45" />
          <div className="absolute inset-y-0 right-14 w-16 bg-gradient-to-l from-[#1c020a]/45 to-transparent" />
        </div>
        <div
          data-ribbon-right
          className="bg-zari-ribbon relative h-10 w-1/2 shadow-[0_8px_22px_rgba(16,2,6,0.55)] sm:h-11"
        >
          <div className="absolute inset-x-0 top-1.5 bottom-1.5 border-y border-dashed border-[#f7e1a0]/45" />
          <div className="absolute inset-y-0 left-14 w-16 bg-gradient-to-r from-[#1c020a]/45 to-transparent" />
        </div>
      </div>

      {/* Clean Centered Cover Typography + Sculpted Royal Seal */}
      <div
        data-patrika-cover-ui
        className="absolute inset-0 z-40 flex flex-col items-center justify-between px-6 pt-16 pb-10 text-center sm:pt-22 sm:pb-12"
      >
        <div className="space-y-1.5">
          <p className="font-serif text-sm tracking-[0.18em] text-[#fae7b5] drop-shadow-[0_2px_8px_rgba(24,2,9,0.75)] sm:text-base">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.34em] text-[#f2d694]/85 uppercase sm:text-xs">
            {sacredInvocation}
          </p>
        </div>

        <RoyalSealTrigger
          monogram={monogram}
          isOpen={isOpen}
          onUnseal={onUnseal}
        />

        <div className="space-y-2">
          <p className="font-calligraphy text-3xl [word-spacing:0.12em] text-[#fffaf2] drop-shadow-[0_3px_12px_rgba(24,2,9,0.8)] sm:text-[2.65rem]">
            {coupleTitle}
          </p>
          <div className="mx-auto flex items-center justify-center gap-2.5">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#e8cb83]/60" />
            <span className="h-1 w-1 rotate-45 bg-[#e8cb83]/75" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#e8cb83]/60" />
          </div>
          <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.28em] text-[#f2d694]/90 uppercase sm:text-xs">
            Hosted by {host}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Pixel-exact mirrored diamond jaali lattice anchored to the center seam
 * (`x = 0` on right door, mirrored via `-scale-x-100` on left door).
 */
function MirroredJaaliPanel({
  side,
  tone = "velvet",
}: {
  side: "left" | "right";
  tone?: "velvet" | "brocade";
}) {
  const uid = useId();
  const patternId = `jaali-${tone}-${side}-${uid.replace(/:/g, "")}`;
  const isBrocade = tone === "brocade";
  const strokeColor = isBrocade ? "#a87928" : "#f5dc9a";

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        side === "left" && "-scale-x-100",
        isBrocade ? "opacity-[0.18]" : "opacity-[0.15]"
      )}
    >
      <defs>
        <pattern
          id={patternId}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M20 2 L38 20 L20 38 L2 20 Z"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.75"
          />
          <circle
            cx="20"
            cy="20"
            r="3.2"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.65"
          />
          <circle cx="20" cy="20" r="1.1" fill={strokeColor} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Delicate cusped Mehrab palace arch gold filigree nestled at the top of each door.
 */
function CuspedArchHalf({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 120"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute top-4 h-24 w-full opacity-50 sm:top-6 sm:h-28",
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      )}
    >
      <path
        d="M180 8 Q145 10 128 28 Q106 24 90 46 Q68 46 52 70 Q32 76 18 106"
        fill="none"
        stroke="#f2d694"
        strokeWidth="1.1"
      />
      <circle cx="174" cy="12" r="2" fill="#f2d694" />
    </svg>
  );
}
