"use client";

import { WEDDING_CONFIG } from "@/data/wedding";
import { cn } from "@/lib/utils";

interface RoyalMonogramLogoProps {
  scrolled: boolean;
}

/**
 * Refined signature royal wedding logo lockup:
 * - Sculpted minimalist antique-gold crown flourish + double hairline frame accent
 * - Calligraphic "Jugal & Avni" wordmark + tracked "Royal Vivah · 2027" caption
 * - Sits cleanly in the sky beside the top-left floral bouquet, and glides flush when scrolled
 */
export function RoyalMonogramLogo({ scrolled }: RoyalMonogramLogoProps) {
  return (
    <span className="inline-flex flex-col items-center leading-none select-none">
      {/* Subtle Top Royal Crown Ornament Line */}
      <svg
        viewBox="0 0 120 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mb-0.5 h-2.5 w-24 transition-opacity duration-150"
      >
        <path
          d="M4 9 H46 M74 9 H116"
          stroke={scrolled ? "#c6963a" : "#e8cb83"}
          strokeOpacity="0.65"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M60 1.5 L63 5.5 L60 9.5 L57 5.5 Z"
          fill={scrolled ? "#b68228" : "#fae5aa"}
        />
        <circle cx="51" cy="7.2" r="1.1" fill={scrolled ? "#c6963a" : "#e8cb83"} />
        <circle cx="69" cy="7.2" r="1.1" fill={scrolled ? "#c6963a" : "#e8cb83"} />
      </svg>

      {/* Calligraphic Couple Signature */}
      <span
        className={cn(
          "font-calligraphy whitespace-nowrap text-2xl leading-[0.95] font-normal tracking-wide transition-colors duration-150 sm:text-[1.75rem]",
          scrolled
            ? "text-[#4a0d22] drop-shadow-none"
            : "text-[#fff9ef] drop-shadow-[0_2px_12px_rgba(8,14,28,0.75)]"
        )}
      >
        <span>{WEDDING_CONFIG.couple.groomFirst}</span>
        <span
          className={cn(
            "mx-1.5 font-serif text-[0.72em] italic transition-colors duration-150",
            scrolled ? "text-[#b68228]" : "text-[#f2d694]"
          )}
        >
          &amp;
        </span>
        <span>{WEDDING_CONFIG.couple.brideFirst}</span>
      </span>

      {/* Balanced Antique-Gold Whisper Hairline Subtitle */}
      <span
        className={cn(
          "mt-1 flex items-center gap-2 whitespace-nowrap font-[family-name:var(--font-display-royal)] text-[8px] font-semibold tracking-[0.32em] uppercase transition-colors duration-150",
          scrolled ? "text-[#8e6119]" : "text-[#e8cb83]/95"
        )}
      >
        <span
          className={cn(
            "h-px w-4",
            scrolled ? "bg-[#c6963a]/60" : "bg-[#e8cb83]/60"
          )}
        />
        <span>Royal Vivah · 2027</span>
        <span
          className={cn(
            "h-px w-4",
            scrolled ? "bg-[#c6963a]/60" : "bg-[#e8cb83]/60"
          )}
        />
      </span>
    </span>
  );
}
