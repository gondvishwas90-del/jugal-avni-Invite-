import { cn } from "@/lib/utils";

const PALACE_WINDOWS = [
  { x: 204, arch: false },
  { x: 290, arch: true },
  { x: 364, arch: true },
  { x: 438, arch: true },
  { x: 586, arch: true },
  { x: 676, arch: true },
  { x: 720, arch: true },
  { x: 764, arch: true },
  { x: 854, arch: true },
  { x: 1002, arch: true },
  { x: 1076, arch: true },
  { x: 1150, arch: true },
  { x: 1244, arch: false },
] as const;

/**
 * Multi-layered Jaipur heritage palace dome & Aravalli dusk skyline SVG.
 * Progressively illuminates additional palace windows and warm golden lanterns
 * each time the guest taps the Royal Blessing Seal.
 */
export function PalaceTwilightSkyline({
  className,
  blessingCount = 0,
}: {
  className?: string;
  blessingCount?: number;
}) {
  // Base 5 center windows lit, each blessing lights 2 more symmetrically outward
  const litThreshold = Math.min(PALACE_WINDOWS.length, 5 + blessingCount * 2);
  const centerIdx = Math.floor(PALACE_WINDOWS.length / 2);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative w-full overflow-hidden select-none",
        className
      )}
    >
      {/* Warm Horizon Aura Behind Main Dome */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-32 w-[62%] -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(232,203,131,0.22) 0%, rgba(216,30,91,0.12) 45%, transparent 75%)",
          opacity: Math.min(1, 0.45 + blessingCount * 0.14),
        }}
      />

      <svg
        viewBox="0 0 1440 230"
        preserveAspectRatio="xMidYMax slice"
        className="h-32 w-full sm:h-40 lg:h-48"
        fill="none"
      >
        <defs>
          <linearGradient id="footer-aravalli-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6c112e" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#26040f" stopOpacity="0.94" />
          </linearGradient>
          <linearGradient id="footer-palace-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4c081d" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#1e030c" stopOpacity="0.99" />
          </linearGradient>
          <linearGradient id="footer-gold-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c6963a" stopOpacity="0.08" />
            <stop offset="22%" stopColor="#e8cb83" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#fae4a6" stopOpacity="0.92" />
            <stop offset="78%" stopColor="#e8cb83" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#c6963a" stopOpacity="0.08" />
          </linearGradient>
          <radialGradient id="footer-window-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff0b8" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#f3c76b" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#c6963a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Distant Aravalli Hills Silhouette */}
        <path
          data-skyline-far
          d="M0 190 Q120 132 260 158 Q410 112 560 152 Q720 104 880 148 Q1050 115 1210 152 Q1330 128 1440 166 L1440 230 L0 230 Z"
          fill="url(#footer-aravalli-far)"
        />

        {/* Midground Shiv Vilas Inspired Domes, Chhatris & Battlements */}
        <g data-skyline-mid>
          <path
            d="M0 230 L0 182 L95 182 L110 168 L125 182 L175 182 L182 158 Q196 128 210 158 L217 182 L310 182 L322 160 L338 160 L346 142 Q364 112 382 142 L390 160 L406 160 L418 182 L530 182 L544 150 L562 150 L568 130 Q586 94 604 130 L610 150 L628 150 L642 128 L668 128 L678 98 Q720 42 762 98 L772 128 L798 128 L812 150 L830 150 L836 130 Q854 94 872 130 L878 150 L896 150 L910 182 L1022 182 L1034 160 L1050 160 L1058 142 Q1076 112 1094 142 L1102 160 L1118 160 L1130 182 L1223 182 L1230 158 Q1244 128 1258 158 L1265 182 L1315 182 L1330 168 L1345 182 L1440 182 L1440 230 Z"
            fill="url(#footer-palace-mid)"
          />

          {/* Central Spire Finial (Kalash) */}
          <path
            d="M720 42 L720 64 M713 54 L727 54"
            stroke="#fae4a6"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.9"
          />
          <circle cx="720" cy="40" r="2.6" fill="#fff2c6" />

          {/* Secondary Chhatri Kalashes */}
          <path
            d="M586 96 L586 110 M854 96 L854 110 M364 116 L364 128 M1076 116 L1076 128"
            stroke="#e8cb83"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />

          {/* Glowing Palace Jharokha Windows (progressively light up on blessing) */}
          {PALACE_WINDOWS.map((win, idx) => {
            const distFromCenter = Math.abs(idx - centerIdx);
            const isLit = distFromCenter * 2 < litThreshold;
            return (
              <g key={win.x}>
                {isLit && (
                  <circle
                    cx={win.x}
                    cy={183}
                    r={16}
                    fill="url(#footer-window-glow)"
                    className="transition-opacity duration-700"
                  />
                )}
                <path
                  d={`M${win.x - 5} 194 L${win.x - 5} 179 Q${win.x} 170 ${win.x + 5} 179 L${win.x + 5} 194 Z`}
                  fill={isLit ? "#fae095" : "#8b5e18"}
                  fillOpacity={isLit ? "0.78" : "0.22"}
                  className="transition-all duration-700"
                />
              </g>
            );
          })}

          {/* Fine Gold Rim Tracing the Palace Roofline */}
          <path
            data-footer-draw
            d="M0 182 L95 182 L110 168 L125 182 L175 182 L182 158 Q196 128 210 158 L217 182 L310 182 L322 160 L338 160 L346 142 Q364 112 382 142 L390 160 L406 160 L418 182 L530 182 L544 150 L562 150 L568 130 Q586 94 604 130 L610 150 L628 150 L642 128 L668 128 L678 98 Q720 42 762 98 L772 128 L798 128 L812 150 L830 150 L836 130 Q854 94 872 130 L878 150 L896 150 L910 182 L1022 182 L1034 160 L1050 160 L1058 142 Q1076 112 1094 142 L1102 160 L1118 160 L1130 182 L1223 182 L1230 158 Q1244 128 1258 158 L1265 182 L1315 182 L1330 168 L1345 182 L1440 182"
            stroke="url(#footer-gold-rim)"
            strokeWidth="1.35"
          />
        </g>

        {/* Courtyard Horizon Hairline */}
        <line
          x1="0"
          y1="229"
          x2="1440"
          y2="229"
          stroke="#e8cb83"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
