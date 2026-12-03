"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";

interface TimeLeft {
  completed: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetTimestamp: number): TimeLeft {
  const diff = targetTimestamp - Date.now();
  if (diff <= 0) {
    return { completed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { completed: false, days, hours, minutes, seconds };
}

export function CountdownSection() {
  const targetTimestamp = new Date(WEDDING_CONFIG.countdown.targetIso).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft(targetTimestamp));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hours", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Minutes", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Seconds", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <section
      id="countdown"
      className="bg-royal-gradient-deep relative overflow-hidden px-4 py-20 text-[#fdf9f3] sm:px-6 sm:py-24 lg:px-8"
    >
      <MandalaPattern className="absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 opacity-10" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeader
            light
            eyebrow="Counting Down To"
            title={WEDDING_CONFIG.countdown.targetLabel}
            subtitle="Every moment brings us closer to welcoming you beneath the royal domes of Jaipur."
          />
        </ScrollReveal>

        <ScrollReveal delayMs={140} className="mt-12">
          {timeLeft?.completed ? (
            <div className="mx-auto max-w-xl rounded-3xl border border-[#e8cb83]/60 bg-[#360918]/75 px-8 py-12 text-center shadow-2xl backdrop-blur-md">
              <Sparkles className="mx-auto h-9 w-9 text-[#f2d694]" />
              <p className="mt-4 font-serif text-3xl font-semibold text-[#fdf9f3] sm:text-5xl">
                {WEDDING_CONFIG.countdown.completedMessage}
              </p>
            </div>
          ) : (
            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="relative overflow-hidden rounded-t-[80px] rounded-b-2xl border border-[#e8cb83]/55 bg-gradient-to-b from-[#5d0c26]/85 to-[#310513]/95 px-4 py-8 text-center shadow-[0_20px_40px_rgba(0,0,0,0.3)] backdrop-blur-sm"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-t-[72px] rounded-b-xl border border-[#e8cb83]/25"
                  />
                  <span className="relative block font-serif text-4xl font-semibold tracking-tight text-[#f7e2a8] tabular-nums sm:text-5xl md:text-6xl">
                    {unit.value}
                  </span>
                  <span className="relative mt-2 block font-[family-name:var(--font-display-royal)] text-[11px] tracking-[0.26em] text-[#f4d7de] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
