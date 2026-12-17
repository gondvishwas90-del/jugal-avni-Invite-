"use client";

import React, { useEffect, useRef, useState } from "react";
import { Shirt, Sparkles } from "lucide-react";
import type { DressCodeItem } from "@/data/wedding";

export interface DressCardMedia {
  videoSrc: string;
  backdropSrc: string;
  videoBlendClass: string;
  playbackRate: number;
  startTime: number;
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
  const [hovered, setHovered] = useState(false);

  const goldTint = item.paletteSwatches[2] ?? "#C9A24D";

  // Play/pause ambient video cleanly based on visibility & reduced-motion preference
  useEffect(() => {
    const el = cardRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    video.playbackRate = media.playbackRate;

    const applyStartTime = () => {
      if (media.startTime > 0 && video.duration > media.startTime) {
        video.currentTime = media.startTime;
      }
    };
    if (video.readyState >= 1) {
      applyStartTime();
    } else {
      video.addEventListener("loadedmetadata", applyStartTime, { once: true });
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      video.pause();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [media.playbackRate, media.startTime]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((0.5 - y / 100) * 4.5).toFixed(2);
    const ry = ((x / 100 - 0.5) * 5.5).toFixed(2);

    cardRef.current.style.setProperty("--gx", `${x.toFixed(1)}%`);
    cardRef.current.style.setProperty("--gy", `${y.toFixed(1)}%`);
    cardRef.current.style.setProperty("--rx", `${rx}deg`);
    cardRef.current.style.setProperty("--ry", `${ry}deg`);
  };

  const handlePointerLeave = () => {
    setHovered(false);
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
            "perspective(1200px) rotateX(var(--rx)) rotateY(var(--ry))",
        } as React.CSSProperties
      }
      className="group relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#c6963a]/55 bg-[#240410] p-5 shadow-[0_26px_60px_-20px_rgba(54,9,24,0.42),inset_0_1px_0_rgba(255,248,225,0.45)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-[#e8cb83] hover:shadow-[0_32px_72px_-18px_rgba(54,9,24,0.55),0_0_32px_-10px_rgba(198,150,58,0.45),inset_0_1px_0_rgba(255,250,235,0.65)] sm:p-6"
    >
      {/* Layer 1: Crisp Event-Specific Royal Ceremony Backdrop */}
      <img
        src={media.backdropSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        draggable={false}
      />

      {/* Layer 2: Distinct Looping Ambient Video Inside Card (Sharp, Never Muddy-Blurred) */}
      <video
        ref={videoRef}
        src={media.videoSrc}
        poster={media.backdropSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full scale-[1.04] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] ${media.videoBlendClass}`}
      />

      {/* Layer 3: Royal Crimson-Gold Depth Scrim (Leaves Upper Visual Stage Crisp, Anchors Typography Below) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, rgba(24,4,12,0.42) 0%, rgba(28,5,14,0.16) 36%, rgba(36,6,18,0.68) 68%, rgba(22,3,11,0.94) 100%),
            ${media.overlayTint}
          `,
        }}
      />

      {/* Layer 4: Active-Theory Inspired Pointer-Tracking Specular Glass Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0.4,
          background:
            "radial-gradient(300px circle at var(--gx) var(--gy), rgba(255,244,214,0.26), rgba(232,203,131,0.08) 42%, transparent 72%)",
        }}
      />

      {/* Layer 5: Inner Hairline Champagne-Gold Glass Bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8px] rounded-[18px] border border-[#e8cb83]/25"
      />

      {/* Top Glass Header Bar (Floats Cleanly Over Crisp Visual Window) */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e8cb83]/45 bg-[#260512]/55 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#fae6b0] uppercase backdrop-blur-md">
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

        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e8cb83]/45 bg-[#260512]/55 text-[#fae6b0] shadow-inner backdrop-blur-md">
          <Shirt className="h-4 w-4" />
        </span>
      </div>

      {/* Bottom Frosted Royal Glassmorphism Panel */}
      <div className="relative z-10 mt-28 rounded-2xl border border-[#e8cb83]/35 bg-[#280613]/58 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,248,225,0.22)] backdrop-blur-xl sm:mt-32">
        <p className="font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.3em] text-[#e8cb83]/90 uppercase">
          Chapter 0{index + 1} · Attire Guide
        </p>

        <h3 className="mt-1 font-serif text-2xl leading-snug font-semibold text-[#fdf9f3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
          {item.eventTitle}
        </h3>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 backdrop-blur-sm">
            <span className="block text-[10px] font-medium tracking-[0.16em] text-[#f5d8dc]/75 uppercase">
              Attire
            </span>
            <span className="mt-0.5 block text-xs font-semibold text-[#fdf9f3]">
              {item.attire}
            </span>
          </div>
          <div className="rounded-xl border border-[#e8cb83]/25 bg-black/25 px-3 py-2.5 backdrop-blur-sm">
            <span className="block text-[10px] font-medium tracking-[0.16em] text-[#f5d8dc]/75 uppercase">
              Palette
            </span>
            <span className="mt-0.5 block text-xs font-semibold text-[#fae5aa]">
              {item.palette}
            </span>
          </div>
        </div>

        <p className="mt-3.5 text-xs leading-relaxed text-[#f7e7dc]/85 sm:text-[13px]">
          {item.notes}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[#e8cb83]/25 pt-3.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[#f5dce3] uppercase">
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
                className="h-4 w-4 rounded-full border border-[#fae5aa]/70"
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
