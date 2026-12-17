"use client";

import React, { useEffect, useRef, useState } from "react";
import { Shirt, Sparkles } from "lucide-react";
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

export function GlassVideoCard({ item, media, index }: GlassVideoCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);

  const goldTint = item.paletteSwatches[2] ?? "#C9A24D";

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
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [media.videoSrc]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !cardRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      const rx = ((0.5 - y / 100) * 3.5).toFixed(2);
      const ry = ((x / 100 - 0.5) * 4.5).toFixed(2);

      el.style.setProperty("--gx", `${x.toFixed(1)}%`);
      el.style.setProperty("--gy", `${y.toFixed(1)}%`);
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--gx", "50%");
    cardRef.current.style.setProperty("--gy", "28%");
    cardRef.current.style.setProperty("--rx", "0deg");
    cardRef.current.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={cardRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--gx": "50%",
          "--gy": "28%",
          "--rx": "0deg",
          "--ry": "0deg",
          transform:
            "perspective(1200px) rotateX(var(--rx)) rotateY(var(--ry)) translateZ(0)",
        } as React.CSSProperties
      }
      className="group relative flex h-full min-h-[460px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#c6963a]/55 bg-[#1b030c] p-5 [contain:layout_paint] shadow-[0_26px_60px_-20px_rgba(54,9,24,0.42),inset_0_1px_0_rgba(255,248,225,0.45)] transition-[border-color,box-shadow] duration-300 ease-out hover:border-[#e8cb83] hover:shadow-[0_32px_72px_-18px_rgba(54,9,24,0.55),0_0_28px_-10px_rgba(198,150,58,0.45),inset_0_1px_0_rgba(255,250,235,0.65)] sm:p-6"
    >
      {/* Layer 1: Full-Clarity Ceremony Video (Hardware-Composited, No Hover Scale Jank) */}
      <video
        ref={videoRef}
        src={media.videoSrc}
        poster={media.posterSrc}
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_22%] [transform:translateZ(0)]"
      />

      {/* Layer 2: Light Subtle Edge Scrim Only (Keeps Full Video Visible End-to-End) */}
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

      {/* Layer 3: Pointer-Tracking Specular Glass Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 0.9 : 0.25,
          background:
            "radial-gradient(280px circle at var(--gx) var(--gy), rgba(255,244,214,0.24), rgba(232,203,131,0.06) 42%, transparent 72%)",
        }}
      />

      {/* Layer 4: Inner Hairline Champagne-Gold Glass Bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8px] rounded-[18px] border border-[#e8cb83]/30"
      />

      {/* Top Glass Header Bar (Translucent Without Nested Blur Pass) */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e8cb83]/50 bg-[#1c040e]/45 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#fae6b0] uppercase [text-shadow:0_1px_4px_rgba(0,0,0,0.65)]">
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

        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e8cb83]/50 bg-[#1c040e]/45 text-[#fae6b0] shadow-inner">
          <Shirt className="h-4 w-4" />
        </span>
      </div>

      {/* Bottom Sheer Frosted Glass Panel (Single Blur Pass + High Transparency So Full Video Shows Through) */}
      <div className="relative z-10 mt-40 rounded-2xl border border-white/25 bg-[#1a040d]/22 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-[10px] sm:mt-44 sm:p-5">
        <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.3em] text-[#fae5aa] uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.85)]">
          Chapter 0{index + 1} · Attire Guide
        </p>

        <h3 className="mt-1 font-serif text-2xl leading-snug font-semibold text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
          {item.eventTitle}
        </h3>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/20 bg-black/18 px-3 py-2">
            <span className="block text-[10px] font-medium tracking-[0.16em] text-white/80 uppercase [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
              Attire
            </span>
            <span className="mt-0.5 block text-xs font-semibold text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
              {item.attire}
            </span>
          </div>
          <div className="rounded-xl border border-[#e8cb83]/35 bg-black/18 px-3 py-2">
            <span className="block text-[10px] font-medium tracking-[0.16em] text-white/80 uppercase [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
              Palette
            </span>
            <span className="mt-0.5 block text-xs font-semibold text-[#fae5aa] [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
              {item.palette}
            </span>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-white/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.85)] sm:text-[13px]">
          {item.notes}
        </p>

        <div className="mt-3.5 flex items-center justify-between border-t border-white/20 pt-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[#fae6b0] uppercase [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
            <Sparkles className="h-3.5 w-3.5 text-[#e8cb83]" />
            Palette Preview
          </span>

          <div className="flex items-center gap-2" aria-hidden="true">
            {item.paletteSwatches.map((color) => (
              <span
                key={color}
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 10px ${color}99`,
                }}
                className="h-4 w-4 rounded-full border border-white/60"
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
