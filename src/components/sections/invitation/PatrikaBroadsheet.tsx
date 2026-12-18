"use client";

import { WEDDING_CONFIG } from "@/data/wedding";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import {
  GaneshaLineCrest,
  PaperTextureOverlay,
} from "@/components/ornaments/PalaceIllustrations";

interface PatrikaBroadsheetProps {
  isOpen?: boolean;
}

/**
 * Museum-grade deckle-ivory cotton-rag broadsheet revealed inside the Jharokha alcove.
 * Cleanly proportioned across phone and desktop arches with balanced spacing and zero buttons.
 */
export function PatrikaBroadsheet({ isOpen = true }: PatrikaBroadsheetProps) {
  const { couple, invitation } = WEDDING_CONFIG;

  return (
    <div
      data-patrika-inner
      aria-hidden={!isOpen}
      className="bg-cotton-paper relative z-10 flex min-h-[540px] flex-col items-center justify-between gap-6 overflow-hidden rounded-t-[170px] rounded-b-[21px] px-6 pt-16 pb-10 text-center sm:min-h-[680px] sm:gap-8 sm:rounded-t-[325px] sm:px-12 sm:pt-20 sm:pb-14"
    >
      <PaperTextureOverlay className="opacity-22" />

      {/* Engraved double antique-gold hairline border matching responsive arch curvature */}
      <div className="pointer-events-none absolute inset-3 rounded-t-[160px] rounded-b-2xl border border-[#c6963a]/55 sm:inset-4 sm:rounded-t-[313px]" />
      <div className="pointer-events-none absolute inset-5 rounded-t-[152px] rounded-b-xl border border-[#8c1238]/16 sm:inset-6 sm:rounded-t-[305px]" />

      {/* Bottom corner filigree */}
      <RoyalCornerOrnament
        flipY
        className="absolute bottom-4 left-4 h-8 w-8 opacity-70 sm:bottom-6 sm:left-6 sm:h-10 sm:w-10"
      />
      <RoyalCornerOrnament
        flipX
        flipY
        className="absolute right-4 bottom-4 h-8 w-8 opacity-70 sm:right-6 sm:bottom-6 sm:h-10 sm:w-10"
      />

      {/* Sacred Invocation & Host Blessing */}
      <div className="relative z-10 flex flex-col items-center pt-2 sm:pt-4">
        <div data-patrika-crest>
          <GaneshaLineCrest className="h-12 w-12 sm:h-16 sm:w-16" />
        </div>

        <p className="mt-2 font-serif text-sm font-semibold tracking-[0.14em] text-[#9b1641] sm:text-base">
          ॥ श्री गणेशाय नमः ॥
        </p>

        <p className="mt-1 font-[family-name:var(--font-display-royal)] text-[9.5px] tracking-[0.3em] text-[#8f641b] uppercase sm:text-xs sm:tracking-[0.34em]">
          {invitation.sacredInvocation}
        </p>

        <p className="mt-4 font-serif text-lg font-semibold tracking-wide text-[#5c2031] sm:mt-5 sm:text-xl">
          {invitation.host}
        </p>

        <p className="mt-2 max-w-[17rem] text-xs leading-relaxed text-[#6b3946] sm:max-w-md sm:text-sm">
          {invitation.blessingNote}
        </p>
      </div>

      {/* Editorial Couple Union Spread */}
      <div className="relative z-10 w-full max-w-xl">
        <RoyalDivider className="mb-5 sm:mb-6" />

        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
          {/* Groom */}
          <div className="space-y-1 sm:text-right">
            <span className="font-[family-name:var(--font-display-royal)] text-[9.5px] tracking-[0.26em] text-[#9b6e1d] uppercase sm:text-[10px]">
              The Groom
            </span>
            <h3 className="font-serif text-[1.65rem] leading-tight font-semibold tracking-tight text-[#7f1030] sm:text-[2.15rem]">
              {couple.groomFull}
            </h3>
            <p className="mx-auto max-w-[15rem] text-[11.5px] leading-relaxed text-[#6b3946] sm:mx-0 sm:max-w-none sm:text-xs">
              Son of{" "}
              <span className="font-medium text-[#360918]">
                {couple.groomParents}
              </span>
            </p>
          </div>

          {/* Center Ornate Ampersand Seal */}
          <div className="my-1 flex items-center justify-center sm:my-0">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c6963a]/65 bg-[#fffcf7] font-calligraphy text-2xl text-[#9b1641] shadow-[0_6px_18px_rgba(142,100,27,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-14 sm:w-14 sm:text-3xl">
              &amp;
            </span>
          </div>

          {/* Bride */}
          <div className="space-y-1 sm:text-left">
            <span className="font-[family-name:var(--font-display-royal)] text-[9.5px] tracking-[0.26em] text-[#9b6e1d] uppercase sm:text-[10px]">
              The Bride
            </span>
            <h3 className="font-serif text-[1.65rem] leading-tight font-semibold tracking-tight text-[#7f1030] sm:text-[2.15rem]">
              {couple.brideFull}
            </h3>
            <p className="mx-auto max-w-[15rem] text-[11.5px] leading-relaxed text-[#6b3946] sm:mx-0 sm:max-w-none sm:text-xs">
              Daughter of{" "}
              <span className="font-medium text-[#360918]">
                {couple.brideParents}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Royal Venue & Auspicious Date Plaque */}
      <div className="relative z-10 w-full max-w-lg px-2 sm:px-0">
        <div className="relative overflow-hidden rounded-2xl border border-[#c6963a]/55 bg-gradient-to-r from-[#8c1238]/[0.05] via-[#fffcf6]/90 to-[#8c1238]/[0.05] px-4 py-4 shadow-[0_10px_28px_-16px_rgba(54,9,24,0.22),inset_0_1px_0_rgba(255,255,255,0.85)] sm:px-6 sm:py-5">
          {/* Subtle luxury gold-foil light sweep */}
          <span
            aria-hidden="true"
            className="animate-foil-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#f7e2a8]/35 to-transparent"
          />

          <p className="relative font-calligraphy text-[1.65rem] text-[#8c1238] sm:text-3xl">
            {invitation.heading}
          </p>
          <p className="relative mt-1.5 font-[family-name:var(--font-display-royal)] text-[10px] leading-relaxed font-semibold tracking-[0.18em] text-[#5c2031] uppercase sm:text-xs sm:tracking-[0.22em]">
            {invitation.datesLine} &bull; {invitation.venueLine}
          </p>
        </div>
      </div>
    </div>
  );
}
