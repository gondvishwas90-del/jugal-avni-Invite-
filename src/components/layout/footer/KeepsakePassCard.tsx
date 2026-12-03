"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { CalendarHeart, CalendarPlus, ExternalLink, MapPin } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { downloadWeddingIcs } from "@/lib/calendar";

const subscribeNoop = () => () => {};
let cachedDaysUntil: number | null = null;
const getDaysSnapshot = (): number => {
  if (cachedDaysUntil === null) {
    const target = new Date(WEDDING_CONFIG.countdown.targetIso).getTime();
    cachedDaysUntil = Math.max(
      0,
      Math.ceil((target - Date.now()) / (1000 * 60 * 60 * 24))
    );
  }
  return cachedDaysUntil;
};
const getServerDaysSnapshot = (): number | null => null;

/**
 * Collector's 3D-tilting perforated Royal Keepsake Pass featuring holographic
 * brass sheen, live days-to-union badge, RSVP navigation, Google Maps link,
 * and one-click .ics calendar save.
 */
export function KeepsakePassCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
  const daysUntil = useSyncExternalStore(
    subscribeNoop,
    getDaysSnapshot,
    getServerDaysSnapshot
  );

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 11,
      sx: px * 100,
      sy: py * 100,
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
  }, []);

  return (
    <div className="[perspective:1100px]">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.active
            ? "transform 0.12s ease-out"
            : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative overflow-hidden rounded-2xl border border-[#e8cb83]/45 bg-gradient-to-br from-[#560a22]/94 via-[#340515]/97 to-[#1d020b]/99 text-center shadow-[0_28px_60px_-22px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(232,203,131,0.16)]"
      >
        {/* Dynamic brass specular sheen */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle 250px at ${tilt.sx}% ${tilt.sy}%, rgba(250, 228, 166, 0.2), transparent 68%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />

        {/* Diagonal Foil Shimmer Band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              "linear-gradient(115deg, transparent 30%, rgba(250,228,166,0.22) 48%, transparent 64%)",
          }}
        />

        {/* Hairline inner engraving border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#e8cb83]/18"
        />

        {/* Upper Royal Heritage Pass Body */}
        <div className="relative z-10 px-6 pt-6 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/35 bg-[#e8cb83]/10 px-3 py-1 font-[family-name:var(--font-display-royal)] text-[9.5px] tracking-[0.24em] text-[#f2d694] uppercase">
              <CalendarHeart className="h-3 w-3" />
              Royal Keepsake Pass
            </span>

            <span className="font-[family-name:var(--font-display-royal)] text-[9.5px] tracking-[0.22em] text-[#e8cb83]/80 uppercase">
              {daysUntil === null
                ? "Jaipur 2027"
                : daysUntil === 0
                  ? "Celebrations Live"
                  : `${daysUntil} Days to Union`}
            </span>
          </div>

          <p className="mt-4 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.34em] text-[#e8cb83]/70 uppercase">
            {WEDDING_CONFIG.couple.displayTitle}
          </p>

          <p className="mt-1 font-serif text-2xl font-semibold tracking-wide text-[#fdf9f3] sm:text-[1.75rem]">
            {WEDDING_CONFIG.hero.datesLabel}
          </p>

          <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[#f3dfd5]/85">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#e8cb83]" />
            <span>
              {WEDDING_CONFIG.venue.name}, {WEDDING_CONFIG.venue.addressLine}
            </span>
          </div>
        </div>

        {/* Perforated Royal Ticket Divider with Side Notches */}
        <div className="relative z-10 flex items-center">
          <span
            aria-hidden="true"
            className="-ml-2.5 h-5 w-5 shrink-0 rounded-full border border-[#e8cb83]/40 bg-[#23030e]"
          />
          <div className="mx-2 flex-1 border-t border-dashed border-[#e8cb83]/35" />
          <span
            aria-hidden="true"
            className="-mr-2.5 h-5 w-5 shrink-0 rounded-full border border-[#e8cb83]/40 bg-[#23030e]"
          />
        </div>

        {/* Lower Action Stub */}
        <div className="relative z-10 px-6 pt-4 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href="#rsvp"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d4a442] via-[#f2d694] to-[#c6963a] px-4 py-2 text-[10.5px] font-semibold tracking-[0.15em] text-[#2c0512] uppercase shadow-[0_8px_22px_-6px_rgba(232,203,131,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              Confirm RSVP
            </a>
            <a
              href={WEDDING_CONFIG.venue.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/45 bg-[#2a0410]/75 px-3.5 py-2 text-[10.5px] font-medium tracking-[0.12em] text-[#fae4a6] uppercase transition-colors duration-200 hover:border-[#fae4a6] hover:bg-[#49091e]"
            >
              <span>Maps</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={downloadWeddingIcs}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e8cb83]/35 bg-transparent px-3.5 py-2 text-[10.5px] font-medium tracking-[0.12em] text-[#f3dfd5]/90 uppercase transition-colors duration-200 hover:border-[#e8cb83] hover:bg-[#49091e]/65 hover:text-[#fae4a6]"
            >
              <CalendarPlus className="h-3 w-3 text-[#e8cb83]" />
              <span>Save Date</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
