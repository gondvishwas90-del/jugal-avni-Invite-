"use client";

import React, { useEffect, useRef, useState } from "react";
import { Shirt, Sparkles } from "lucide-react";
import type { DressCodeItem } from "@/data/wedding";

interface GlassVideoCardProps {
  item: DressCodeItem;
  videoSrc: string;
  index: number;
}

export function GlassVideoCard({ item, videoSrc, index }: GlassVideoCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const primaryTint = item.paletteSwatches[0] ?? "#8B1538";
  const accentTint = item.paletteSwatches[1] ?? "#D81B60";
  const goldTint = item.paletteSwatches[2] ?? "#C9A24D";

  // Play/pause ambient video cleanly based on visibility & reduced-motion preference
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
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((0.5 - y / 100) * 5).toFixed(2);
    const ry = ((x / 100 - 0.5) * 6).toFixed(2);

    cardRef.current.style.setProperty("--gx", `${x.toFixed(1)}%`);
    cardRef.current.style.setProperty("--gy", `${y.toFixed(1)}%`);
    cardRef.current.style.setProperty("--rx", `${rx}deg`);
    cardRef.current.style.setProperty("--ry", `${ry}deg`);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--gx", "50%");
    cardRef.current.style.setProperty("--gy", "30%");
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
          "--gy": "30%",
          "--rx": "0deg",
          "--ry": "0deg",
          transform:
            "perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry))",
        } as React.CSSProperties
      }
      className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/20 bg-[#0d101d]/75 p-6 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.28)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-white/40 hover:shadow-[0_32px_80px_-16px_rgba(0,0,0,0.92),0_0_40px_-14px_rgba(216,30,91,0.35),inset_0_1px_0_rgba(255,255,255,0.42)] sm:p-7"
    >
      {/* Layer 1: Looping Ambient Video Inside Card */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster="/images/hero-shiv-vilas.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.04] object-cover opacity-60 saturate-[1.15] transition-transform duration-700 ease-out group-hover:scale-[1.09]"
      />

      {/* Layer 2: Event-Specific Luminous Chromatic Tint (Active Theory Energy) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75 mix-blend-screen transition-opacity duration-500 group-hover:opacity-90"
        style={{
          background: `
            radial-gradient(circle at 22% 18%, ${primaryTint}88 0%, transparent 55%),
            radial-gradient(circle at 82% 84%, ${accentTint}66 0%, transparent 55%),
            radial-gradient(circle at 55% 45%, ${goldTint}33 0%, transparent 62%)
          `,
        }}
      />

      {/* Layer 3: Frosted Glassmorphism Diffusion Veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 backdrop-blur-[10px]"
        style={{
          background:
            "linear-gradient(155deg, rgba(255,255,255,0.13) 0%, rgba(15,18,34,0.48) 46%, rgba(9,10,20,0.78) 100%)",
        }}
      />

      {/* Layer 4: Interactive Specular Glass Sheen Following Cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0.45,
          background:
            "radial-gradient(280px circle at var(--gx) var(--gy), rgba(255,255,255,0.22), rgba(232,203,131,0.08) 40%, transparent 72%)",
        }}
      />

      {/* Layer 5: Crisp Inner Glass Bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-[23px] border border-white/10"
      />

      {/* Foreground Glass Content */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#fae6b0] uppercase backdrop-blur-md">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: goldTint,
                boxShadow: `0 0 10px ${goldTint}`,
              }}
              aria-hidden="true"
            />
            {item.dateLabel}
          </span>

          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/90 shadow-inner backdrop-blur-md">
            <Shirt className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-5 font-[family-name:var(--font-display-royal)] text-[10px] tracking-[0.34em] text-white/60 uppercase">
          Chapter 0{index + 1} · Attire Brief
        </p>

        <h3 className="mt-1.5 font-serif text-2xl leading-tight font-semibold tracking-wide text-white drop-shadow-[0_2px_18px_rgba(255,255,255,0.35)] sm:text-[1.7rem]">
          {item.eventTitle}
        </h3>

        {/* Frosted Inner Spec Capsule */}
        <div className="mt-5 space-y-2.5 rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium tracking-[0.14em] text-white/70 uppercase">
              Attire
            </span>
            <span className="rounded-full border border-white/20 bg-white/12 px-3 py-0.5 font-semibold text-white">
              {item.attire}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium tracking-[0.14em] text-white/70 uppercase">
              Palette
            </span>
            <span className="rounded-full border border-[#e8cb83]/35 bg-[#e8cb83]/15 px-3 py-0.5 font-semibold text-[#fae5aa]">
              {item.palette}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-white/80 sm:text-sm">
          {item.notes}
        </p>
      </div>

      {/* Bottom Glass Swatch Bar */}
      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/15 pt-4">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-white/80 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#e8cb83]" />
          Palette Preview
        </span>

        <div className="flex items-center gap-2" aria-hidden="true">
          {item.paletteSwatches.map((color) => (
            <span
              key={color}
              style={{
                backgroundColor: color,
                boxShadow: `0 0 12px ${color}aa`,
              }}
              className="h-4 w-4 rounded-full border border-white/50"
            />
          ))}
        </div>
      </div>
    </article>
  );
}
