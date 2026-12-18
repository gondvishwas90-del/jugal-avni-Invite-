"use client";

import React, { useEffect, useRef } from "react";
import type { DressCodeItem } from "@/data/wedding";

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

export function GlassVideoCard({ item, media }: GlassVideoCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      video.pause();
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
  }, [media.videoSrc]);

  return (
    <article
      ref={cardRef}
      className="group relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-[26px] border border-[#e8cb83]/60 bg-[#18030a] [contain:layout_paint] shadow-[0_28px_60px_-22px_rgba(38,6,16,0.52),inset_0_1px_0_rgba(255,248,225,0.45)]"
    >
      {/* Layer 1: Full-Bleed Hardware-Promoted Ceremony Video */}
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

      {/* Layer 2: Soft Bottom Vignette For Minimal Nameplate Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, transparent 0%, transparent 56%, rgba(16,3,8,0.55) 82%, rgba(14,2,7,0.86) 100%),
            ${media.overlayTint}
          `,
        }}
      />

      {/* Layer 3: Sculpted Double-Hairline Antique Gold Museum Bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10px] rounded-[18px] border border-[#e8cb83]/35"
      />

      {/* Minimal Luxury Bottom Nameplate (Single-Line Title + Attire Below) */}
      <div className="relative z-10 m-4 rounded-2xl border border-[#e8cb83]/35 bg-[#16030a]/62 px-4 py-3.5 shadow-[0_12px_28px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] sm:m-5 sm:px-5 sm:py-4">
        <div className="flex flex-col items-start gap-2">
          <h3 className="w-full whitespace-nowrap font-serif text-[clamp(0.98rem,2.4vw,1.25rem)] leading-tight font-semibold tracking-normal text-[#fdf9f3] [text-shadow:0_2px_10px_rgba(0,0,0,0.85)] md:text-[clamp(1.02rem,1.45vw,1.25rem)]">
            {item.eventTitle}
          </h3>

          <span className="inline-flex shrink-0 rounded-full border border-[#e8cb83]/45 bg-[#2a0612]/70 px-3 py-1 font-[family-name:var(--font-display-royal)] text-[10px] font-semibold tracking-[0.18em] text-[#fae5aa] uppercase">
            Attire · {item.attire}
          </span>
        </div>
      </div>
    </article>
  );
}
