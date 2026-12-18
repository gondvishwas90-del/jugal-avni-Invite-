"use client";

interface JharokhaGatefoldDoorsProps {
  sacredInvocation: string;
  coupleTitle: string;
  host: string;
}

/**
 * Twin double-sided 3D Jharokha laser-cut gatefold shutters:
 * - Pearlescent blush damask filigree matching reference card
 * - Responsive arch curvature mirroring PatrikaBroadsheet across phone & desktop
 * - Opens smoothly via ScrollTrigger when arriving at #invitation
 */
export function JharokhaGatefoldDoors({
  sacredInvocation,
  coupleTitle,
  host,
}: JharokhaGatefoldDoorsProps) {
  return (
    <div
      data-patrika-doors
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 [transform-style:preserve-3d]"
    >
      {/* Dynamic cursor-tracked rose-pearl shimmer across closed cardstock shutters */}
      <div
        data-patrika-sheen
        className="pointer-events-none absolute inset-0 z-30 rounded-t-[170px] rounded-b-[23px] opacity-75 mix-blend-soft-light sm:rounded-t-[327px]"
        style={{
          background:
            "radial-gradient(460px circle at var(--sheen-x, 50%) var(--sheen-y, 38%), rgba(255, 245, 242, 0.72), transparent 64%)",
        }}
      />

      {/* Warm ivory parchment backdrop sitting softly behind hollow lace apertures while closed */}
      <div
        data-patrika-veil
        className="pointer-events-none absolute inset-0 rounded-t-[170px] rounded-b-[23px] bg-gradient-to-b from-[#fffaf6] via-[#fdf4f1] to-[#faf0ec] sm:rounded-t-[327px]"
      />

      <div className="relative flex h-full w-full [transform-style:preserve-3d]">
        {/* LEFT DOUBLE-SIDED LASER-CUT JHAROKHA SHUTTER */}
        <div
          data-door-left
          className="relative h-full w-1/2 origin-left [transform-style:preserve-3d] will-change-transform"
        >
          {/* Front Pearlescent Blush Laser-Cut Face */}
          <div className="absolute inset-0 overflow-hidden rounded-tl-[170px] rounded-bl-[23px] [backface-visibility:hidden] sm:rounded-tl-[327px]">
            <img
              src="/images/invitation/blush-laser-door.webp"
              alt=""
              width={595}
              height={1344}
              draggable={false}
              className="block h-full w-full object-fill select-none drop-shadow-[2px_4px_6px_rgba(120,60,72,0.22)]"
            />
          </div>

          {/* Back Face (Transparent Filigree Lace, Zero Solid Pink Flaps) */}
          <div className="absolute inset-0 overflow-hidden rounded-tr-[170px] rounded-br-[23px] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:rounded-tr-[327px]">
            <img
              src="/images/invitation/blush-laser-door.webp"
              alt=""
              width={595}
              height={1344}
              draggable={false}
              className="block h-full w-full -scale-x-100 object-fill opacity-75 select-none"
            />
          </div>
        </div>

        {/* RIGHT DOUBLE-SIDED LASER-CUT JHAROKHA SHUTTER */}
        <div
          data-door-right
          className="relative h-full w-1/2 origin-right [transform-style:preserve-3d] will-change-transform"
        >
          {/* Front Pearlescent Blush Laser-Cut Face */}
          <div className="absolute inset-0 overflow-hidden rounded-tr-[170px] rounded-br-[23px] [backface-visibility:hidden] sm:rounded-tr-[327px]">
            <img
              src="/images/invitation/blush-laser-door.webp"
              alt=""
              width={595}
              height={1344}
              draggable={false}
              className="block h-full w-full -scale-x-100 object-fill select-none drop-shadow-[-2px_4px_6px_rgba(120,60,72,0.22)]"
            />
          </div>

          {/* Back Face (Transparent Filigree Lace, Zero Solid Pink Flaps) */}
          <div className="absolute inset-0 overflow-hidden rounded-tl-[170px] rounded-bl-[23px] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:rounded-tl-[327px]">
            <img
              src="/images/invitation/blush-laser-door.webp"
              alt=""
              width={595}
              height={1344}
              draggable={false}
              className="block h-full w-full object-fill opacity-75 select-none"
            />
          </div>
        </div>
      </div>

      {/* Preserved Cover Copy Framed Cleanly Inside Open Parchment Arches */}
      <div
        data-patrika-cover-ui
        className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-between px-6 pt-16 pb-10 text-center sm:pt-22 sm:pb-16"
      >
        <div className="space-y-1.5">
          <p className="font-serif text-sm font-semibold tracking-[0.18em] text-[#5e0d25] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)] sm:text-base">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <p className="font-[family-name:var(--font-display-royal)] text-[10px] font-semibold tracking-[0.3em] text-[#8d5d16] uppercase sm:text-xs sm:tracking-[0.34em]">
            {sacredInvocation}
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-calligraphy text-3xl [word-spacing:0.12em] text-[#4a081c] drop-shadow-[0_1px_0_rgba(255,255,255,0.95)] sm:text-[2.65rem]">
            {coupleTitle}
          </p>
          <div className="mx-auto flex items-center justify-center gap-2.5">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#a87524]/70" />
            <span className="h-1 w-1 rotate-45 bg-[#a87524]/85" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#a87524]/70" />
          </div>
          <p className="font-[family-name:var(--font-display-royal)] text-[10px] font-semibold tracking-[0.26em] text-[#8d5d16] uppercase sm:text-xs sm:tracking-[0.28em]">
            Hosted by {host}
          </p>
        </div>
      </div>
    </div>
  );
}
