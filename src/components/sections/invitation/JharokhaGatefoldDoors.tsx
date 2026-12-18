"use client";

import { cn } from "@/lib/utils";

interface JharokhaGatefoldDoorsProps {
  isOpen: boolean;
  onOpen: () => void;
  sacredInvocation: string;
  coupleTitle: string;
  host: string;
}

/**
 * Twin double-sided 3D Jharokha laser-cut gatefold shutters:
 * - Pearlescent blush damask filigree matching reference card
 * - Tap anywhere on the closed cover to swing shutters open directly to details
 */
export function JharokhaGatefoldDoors({
  isOpen,
  onOpen,
  sacredInvocation,
  coupleTitle,
  host,
}: JharokhaGatefoldDoorsProps) {
  return (
    <div
      data-patrika-doors
      role={isOpen ? undefined : "button"}
      tabIndex={isOpen ? -1 : 0}
      aria-label={isOpen ? undefined : "Tap to open wedding invitation"}
      aria-hidden={isOpen}
      onClick={!isOpen ? onOpen : undefined}
      onKeyDown={
        !isOpen
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen();
              }
            }
          : undefined
      }
      className={cn(
        "absolute inset-0 z-20 [transform-style:preserve-3d] focus:outline-none",
        isOpen ? "pointer-events-none" : "cursor-pointer pointer-events-auto"
      )}
    >
      {/* Dynamic cursor-tracked rose-pearl shimmer across closed cardstock shutters */}
      <div
        data-patrika-sheen
        className="pointer-events-none absolute inset-0 z-30 rounded-t-[327px] rounded-b-[23px] mix-blend-soft-light opacity-75"
        style={{
          background:
            "radial-gradient(460px circle at var(--sheen-x, 50%) var(--sheen-y, 38%), rgba(255, 245, 242, 0.72), transparent 64%)",
        }}
      />

      {/* Warm ivory parchment backdrop sitting softly behind hollow lace apertures when closed */}
      <div
        data-patrika-veil
        className="pointer-events-none absolute inset-0 rounded-t-[327px] rounded-b-[23px] bg-gradient-to-b from-[#fffaf6] via-[#fdf4f1] to-[#faf0ec]"
      />

      <div className="relative flex h-full w-full [transform-style:preserve-3d]">
        {/* LEFT DOUBLE-SIDED LASER-CUT JHAROKHA SHUTTER */}
        <div
          data-door-left
          className="relative h-full w-1/2 origin-left [transform-style:preserve-3d] will-change-transform"
        >
          {/* Front Pearlescent Blush Laser-Cut Face */}
          <div className="absolute inset-0 overflow-hidden rounded-tl-[327px] rounded-bl-[23px] [backface-visibility:hidden]">
            <img
              src="/images/invitation/blush-laser-door.webp"
              alt=""
              width={595}
              height={1344}
              draggable={false}
              className="block h-full w-full object-fill select-none drop-shadow-[2px_4px_6px_rgba(120,60,72,0.22)]"
            />
          </div>

          {/* Back Pearlescent Blush-Ivory Face (Open Cutout Silhouette — Zero Solid Outer Slab) */}
          <div className="absolute inset-0 overflow-hidden rounded-tr-[327px] rounded-br-[23px] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <img
              src="/images/invitation/blush-laser-door.webp"
              alt=""
              width={595}
              height={1344}
              draggable={false}
              className="block h-full w-full -scale-x-100 object-fill opacity-90 select-none drop-shadow-[-2px_4px_6px_rgba(120,60,72,0.18)]"
            />
          </div>
        </div>

        {/* RIGHT DOUBLE-SIDED LASER-CUT JHAROKHA SHUTTER */}
        <div
          data-door-right
          className="relative h-full w-1/2 origin-right [transform-style:preserve-3d] will-change-transform"
        >
          {/* Front Pearlescent Blush Laser-Cut Face */}
          <div className="absolute inset-0 overflow-hidden rounded-tr-[327px] rounded-br-[23px] [backface-visibility:hidden]">
            <img
              src="/images/invitation/blush-laser-door.webp"
              alt=""
              width={595}
              height={1344}
              draggable={false}
              className="block h-full w-full -scale-x-100 object-fill select-none drop-shadow-[-2px_4px_6px_rgba(120,60,72,0.22)]"
            />
          </div>

          {/* Back Pearlescent Blush-Ivory Face (Open Cutout Silhouette — Zero Solid Outer Slab) */}
          <div className="absolute inset-0 overflow-hidden rounded-tl-[327px] rounded-bl-[23px] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <img
              src="/images/invitation/blush-laser-door.webp"
              alt=""
              width={595}
              height={1344}
              draggable={false}
              className="block h-full w-full object-fill opacity-90 select-none drop-shadow-[2px_4px_6px_rgba(120,60,72,0.18)]"
            />
          </div>
        </div>
      </div>

      {/* Preserved Written Cover Copy + Subtle Tap Prompt (Zero Seal Medallion Button) */}
      <div
        data-patrika-cover-ui
        className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-between px-6 pt-16 pb-12 text-center sm:pt-22 sm:pb-16"
      >
        <div className="space-y-1.5">
          <p className="font-serif text-sm font-semibold tracking-[0.18em] text-[#5e0d25] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)] sm:text-base">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <p className="font-[family-name:var(--font-display-royal)] text-[10px] font-semibold tracking-[0.34em] text-[#8d5d16] uppercase sm:text-xs">
            {sacredInvocation}
          </p>
        </div>

        {/* White Pulsing Circular Tap-Hand Cue (Zero Text Label) */}
        <span className="relative flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14">
          <span
            className="animate-ping absolute inset-0 rounded-full border border-white/90 bg-white/45"
            style={{ animationDuration: "2s" }}
          />
          <span
            className="animate-pulse absolute -inset-2 rounded-full border border-white/80 shadow-[0_0_16px_rgba(255,255,255,0.9)]"
            style={{ animationDuration: "1.8s" }}
          />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white bg-white text-[#7a1e38] shadow-[0_8px_26px_rgba(122,30,56,0.22),0_0_0_4px_rgba(255,255,255,0.55)] transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 sm:h-6 sm:w-6"
              aria-hidden="true"
            >
              <path d="M22 14a8 8 0 0 1-8 8" />
              <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
              <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
              <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
              <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
            </svg>
          </span>
        </span>

        <div className="space-y-2">
          <p className="font-calligraphy text-3xl [word-spacing:0.12em] text-[#4a081c] drop-shadow-[0_1px_0_rgba(255,255,255,0.95)] sm:text-[2.65rem]">
            {coupleTitle}
          </p>
          <div className="mx-auto flex items-center justify-center gap-2.5">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#a87524]/70" />
            <span className="h-1 w-1 rotate-45 bg-[#a87524]/85" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#a87524]/70" />
          </div>
          <p className="font-[family-name:var(--font-display-royal)] text-[10px] font-semibold tracking-[0.28em] text-[#8d5d16] uppercase sm:text-xs">
            Hosted by {host}
          </p>
        </div>
      </div>
    </div>
  );
}
