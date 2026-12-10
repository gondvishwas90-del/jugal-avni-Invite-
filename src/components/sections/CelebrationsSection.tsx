"use client";

import { useEffect, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";
import "./celebrations/celebrations.css";
import { getCelebrationChapters } from "./celebrations/celebrationData";
import { CelebrationSceneRenderer } from "./celebrations/CelebrationSceneRenderer";

gsap.registerPlugin(ScrollTrigger);

export function CelebrationsSection() {
  const chapters = useMemo(() => getCelebrationChapters(), []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(id);
  }, []);

  const handleJumpToChapter = (eventId: string) => {
    const target = document.getElementById(`celebration-${eventId}`);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="celebrations"
      className="bg-royal-jali relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Shubh Vivah"
            title="Wedding Celebrations"
            subtitle="Six animated chapters of ceremonies and sacred rituals at Shiv Vilas Resort. Final event timings and select ritual dates are marked TBC and will be updated soon."
          />
        </ScrollReveal>

        {/* Story Subtitle Banner */}
        <ScrollReveal delayMs={80} className="mt-8 flex items-center justify-center gap-2 text-center">
          <Sparkles className="h-4 w-4 text-[#c6963a]" />
          <p className="font-[family-name:var(--font-display-royal)] text-xs tracking-[0.22em] text-[#8c1238] uppercase">
            Ceremonies &amp; Rituals &bull; Six Chapters
          </p>
        </ScrollReveal>

        {/* Story Chapter Quick-Jump Navigator */}
        <nav
          aria-label="Jump to celebration chapter"
          className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
        >
          {chapters.map((ch) => (
            <button
              key={ch.event.id}
              type="button"
              onClick={() => handleJumpToChapter(ch.event.id)}
              className="cursor-pointer rounded-full border border-[#c6963a]/40 bg-[#fffaf0]/90 px-3 py-1.5 text-[11px] font-medium text-[#6c2237] transition-colors hover:border-[#8c1238] hover:bg-[#f6eadb]"
            >
              <span className="mr-1 font-semibold text-[#9e7121]">
                {ch.meta.chapterNumber}.
              </span>
              {ch.event.title}
            </button>
          ))}
        </nav>

        {/* Continuous Vertical Storytelling Sequence */}
        <div className="relative mt-10 space-y-12 sm:space-y-16">
          {chapters.map((chapter, idx) => (
            <div key={chapter.event.id} className="relative">
              {idx > 0 && (
                <div
                  aria-hidden="true"
                  className="mx-auto -mt-8 mb-4 flex h-8 flex-col items-center justify-center sm:-mt-10 sm:mb-6 sm:h-10"
                >
                  <span className="h-full w-[1.5px] bg-gradient-to-b from-[#c6963a]/20 via-[#c6963a]/70 to-[#c6963a]/20" />
                  <span className="h-2 w-2 -translate-y-1/2 rotate-45 border border-[#c6963a] bg-[#fffaf0]" />
                </div>
              )}

              <CelebrationSceneRenderer chapter={chapter} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
