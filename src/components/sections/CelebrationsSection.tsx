"use client";

import { useEffect, useMemo, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";
import { cn } from "@/lib/utils";
import "./celebrations/celebrations.css";
import { getCelebrationChapters } from "./celebrations/celebrationData";
import { CelebrationSceneRenderer } from "./celebrations/CelebrationSceneRenderer";

gsap.registerPlugin(ScrollTrigger);

type FilterTab = "all" | "headline" | "ritual";

export function CelebrationsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const allChapters = useMemo(() => getCelebrationChapters(), []);

  const visibleChapters = useMemo(() => {
    if (activeTab === "all") return allChapters;
    return allChapters.filter((ch) => ch.event.category === activeTab);
  }, [activeTab, allChapters]);

  // Re-sync ScrollTrigger positions whenever filter tabs change visible scenes
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(id);
  }, [activeTab]);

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
            subtitle="Three days of royal festivities and sacred traditions at Shiv Vilas Resort. Scroll through all ten animated story chapters as each celebration comes alive. Final event timings and select ritual dates are marked TBC and will be updated soon."
          />
        </ScrollReveal>

        {/* Filter Tabs */}
        <ScrollReveal delayMs={80} className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter wedding celebrations"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-[#c6963a]/40 bg-[#fffcf7] p-1.5 shadow-sm"
          >
            {[
              { id: "all" as const, label: "All 10 Chapters" },
              { id: "headline" as const, label: "Main Schedule (26–28 Feb)" },
              { id: "ritual" as const, label: "Ceremonies & Rituals" },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all sm:text-sm",
                  activeTab === tab.id
                    ? "bg-royal-gradient text-[#fdf9f3] shadow-sm"
                    : "text-[#5c2031] hover:bg-[#f6eadb]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Story Chapter Quick-Jump Navigator */}
        <nav
          aria-label="Jump to celebration chapter"
          className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
        >
          {visibleChapters.map((ch) => (
            <button
              key={ch.event.id}
              type="button"
              onClick={() => handleJumpToChapter(ch.event.id)}
              className="cursor-pointer rounded-full border border-[#c6963a]/40 bg-[#fffaf0]/90 px-3 py-1 text-[11px] font-medium text-[#6c2237] transition-colors hover:border-[#8c1238] hover:bg-[#f6eadb]"
            >
              <span className="mr-1 font-semibold text-[#9e7121]">
                {ch.meta.chapterNumber}.
              </span>
              {ch.event.title}
            </button>
          ))}
        </nav>

        {/* Story Subtitle Banner */}
        <div className="mt-8 flex items-center justify-center gap-2 text-center">
          <Sparkles className="h-4 w-4 text-[#c6963a]" />
          <p className="font-[family-name:var(--font-display-royal)] text-xs tracking-[0.22em] text-[#8c1238] uppercase">
            {activeTab === "headline"
              ? "Main Wedding Itinerary • Chapters I–IV"
              : activeTab === "ritual"
                ? "Traditional Ceremonies & Rituals • Chapters V–X"
                : "An Illustrated Ten-Chapter Wedding Story"}
          </p>
        </div>

        {/* Continuous Vertical Storytelling Sequence */}
        <div className="relative mt-8 space-y-12 sm:space-y-16">
          {visibleChapters.map((chapter, idx) => (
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
