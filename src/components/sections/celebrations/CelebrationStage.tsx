"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";
import type { CelebrationChapter } from "./types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export interface SceneBuildContext {
  stage: HTMLElement;
  tl: gsap.core.Timeline;
}

interface CelebrationStageProps {
  chapter: CelebrationChapter;
  buildTimeline: (ctx: SceneBuildContext) => void;
  children: React.ReactNode;
  stageHeightClass?: string;
  hideDefaultDecor?: boolean;
}

/**
 * Scroll-driven storytelling stage for a single wedding celebration.
 * - Lazy-activates heavy SVG scene rendering as the user approaches it (preserving fixed height to avoid CLS)
 * - Runs an isolated GSAP timeline triggered via ScrollTrigger
 * - Pauses secondary CSS character/petal loops when off-screen via IntersectionObserver
 * - Respects prefers-reduced-motion by snapping cleanly to the completed story frame
 */
export function CelebrationStage({
  chapter,
  buildTimeline,
  children,
  stageHeightClass = "min-h-[430px] sm:min-h-[450px] lg:min-h-[470px]",
  hideDefaultDecor = false,
}: CelebrationStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneCompleted, setSceneCompleted] = useState(false);

  // Lazy-activate scene when within 450px of viewport so all 10 scenes don't parse/animate simultaneously
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSceneReady(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    nearObserver.observe(el);
    return () => nearObserver.disconnect();
  }, []);

  // Pause secondary CSS loops when stage is outside the viewport
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const visObserver = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          stage.classList.remove("celebration-scene-paused");
        } else {
          stage.classList.add("celebration-scene-paused");
        }
      },
      { threshold: 0.04 }
    );

    visObserver.observe(stage);
    return () => visObserver.disconnect();
  }, [sceneReady]);

  // Orchestrate isolated GSAP timeline + ScrollTrigger
  useEffect(() => {
    if (!sceneReady) return;
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();
    let st: ScrollTrigger | null = null;
    let tl: gsap.core.Timeline | null = null;

    mm.add(
      {
        reduced: "(prefers-reduced-motion: reduce)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const isReduced = Boolean(context.conditions?.reduced);
        const gsapCtx = gsap.context(() => {
          tl = gsap.timeline({
            paused: true,
            onComplete: () => setSceneCompleted(true),
          });
          timelineRef.current = tl;

          buildTimeline({ stage, tl });

          if (isReduced) {
            tl.progress(1);
            setSceneCompleted(true);
            return;
          }

          st = ScrollTrigger.create({
            trigger: stage,
            start: "top 78%",
            end: "bottom 15%",
            onEnter: () => {
              if (tl && tl.progress() === 0) {
                tl.play();
              }
            },
            onEnterBack: () => {
              if (tl && tl.progress() === 0) {
                tl.play();
              }
            },
          });

          // If already scrolled into or past the trigger on mount (e.g. via anchor jump)
          if (st.isActive && tl.progress() === 0) {
            tl.play();
          }
        }, stage);

        return () => {
          st?.kill();
          tl?.kill();
          gsapCtx.revert();
        };
      }
    );

    return () => {
      timelineRef.current = null;
      mm.revert();
    };
  }, [sceneReady, buildTimeline]);

  const handleReplay = useCallback(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    setSceneCompleted(false);
    tl.restart();
  }, []);

  const { event, meta } = chapter;

  return (
    <section
      id={`celebration-${event.id}`}
      ref={containerRef}
      aria-label={`${event.title} — ${meta.chapterLabel}`}
      className="celebration-scene-root relative scroll-mt-24 overflow-hidden rounded-3xl border border-[#c6963a]/45 bg-[#fffcf7] shadow-[0_18px_46px_-20px_rgba(54,9,24,0.22)]"
    >
      {/* Chapter Header Bar */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#c6963a]/30 bg-gradient-to-r from-[#fffcf7] via-[#faf0df] to-[#fffcf7] px-4 py-3 sm:px-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              style={{ backgroundColor: meta.accentHex }}
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-[#fdf9f3]"
            >
              {meta.chapterNumber}
            </span>
            <p className="font-[family-name:var(--font-display-royal)] text-[10px] font-semibold tracking-[0.22em] text-[#8c1238] uppercase sm:text-[11px]">
              {meta.chapterLabel}
            </p>
          </div>
          <p className="mt-1 text-xs text-[#653543] sm:text-sm">
            {meta.storyLead}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          disabled={!sceneReady}
          className={cn(
            "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#c6963a]/50 bg-[#fffaf0] px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#7f1030] uppercase transition-colors hover:border-[#8c1238] hover:bg-[#f6eadb]",
            !sceneCompleted && "opacity-75"
          )}
          aria-label={`Replay ${event.title} animated story`}
        >
          <RotateCcw className="h-3 w-3" />
          <span>Replay</span>
        </button>
      </header>

      {/* Cinematic Story Stage */}
      <div
        ref={stageRef}
        className={cn(
          "relative w-full overflow-hidden",
          meta.stageBackdropClass,
          stageHeightClass
        )}
      >
        {!hideDefaultDecor && (
          <>
            {/* Subtle Heritage Arch Relief Backdrop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 180"
              preserveAspectRatio="xMidYMax slice"
              className="pointer-events-none absolute inset-x-0 bottom-4 h-36 w-full opacity-[0.13] sm:h-48"
              fill="none"
            >
              <path
                d="M0 180 L0 130 Q75 90 150 130 L150 180 M150 180 L150 130 Q225 90 300 130 L300 180 M300 180 L300 130 Q375 90 450 130 L450 180 M450 180 L450 112 Q600 42 750 112 L750 180 M750 180 L750 130 Q825 90 900 130 L900 180 M900 180 L900 130 Q975 90 1050 130 L1050 180 M1050 180 L1050 130 Q1125 90 1200 130 L1200 180"
                stroke="#9e6d1c"
                strokeWidth="1.8"
                fill="#d9b77c"
                fillOpacity="0.2"
              />
            </svg>

            {/* Ground Courtyard Perspective Floor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#dfc7a2]/65 via-[#ebd8ba]/30 to-transparent"
            />
          </>
        )}

        {sceneReady ? (
          children
        ) : (
          <div className="flex h-full min-h-[380px] items-center justify-center text-xs tracking-widest text-[#8c1238]/60 uppercase">
            Preparing {event.title} Story&hellip;
          </div>
        )}
      </div>
    </section>
  );
}
