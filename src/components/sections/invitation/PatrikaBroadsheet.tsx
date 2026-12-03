"use client";

import { useState } from "react";
import { ArrowDownRight, CalendarPlus, Check, RotateCcw } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import { RoyalDivider } from "@/components/ornaments/RoyalDivider";
import {
  GaneshaLineCrest,
  PaperTextureOverlay,
} from "@/components/ornaments/PalaceIllustrations";
import { downloadWeddingIcs } from "@/lib/calendar";

interface PatrikaBroadsheetProps {
  isOpen: boolean;
  onReplay: () => void;
}

/**
 * Museum-grade deckle-ivory cotton-rag broadsheet revealed inside the Jharokha alcove.
 * Features SVG gold-ink Ganesha crest, editorial couple spread, foil-sheen plaque, and keepsake actions.
 */
export function PatrikaBroadsheet({
  isOpen,
  onReplay,
}: PatrikaBroadsheetProps) {
  const { couple, invitation } = WEDDING_CONFIG;
  const [calendarSaved, setCalendarSaved] = useState(false);

  const handleSaveCalendar = () => {
    downloadWeddingIcs();
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 3000);
  };

  const handleGoToRsvp = () => {
    const rsvpEl = document.getElementById("rsvp");
    if (rsvpEl) {
      rsvpEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      data-patrika-inner
      aria-hidden={!isOpen}
      className="bg-cotton-paper relative z-10 flex min-h-[620px] flex-col items-center justify-between overflow-hidden rounded-t-[325px] rounded-b-[21px] px-6 py-12 text-center sm:min-h-[700px] sm:px-12 sm:py-16"
    >
      <PaperTextureOverlay className="opacity-22" />

      {/* Engraved double antique-gold hairline border matching arch curvature */}
      <div className="pointer-events-none absolute inset-3 rounded-t-[313px] rounded-b-2xl border border-[#c6963a]/55 sm:inset-4 sm:rounded-t-[309px]" />
      <div className="pointer-events-none absolute inset-5 rounded-t-[305px] rounded-b-xl border border-[#8c1238]/16 sm:inset-6 sm:rounded-t-[301px]" />

      {/* Bottom corner filigree */}
      <RoyalCornerOrnament
        flipY
        className="absolute bottom-4 left-4 h-9 w-9 opacity-70 sm:bottom-6 sm:left-6 sm:h-10 sm:w-10"
      />
      <RoyalCornerOrnament
        flipX
        flipY
        className="absolute right-4 bottom-4 h-9 w-9 opacity-70 sm:right-6 sm:bottom-6 sm:h-10 sm:w-10"
      />

      {/* Sacred Invocation & Ganesha Crest */}
      <div className="relative z-10 flex flex-col items-center pt-5 sm:pt-7">
        <div data-patrika-crest>
          <GaneshaLineCrest className="h-14 w-14 sm:h-16 sm:w-16" />
        </div>

        <p
          data-patrika-stagger
          className="mt-2 font-serif text-sm font-semibold tracking-[0.14em] text-[#9b1641] sm:text-base"
        >
          ॥ श्री गणेशाय नमः ॥
        </p>

        <p
          data-patrika-stagger
          className="mt-0.5 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.34em] text-[#8f641b] uppercase sm:text-xs"
        >
          {invitation.sacredInvocation}
        </p>

        <p
          data-patrika-stagger
          className="mt-5 font-serif text-lg font-semibold tracking-wide text-[#5c2031] sm:text-xl"
        >
          {invitation.host}
        </p>

        <p
          data-patrika-stagger
          className="mt-2 max-w-md text-xs leading-relaxed text-[#6b3946] sm:text-sm"
        >
          {invitation.blessingNote}
        </p>
      </div>

      {/* Editorial Couple Union Spread */}
      <div className="relative z-10 my-6 w-full max-w-xl">
        <div data-patrika-stagger>
          <RoyalDivider className="mb-6" />
        </div>

        <div
          data-patrika-stagger
          className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[1fr_auto_1fr] sm:gap-6"
        >
          {/* Groom */}
          <div className="space-y-1 sm:text-right">
            <span className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.28em] text-[#9b6e1d] uppercase">
              The Groom
            </span>
            <h3 className="font-serif text-3xl font-semibold tracking-tight text-[#7f1030] sm:text-[2.15rem]">
              {couple.groomFull}
            </h3>
            <p className="text-xs leading-relaxed text-[#6b3946]">
              Son of{" "}
              <span className="font-medium text-[#360918]">
                {couple.groomParents}
              </span>
            </p>
          </div>

          {/* Center Ornate Ampersand Seal */}
          <div className="flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c6963a]/65 bg-[#fffcf7] font-calligraphy text-2xl text-[#9b1641] shadow-[0_6px_18px_rgba(142,100,27,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-14 sm:w-14 sm:text-3xl">
              &amp;
            </span>
          </div>

          {/* Bride */}
          <div className="space-y-1 sm:text-left">
            <span className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.28em] text-[#9b6e1d] uppercase">
              The Bride
            </span>
            <h3 className="font-serif text-3xl font-semibold tracking-tight text-[#7f1030] sm:text-[2.15rem]">
              {couple.brideFull}
            </h3>
            <p className="text-xs leading-relaxed text-[#6b3946]">
              Daughter of{" "}
              <span className="font-medium text-[#360918]">
                {couple.brideParents}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Royal Venue Plaque & Keepsake Actions */}
      <div className="relative z-10 w-full max-w-lg space-y-5">
        <div
          data-patrika-stagger
          className="relative overflow-hidden rounded-2xl border border-[#c6963a]/55 bg-gradient-to-r from-[#8c1238]/[0.05] via-[#fffcf6]/90 to-[#8c1238]/[0.05] px-6 py-4 shadow-[0_10px_28px_-16px_rgba(54,9,24,0.22),inset_0_1px_0_rgba(255,255,255,0.85)]"
        >
          {/* Subtle luxury gold-foil light sweep */}
          <span
            aria-hidden="true"
            className="animate-foil-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#f7e2a8]/35 to-transparent"
          />

          <p className="relative font-calligraphy text-2xl text-[#8c1238] sm:text-3xl">
            {invitation.heading}
          </p>
          <p className="relative mt-1 font-[family-name:var(--font-display-royal)] text-[10.5px] font-semibold tracking-[0.22em] text-[#5c2031] uppercase sm:text-xs">
            {invitation.datesLine} &bull; {invitation.venueLine}
          </p>
        </div>

        <div
          data-patrika-stagger
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          <button
            type="button"
            onClick={handleSaveCalendar}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#8c1238]/35 bg-[#8c1238] px-4 py-2 text-xs font-medium tracking-wide text-[#fdf9f3] shadow-sm transition-all hover:bg-[#700d2c]"
          >
            {calendarSaved ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#f2d694]" />
                <span>Calendar Saved</span>
              </>
            ) : (
              <>
                <CalendarPlus className="h-3.5 w-3.5 text-[#f2d694]" />
                <span>Add to Calendar</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleGoToRsvp}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c6963a]/60 bg-[#fffcf7] px-4 py-2 text-xs font-medium tracking-wide text-[#7f1030] transition-colors hover:bg-[#f6eadb]"
          >
            <span>Proceed to RSVP</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c6963a]/40 bg-transparent px-3.5 py-2 text-xs font-medium text-[#6b3946] transition-colors hover:border-[#c6963a] hover:text-[#360918]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Close &amp; Replay</span>
          </button>
        </div>
      </div>
    </div>
  );
}
