"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";

const CHAPTER_DESCRIPTIONS: Record<string, string> = {
  hero: "Opening palace gates & wedding chronicle",
  invitation: "Sacred Ganeshaya Namah & Panchal family invite",
  couple: "Portraits & lineage of Jugal & Avni",
  countdown: "Live celestial countdown to 26 Feb 2027",
  celebrations: "Engagement, Carnival, Sangeet & Pheras",
  venue: "Shiv Vilas Resort, Kukas, Jaipur",
  rsvp: "Confirm attendance before 20 January 2027",
  "dress-code": "Royal attire & colour palettes by function",
  contact: "Family hospitality & travel coordination desk",
};

/**
 * Hairline-ruled editorial chapters index with vertical text-roll hover
 * animation and a live contextual preview caption.
 */
export function ChaptersIndex() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeCaption = hoveredId
    ? CHAPTER_DESCRIPTIONS[hoveredId]
    : "Select any chapter to revisit the royal celebration";

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-[#e8cb83]/22 pb-3">
          <span className="font-[family-name:var(--font-display-royal)] text-[11px] tracking-[0.28em] text-[#e8cb83] uppercase">
            The Chapters
          </span>
          <span className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.22em] text-[#f3dfd5]/60 uppercase">
            01 — 09
          </span>
        </div>

        <nav aria-label="Footer wedding chapters" className="mt-4">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {WEDDING_CONFIG.navigation.map((item, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(item.id)}
                    onBlur={() => setHoveredId(null)}
                    className="group flex items-center gap-2.5 border-b border-transparent py-1.5 text-sm text-[#f7e7de]/85 transition-colors hover:border-[#e8cb83]/25 hover:text-[#fae4a6]"
                  >
                    <span className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-wider text-[#e8cb83]/60 transition-colors group-hover:text-[#fae4a6]">
                      {num}
                    </span>
                    <span className="relative block h-5 overflow-hidden">
                      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="block font-serif italic text-[#fae4a6] transition-transform duration-300 ease-out group-hover:-translate-y-full"
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto h-3 w-3 -translate-x-1 text-[#e8cb83] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Live Contextual Chapter Micro-Caption */}
      <div className="mt-5 flex items-center gap-2 border-t border-[#e8cb83]/15 pt-3 text-[11px] text-[#f2d694]/75">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d81e5b]"
        />
        <span className="truncate font-serif italic tracking-wide">
          {activeCaption}
        </span>
      </div>
    </div>
  );
}
