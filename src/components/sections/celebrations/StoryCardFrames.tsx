"use client";

import { Calendar, Clock, MapPin } from "lucide-react";
import type { CelebrationEvent } from "@/data/wedding";
import type { CardPresentationStyle } from "./types";
import { cn } from "@/lib/utils";

interface StoryCardVesselProps {
  event: CelebrationEvent;
  styleVariant: CardPresentationStyle;
  className?: string;
}

/**
 * Renders each celebration's invitation card inside its story-native physical vessel
 * (antique-gold card, Rajasthani scroll, performance frame, royal banner, peacock scroll,
 * golden tray, illuminated palace sign, floral arch, or Vedic ceremonial scroll).
 * Preserves every piece of event metadata including TBC timing and ritualsIncluded.
 */
export function StoryCardVessel({
  event,
  styleVariant,
  className,
}: StoryCardVesselProps) {
  const isScroll =
    styleVariant === "rajasthani-scroll" ||
    styleVariant === "peacock-scroll" ||
    styleVariant === "ceremonial-scroll";

  const isBanner =
    styleVariant === "royal-wedding-banner" || styleVariant === "baraat-banner";

  const isTray = styleVariant === "golden-tray";
  const isFloral = styleVariant === "floral-frame";
  const isIlluminated = styleVariant === "illuminated-sign";
  const isPerformance = styleVariant === "performance-frame";

  return (
    <article
      aria-label={`${event.title} celebration details`}
      className={cn(
        "relative mx-auto w-full max-w-[350px] select-text sm:max-w-[385px]",
        className
      )}
    >
      {/* Top Vessel Decorative Elements */}
      {isScroll && (
        <div
          aria-hidden="true"
          className="relative z-20 mx-auto -mb-2.5 flex h-5 w-[106%] -translate-x-[3%] items-center justify-between"
        >
          <span className="h-4 w-4 rounded-full border border-[#8e641b] bg-gradient-to-br from-[#fae4a6] to-[#a7721b] shadow-xs" />
          <div className="h-3 flex-1 rounded-full border-y border-[#8e641b]/70 bg-gradient-to-b from-[#f3d485] via-[#c6963a] to-[#8a5d17] shadow-xs" />
          <span className="h-4 w-4 rounded-full border border-[#8e641b] bg-gradient-to-br from-[#fae4a6] to-[#a7721b] shadow-xs" />
        </div>
      )}

      {isBanner && (
        <div
          aria-hidden="true"
          className="relative z-20 mx-auto -mb-1.5 flex w-[104%] -translate-x-[2%] items-center justify-between"
        >
          <span className="h-4 w-4 rotate-45 border border-[#fae095] bg-[#8c1238] shadow-xs" />
          <div className="h-2 flex-1 bg-gradient-to-r from-[#8e641b] via-[#fae095] to-[#8e641b]" />
          <span className="h-4 w-4 rotate-45 border border-[#fae095] bg-[#8c1238] shadow-xs" />
        </div>
      )}

      {isFloral && (
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 -mb-3 flex items-center justify-center gap-1.5"
        >
          {["#d81e5b", "#e59a28", "#fff3dc", "#b81d4d", "#e59a28", "#d81e5b"].map(
            (color, idx) => (
              <span
                key={idx}
                style={{ backgroundColor: color }}
                className={cn(
                  "rounded-full border border-[#c6963a]/50 shadow-xs",
                  idx === 2 || idx === 3 ? "h-5 w-5" : "h-3.5 w-3.5"
                )}
              />
            )
          )}
        </div>
      )}

      {/* Main Card Surface */}
      <div
        className={cn(
          "relative overflow-hidden px-4 py-3.5 sm:px-5 sm:py-4",
          styleVariant === "antique-gold-card" &&
            "rounded-2xl border-2 border-[#c6963a] bg-gradient-to-b from-[#fffdf8] via-[#fcf4e4] to-[#f6e6c8] shadow-[0_16px_38px_-14px_rgba(127,16,48,0.28),inset_0_0_0_4px_rgba(255,252,247,0.85),inset_0_0_0_5px_rgba(198,150,58,0.45)]",
          styleVariant === "rajasthani-scroll" &&
            "rounded-lg border-x-[6px] border-[#b81d4d] bg-[#fffaf0] shadow-[0_14px_30px_-12px_rgba(127,16,48,0.28),inset_0_0_0_2px_rgba(198,150,58,0.55)]",
          isPerformance &&
            "rounded-2xl border-2 border-[#d4a94e] bg-gradient-to-br from-[#fffdf8] via-[#fbf1de] to-[#f5e3c3] shadow-[0_16px_40px_-12px_rgba(140,18,56,0.3),0_0_22px_rgba(232,203,131,0.38)]",
          isBanner &&
            "rounded-b-2xl border-2 border-[#c6963a] bg-gradient-to-b from-[#fffaf1] via-[#fdf3e0] to-[#f8e7c9] shadow-[0_16px_36px_-14px_rgba(54,9,24,0.34)]",
          styleVariant === "peacock-scroll" &&
            "rounded-xl border-x-[5px] border-[#176a52] bg-gradient-to-b from-[#fffdf7] via-[#f7f4e4] to-[#efe8ca] shadow-[0_14px_32px_-12px_rgba(23,106,82,0.28),inset_0_0_0_2px_rgba(198,150,58,0.5)]",
          isTray &&
            "rounded-[28px] border-[3px] border-[#d4a94e] bg-gradient-to-b from-[#fffef8] via-[#fef6df] to-[#fae7b5] shadow-[0_18px_36px_-12px_rgba(167,114,27,0.36),inset_0_0_0_3px_rgba(255,255,255,0.75)]",
          isIlluminated &&
            "rounded-2xl border-2 border-[#e8cb83] bg-gradient-to-b from-[#fffdf9] via-[#faf0e1] to-[#f4e2ca] shadow-[0_0_30px_rgba(232,203,131,0.55),0_16px_34px_-14px_rgba(54,9,24,0.28)]",
          isFloral &&
            "rounded-3xl border-2 border-[#d81e5b]/45 bg-gradient-to-b from-[#fffdf9] via-[#fdf3f2] to-[#f9e5e2] shadow-[0_16px_34px_-12px_rgba(184,29,77,0.26),inset_0_0_0_3px_rgba(255,250,247,0.9)]",
          styleVariant === "ceremonial-scroll" &&
            "rounded-xl border-x-[6px] border-[#8c1238] bg-gradient-to-b from-[#fffdf7] via-[#faf0dc] to-[#f4e1c1] shadow-[0_16px_34px_-12px_rgba(127,16,48,0.3),inset_0_0_0_2px_rgba(198,150,58,0.5)]"
        )}
      >
        {/* Subtle Decorative Corner Filigree / Wax Seal */}
        {styleVariant === "antique-gold-card" && (
          <div
            aria-hidden="true"
            className="mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#fae095] bg-[#8c1238] text-[9px] font-bold tracking-wider text-[#fae095] shadow-xs"
          >
            J&amp;A
          </div>
        )}

        {/* Date & Timing Badges */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#c6963a]/45 bg-[#f8efe2] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#7f1030] uppercase sm:text-[11px]">
            <Calendar className="h-3 w-3 text-[#c6963a]" />
            {event.date}
            {event.timeOfDay ? ` • ${event.timeOfDay}` : ""}
          </span>

          <span className="inline-flex items-center gap-1 rounded-full border border-[#8c1238]/25 bg-[#8c1238]/8 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#8c1238] uppercase sm:text-[11px]">
            <Clock className="h-3 w-3" />
            Timing: {event.timing}
          </span>
        </div>

        {/* Event Title */}
        <h4 className="mt-2.5 font-serif text-xl font-semibold tracking-tight text-[#360918] sm:text-2xl">
          {event.title}
        </h4>

        {/* Description */}
        <p className="mt-1 text-xs leading-relaxed text-[#5c2a37] sm:text-[13px]">
          {event.subtitle}
        </p>

        {/* Rituals Included Pills (e.g. Wedding: Baraat, Jai Mala, Pheras) */}
        {event.ritualsIncluded && event.ritualsIncluded.length > 0 ? (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {event.ritualsIncluded.map((ritual) => (
              <span
                key={ritual}
                className="rounded-md border border-[#c6963a]/45 bg-[#fffaf0] px-2 py-0.5 text-[11px] font-medium text-[#7f1030]"
              >
                {ritual}
              </span>
            ))}
          </div>
        ) : null}

        {/* Venue Line */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-[#c6963a]/30 pt-2 text-[11px] font-medium text-[#653543] sm:text-xs">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9b1641]" />
          <span>{event.venueArea}</span>
        </div>
      </div>

      {/* Bottom Vessel Decorative Elements */}
      {isScroll && (
        <div
          aria-hidden="true"
          className="relative z-20 mx-auto -mt-2 flex h-5 w-[106%] -translate-x-[3%] items-center justify-between"
        >
          <span className="h-4 w-4 rounded-full border border-[#8e641b] bg-gradient-to-br from-[#fae4a6] to-[#a7721b] shadow-xs" />
          <div className="h-3 flex-1 rounded-full border-y border-[#8e641b]/70 bg-gradient-to-b from-[#f3d485] via-[#c6963a] to-[#8a5d17] shadow-xs" />
          <span className="h-4 w-4 rounded-full border border-[#8e641b] bg-gradient-to-br from-[#fae4a6] to-[#a7721b] shadow-xs" />
        </div>
      )}

      {isBanner && (
        <div
          aria-hidden="true"
          className="mx-auto flex w-4/5 justify-around"
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="h-2.5 w-[1.5px] bg-[#c6963a]" />
              <span className="h-2 w-2 rounded-full bg-[#e8cb83] ring-1 ring-[#9e7121]" />
            </div>
          ))}
        </div>
      )}

      {isTray && (
        <div
          aria-hidden="true"
          className="mx-auto mt-0.5 h-2 w-3/4 rounded-b-full border-x border-b border-[#b68024]/70 bg-gradient-to-r from-[#b68024] via-[#fae4a6] to-[#b68024] shadow-sm"
        />
      )}
    </article>
  );
}
