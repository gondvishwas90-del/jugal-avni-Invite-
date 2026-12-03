"use client";

import { useCallback, useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface RoyalSealTriggerProps {
  monogram: string;
  isOpen: boolean;
  onUnseal: () => void;
}

const HOLD_DURATION_MS = 650;
const PROGRESS_RADIUS = 98;
const CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS;

/**
 * Interactive magnetic antique-brass & crimson-enamel royal signet seal.
 * Elevated in 3D Z-space over the Jharokha doors for reliable hit-testing,
 * with balanced 360-degree orbital typography and instant tap or hold-to-unseal.
 */
export function RoyalSealTrigger({
  monogram,
  isOpen,
  onUnseal,
}: RoyalSealTriggerProps) {
  const orbitPathId = useId();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const holdRafRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);
  const isPressingRef = useRef<boolean>(false);
  const handledPressRef = useRef<boolean>(false);
  const quickMoveXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickMoveYRef = useRef<gsap.QuickToFunc | null>(null);

  const stopHoldTimer = useCallback(() => {
    if (holdRafRef.current !== null) {
      cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
    if (progressCircleRef.current) {
      progressCircleRef.current.style.strokeDashoffset = `${CIRCUMFERENCE}`;
    }
  }, []);

  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    quickMoveXRef.current = gsap.quickTo(btn, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    quickMoveYRef.current = gsap.quickTo(btn, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    return () => {
      quickMoveXRef.current = null;
      quickMoveYRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      isPressingRef.current = false;
      stopHoldTimer();
      quickMoveXRef.current?.(0);
      quickMoveYRef.current?.(0);
    }
  }, [isOpen, stopHoldTimer]);

  useEffect(() => {
    return () => {
      if (holdRafRef.current !== null) {
        cancelAnimationFrame(holdRafRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (isOpen || isPressingRef.current || e.pointerType === "touch") return;
      const rect = e.currentTarget.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      quickMoveXRef.current?.(dx * 0.12);
      quickMoveYRef.current?.(dy * 0.12);
    },
    [isOpen]
  );

  const handlePointerLeave = useCallback(() => {
    isPressingRef.current = false;
    quickMoveXRef.current?.(0);
    quickMoveYRef.current?.(0);
    stopHoldTimer();
  }, [stopHoldTimer]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (isOpen || e.button > 0) return;
      isPressingRef.current = true;
      handledPressRef.current = false;
      holdStartRef.current = performance.now();

      // Center the magnetic offset during press so pointerup/click stays locked
      quickMoveXRef.current?.(0);
      quickMoveYRef.current?.(0);

      const tick = (now: number) => {
        const elapsed = now - holdStartRef.current;
        const progress = Math.min(1, elapsed / HOLD_DURATION_MS);

        if (progressCircleRef.current) {
          progressCircleRef.current.style.strokeDashoffset = `${
            CIRCUMFERENCE * (1 - progress)
          }`;
        }

        if (progress >= 1) {
          isPressingRef.current = false;
          handledPressRef.current = true;
          stopHoldTimer();
          onUnseal();
          return;
        }

        holdRafRef.current = requestAnimationFrame(tick);
      };

      holdRafRef.current = requestAnimationFrame(tick);
    },
    [isOpen, onUnseal, stopHoldTimer]
  );

  const handlePointerUp = useCallback(() => {
    const wasPressing = isPressingRef.current;
    isPressingRef.current = false;
    stopHoldTimer();

    if (isOpen || !wasPressing || handledPressRef.current) return;
    handledPressRef.current = true;
    onUnseal();
  }, [isOpen, onUnseal, stopHoldTimer]);

  const handleClick = useCallback(() => {
    if (isOpen) return;
    isPressingRef.current = false;
    stopHoldTimer();
    if (handledPressRef.current) {
      handledPressRef.current = false;
      return;
    }
    onUnseal();
  }, [isOpen, onUnseal, stopHoldTimer]);

  return (
    <div className="relative flex items-center justify-center [transform:translateZ(20px)]">
      {/* Warm Ambient Signet Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full opacity-80 blur-2xl transition-all duration-500 sm:h-64 sm:w-64"
        style={{
          background:
            "radial-gradient(circle, rgba(247, 224, 158, 0.44) 0%, rgba(198, 150, 58, 0.16) 45%, transparent 72%)",
        }}
      />

      <button
        ref={buttonRef}
        type="button"
        aria-label="Unseal the Royal Wedding Invitation"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerLeave}
        onClick={handleClick}
        className={cn(
          "group relative flex h-48 w-48 cursor-pointer select-none items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6e2a5] focus-visible:ring-offset-4 focus-visible:ring-offset-[#560820] sm:h-56 sm:w-56",
          "transition-transform duration-300"
        )}
      >
        {/* Balanced 360-degree Rotating Orbital Typography Ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="animate-mandala-slow pointer-events-none absolute inset-0 h-full w-full"
          style={{ animationDuration: "32s" }}
        >
          <defs>
            <path
              id={orbitPathId}
              d="M 110,110 m -83,0 a 83,83 0 1,1 166,0 a 83,83 0 1,1 -166,0"
            />
          </defs>
          <text
            fill="#f7e2a8"
            fillOpacity="0.92"
            fontSize="7.6"
            fontWeight="600"
            letterSpacing="3.1px"
            className="font-[family-name:var(--font-display-royal)] uppercase"
          >
            <textPath href={`#${orbitPathId}`} startOffset="25%" textAnchor="middle">
              TAP OR HOLD TO UNSEAL
            </textPath>
          </text>
          <text
            fill="#f7e2a8"
            fillOpacity="0.92"
            fontSize="7.6"
            fontWeight="600"
            letterSpacing="3.1px"
            className="font-[family-name:var(--font-display-royal)] uppercase"
          >
            <textPath href={`#${orbitPathId}`} startOffset="75%" textAnchor="middle">
              SHUBH VIVAH · 2027
            </textPath>
          </text>
          <circle cx="27" cy="110" r="1.7" fill="#f7e2a8" fillOpacity="0.85" />
          <circle cx="193" cy="110" r="1.7" fill="#f7e2a8" fillOpacity="0.85" />
        </svg>

        {/* Separated Outer Liquid-Gold Charge Ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="110"
            cy="110"
            r={PROGRESS_RADIUS}
            fill="none"
            stroke="#f5dc9a"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <circle
            ref={progressCircleRef}
            cx="110"
            cy="110"
            r={PROGRESS_RADIUS}
            fill="none"
            stroke="#fff0b8"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
          />
        </svg>

        {/* Minted Coin-Edge Brass Bezel */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none relative flex h-[138px] w-[138px] items-center justify-center rounded-full p-[3px] shadow-[0_18px_46px_rgba(18,2,7,0.72),0_0_0_1px_rgba(248,226,166,0.35)] transition-transform duration-300 sm:h-[154px] sm:w-[154px]",
            "group-hover:scale-[1.04] group-hover:shadow-[0_22px_58px_rgba(242,214,148,0.42)] group-active:scale-[0.96]"
          )}
          style={{
            background:
              "repeating-conic-gradient(from 0deg, #fae5ab 0deg 3deg, #986b1d 3deg 6deg)",
          }}
        >
          {/* Sculpted Antique-Gold Signet Face */}
          <span
            className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border border-[#fff3cb]/70 shadow-[inset_0_2px_8px_rgba(255,250,230,0.85),inset_0_-6px_14px_rgba(88,52,8,0.65)]"
            style={{
              background:
                "radial-gradient(circle at 32% 24%, #fff4cf 0%, #eac36a 34%, #bd882c 74%, #764d0f 100%)",
            }}
          >
            {/* Subtle Engraved Concentric Signet Rings */}
            <span className="pointer-events-none absolute inset-2 rounded-full border border-[#49071b]/28" />
            <span className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-[#49071b]/35" />

            {/* Subtle Specular Sweep on Hover */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            <span className="relative z-10 font-[family-name:var(--font-display-royal)] text-[8.5px] font-semibold tracking-[0.28em] text-[#45071b]/90 uppercase sm:text-[9px]">
              Royal Seal
            </span>

            <span className="relative z-10 mt-0.5 font-serif text-2xl font-bold tracking-wider text-[#330413] drop-shadow-[0_1px_0_rgba(255,244,205,0.65)] sm:text-[1.95rem]">
              {monogram}
            </span>

            <span className="relative z-10 mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#45071b]/20 bg-[#3a0515]/12 px-2.5 py-0.5 font-[family-name:var(--font-display-royal)] text-[8.5px] font-bold tracking-[0.2em] text-[#330413] uppercase">
              <span className="h-1 w-1 rotate-45 bg-[#5a0a22]" />
              Unseal
              <span className="h-1 w-1 rotate-45 bg-[#5a0a22]" />
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
