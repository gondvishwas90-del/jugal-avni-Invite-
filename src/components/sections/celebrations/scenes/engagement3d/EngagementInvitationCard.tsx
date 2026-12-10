"use client";

import { Calendar, Clock, MapPin } from "lucide-react";
import { WEDDING_CONFIG, type CelebrationEvent } from "@/data/wedding";
import { cn } from "@/lib/utils";

interface EngagementInvitationCardProps {
  event: CelebrationEvent;
  className?: string;
}

/**
 * Upright ivory engagement invitation with subtle cotton-paper texture,
 * embossed fine double antique-gold border, existing J&A monogram,
 * and crisp selectable event metadata preserving all TBC values.
 */
export function EngagementInvitationCard({
  event,
  className,
}: EngagementInvitationCardProps) {
  return (
    <article
      aria-label={`${event.title} invitation details`}
      className={cn(
        "relative mx-auto w-full select-text",
        className
      )}
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-[#b98a32] bg-[#fcf6ea] px-4 py-3.5 shadow-[0_22px_48px_-14px_rgba(54,9,24,0.38),0_2px_10px_rgba(198,150,58,0.25)] sm:px-5 sm:py-4"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 50% 25%, rgba(255, 253, 248, 0.94) 0%, rgba(249, 238, 217, 0.85) 65%, rgba(238, 220, 186, 0.9) 100%),
            repeating-linear-gradient(0deg, rgba(168, 128, 62, 0.025) 0px, rgba(168, 128, 62, 0.025) 1px, transparent 1px, transparent 3px),
            repeating-linear-gradient(90deg, rgba(168, 128, 62, 0.02) 0px, rgba(168, 128, 62, 0.02) 1px, transparent 1px, transparent 4px)
          `,
        }}
      >
        {/* Fine Embossed Double Antique-Gold Inner Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-[12px] border border-[#c6963a]/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_0_0_2px_rgba(252,246,234,0.9),inset_0_0_0_3px_rgba(198,150,58,0.48)]"
        />

        <div className="relative z-10">
          {/* J&A Monogram Crest */}
          <div className="mx-auto mb-2 flex items-center justify-center gap-2">
            <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#c6963a]/80" />
            <div
              aria-label={WEDDING_CONFIG.couple.monogram}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e8cb83] bg-[#8c1238] text-[9px] font-bold tracking-wider text-[#fae095] shadow-[0_2px_6px_rgba(140,18,56,0.3)]"
            >
              J&amp;A
            </div>
            <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#c6963a]/80" />
          </div>

          {/* Date & Timing Badges */}
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#c6963a]/50 bg-[#fffaf0]/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#7f1030] uppercase sm:text-[11px]">
              <Calendar className="h-3 w-3 text-[#b98a32]" />
              {event.date}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-[#8c1238]/25 bg-[#8c1238]/8 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#8c1238] uppercase sm:text-[11px]">
              <Clock className="h-3 w-3" />
              Timing: {event.timing}
            </span>
          </div>

          {/* Event Title */}
          <h4 className="mt-2.5 text-center font-serif text-xl font-semibold tracking-tight text-[#360918] sm:text-2xl">
            {event.title}
          </h4>

          {/* Description */}
          <p className="mt-1 text-center text-xs leading-relaxed text-[#5c2a37] sm:text-[13px]">
            {event.subtitle}
          </p>

          {event.ritualsIncluded && event.ritualsIncluded.length > 0 ? (
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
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
          <div className="mt-2.5 flex items-center justify-center gap-1.5 border-t border-[#c6963a]/35 pt-2 text-[11px] font-medium text-[#653543] sm:text-xs">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9b1641]" />
            <span>{event.venueArea}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
