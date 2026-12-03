"use client";

import { WEDDING_CONFIG } from "@/data/wedding";
import {
  MusicToggleButton,
  useWeddingMusic,
} from "@/components/layout/MusicProvider";
import { BackToTopSeal } from "./BackToTopSeal";
import { cn } from "@/lib/utils";

const WAVE_BARS = [
  { delay: "0s", minH: "30%", maxH: "85%" },
  { delay: "0.18s", minH: "45%", maxH: "100%" },
  { delay: "0.32s", minH: "25%", maxH: "75%" },
  { delay: "0.12s", minH: "50%", maxH: "95%" },
  { delay: "0.26s", minH: "35%", maxH: "70%" },
] as const;

/**
 * Right Bento cell featuring live animated royal soundwave bars synced
 * with MusicProvider, family hospitality note, and the magnetic BackToTopSeal.
 */
export function PalaceAmbienceCard() {
  const { isPlaying } = useWeddingMusic();

  return (
    <div className="flex h-full flex-col items-center justify-between gap-6 text-center lg:items-end lg:text-right">
      <div className="flex w-full flex-col items-center gap-3.5 lg:items-end">
        <div className="flex w-full items-center justify-between border-b border-[#e8cb83]/22 pb-3 lg:justify-end lg:gap-3">
          <p className="font-[family-name:var(--font-display-royal)] text-[11px] tracking-[0.26em] text-[#e8cb83] uppercase">
            Palace Ambience
          </p>

          {/* Animated Acoustic Equalizer */}
          <div
            aria-hidden="true"
            className="flex h-4 items-end gap-0.5"
            title={isPlaying ? "Royal instrumental playing" : "Music paused"}
          >
            {WAVE_BARS.map((bar, idx) => (
              <span
                key={idx}
                style={{
                  animationDelay: bar.delay,
                  height: isPlaying ? bar.maxH : "30%",
                }}
                className={cn(
                  "w-0.5 rounded-full bg-[#e8cb83] transition-all duration-300",
                  isPlaying
                    ? "animate-royal-equalizer opacity-100"
                    : "opacity-40"
                )}
              />
            ))}
          </div>
        </div>

        <MusicToggleButton variant="hero" />

        <p className="max-w-xs text-xs leading-relaxed text-[#f3dfd5]/78">
          {WEDDING_CONFIG.invitation.host} awaits the honour of celebrating with
          you under the Jaipur twilight.
        </p>
      </div>

      <div className="flex items-center gap-4 border-t border-[#e8cb83]/15 pt-4">
        <span className="hidden font-serif text-sm italic text-[#f2d694]/80 sm:inline">
          Return to Palace Gates
        </span>
        <BackToTopSeal />
      </div>
    </div>
  );
}
