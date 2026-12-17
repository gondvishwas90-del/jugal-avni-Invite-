"use client";

import React, { useEffect, useRef } from "react";
import { Shirt, Sparkles } from "lucide-react";
import type { DressCodeItem } from "@/data/wedding";
import { useDressCurtainOpen } from "./DressCodeCurtainStage";

export interface DressCardMedia {
  videoSrc: string;
  posterSrc: string;
  overlayTint: string;
}

interface GlassVideoCardProps {
  item: DressCodeItem;
  media: DressCardMedia;
  index: number;
}

export function GlassVideoCard({ item, media, index }: GlassVideoCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const curtainsOpen = useDressCurtainOpen();

  const goldTint = item.paletteSwatches[2] ?? "#C9A24D";

  useEffect(() => {
    const el = cardRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !curtainsOpen) {
      if (!video.paused) video.pause();
      return;
    }

    const startPlay = () => {
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
    };
  }, [media.videoSrc, curtainsOpen]);

  return (
    <article
      ref={cardRef}
      className="relative flex h-full min-h-[460px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#c6963a]/55 bg-[#1b030c] p-5 [contain:layout_paint] shadow-[0_26px_60px_-20px_rgba(54,9,24,0.42),inset_0_1px_0_rgba(255,248,225,0.45)] sm:p-6"
    >
      {/* Layer 1: Hardware-Promoted Ceremony Video */}
      <video
        ref={videoRef}
        src={media.videoSrc}
        poster={media.posterSrc}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_26%] [transform:translate3d(0,0,0)] will-change-transform"
      />

      {/* Layer 2: Subtle Edge Scrim Only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, rgba(20,4,10,0.22) 0%, transparent 28%, transparent 60%, rgba(20,4,10,0.42) 100%),
            ${media.overlayTint}
          `,
        }}
      />

      {/* Layer 3: Inner Hairline Champagne-Gold Glass Bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8px] rounded-[18px] border border-[#e8cb83]/30"
      />

      {/* Top Header Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e8cb83]/50 bg-[#1c040e]/65 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#fae6b0] uppercase [text-shadow:0_1px_4px_rgba(0,0,0,0.65)]">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: goldTint,
              boxShadow: `0 0 8px ${goldTint}`,
            }}
            aria-hidden="true"
          />
          {item.dateLabel}
        </span>

        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e8cb83]/50 bg-[#1c040e]/65 text-[#fae6b0] shadow-inner">
          <Shirt className="h-4 w-4" />
        </span>
      </div>

      {/* Bottom Silk-Glass Panel (Compositor-Safe: Zero Multi-Pass Live Video Blur Lag) */}
      <div className="relative z-10 mt-52 rounded-2xl border border-white/30 bg-gradient-to-t from-[#16030a]/82 via-[#1d050e]/68 to-[#240612]/54 px-4 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.32)] sm:mt-56 sm:px-5 sm:py-4">
        <div className="flex items-center justify-between gap-2">
          <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.26em] text-[#fae5aa] uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.85)]">
            Chapter 0{index + 1} · Attire Guide
          </p>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <Sparkles className="mr-0.5 h-3 w-3 text-[#e8cb83]" />
            {item.paletteSwatches.map((color) => (
              <span
                key={color}
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 8px ${color}aa`,
                }}
                className="h-3.5 w-3.5 rounded-full border border-white/65"
              />
            ))}
          </div>
        </div>

        <h3 className="mt-1 font-serif text-xl leading-tight font-semibold text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.9)] sm:text-2xl">
          {item.eventTitle}
        </h3>

        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-2.5 py-1 text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
            <span className="text-white/75 uppercase">Attire:</span>
            <strong className="font-semibold">{item.attire}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/40 bg-black/25 px-2.5 py-1 text-[#fae5aa] [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
            <span className="text-white/75 uppercase">Palette:</span>
            <strong className="font-semibold">{item.palette}</strong>
          </span>
        </div>

        <p className="mt-2 line-clamp-1 text-xs text-white/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.85)]">
          {item.notes}
        </p>
      </div>
    </article>
  );
}
