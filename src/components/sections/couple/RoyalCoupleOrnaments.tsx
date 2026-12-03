import { cn } from "@/lib/utils";

interface RoyalCoupleArchProps {
  variant: "groom" | "bride";
  className?: string;
}

/**
 * Open architectural Rajasthani cusped Mehrab gold arch that floats behind
 * each full-body cutout without any rectangular card box or opaque background.
 */
export function RoyalCoupleArch({ variant, className }: RoyalCoupleArchProps) {
  const strokeGradId = `couple-arch-gold-${variant}`;
  const innerStrokeGradId = `couple-arch-inner-${variant}`;
  const haloGradId = `couple-arch-halo-${variant}`;
  const accentColor = variant === "groom" ? "#c6963a" : "#b81d4d";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <svg
        viewBox="0 0 360 520"
        fill="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          {/* Outer antique gold gradient fading gracefully into transparency at the floor */}
          <linearGradient id={strokeGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8cb83" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#c6963a" stopOpacity="0.88" />
            <stop offset="72%" stopColor="#a77826" stopOpacity="0.52" />
            <stop offset="94%" stopColor="#c6963a" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#c6963a" stopOpacity="0" />
          </linearGradient>

          {/* Inner delicate gold filigree stroke */}
          <linearGradient id={innerStrokeGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3dc9c" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#c6963a" stopOpacity="0.58" />
            <stop offset="88%" stopColor="#c6963a" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#c6963a" stopOpacity="0" />
          </linearGradient>

          {/* Soft translucent backlit golden-rose aura inside the arch */}
          <radialGradient id={haloGradId} cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#f5dfa4" stopOpacity="0.32" />
            <stop
              offset="52%"
              stopColor={variant === "groom" ? "#ebd29a" : "#f4cbd6"}
              stopOpacity="0.14"
            />
            <stop offset="100%" stopColor="#fdf9f3" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft atmospheric glow behind character (no box edge) */}
        <ellipse cx="180" cy="258" rx="146" ry="205" fill={`url(#${haloGradId})`} />

        {/* Apex Kalash / Lotus Finial */}
        <g transform="translate(180 28)">
          <path
            d="M0 -18 C4 -10 7 -4 0 5 C-7 -4 -4 -10 0 -18 Z"
            fill="#e8cb83"
            fillOpacity="0.38"
            stroke="#c6963a"
            strokeWidth="1.2"
          />
          <path
            d="M0 3 C-8 0 -13 -6 -16 -12 C-9 -10 -4 -5 0 3 Z"
            fill="#c6963a"
            fillOpacity="0.22"
            stroke="#c6963a"
            strokeWidth="1"
          />
          <path
            d="M0 3 C8 0 13 -6 16 -12 C9 -10 4 -5 0 3 Z"
            fill="#c6963a"
            fillOpacity="0.22"
            stroke="#c6963a"
            strokeWidth="1"
          />
          <circle cx="0" cy="9" r="3.2" fill={accentColor} fillOpacity="0.72" />
        </g>

        {/* Outer Architectural Cusped Rajasthani Mehrab Arch */}
        <path
          d="M28 504 L28 214 C28 176 42 150 62 132 Q58 112 78 100 Q84 76 112 72 Q124 46 154 48 Q168 34 180 34 Q192 34 206 48 Q236 46 248 72 Q276 76 282 100 Q302 112 298 132 C318 150 332 176 332 214 L332 504"
          stroke={`url(#${strokeGradId})`}
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Inner Parallel Scalloped Filigree Line */}
        <path
          d="M42 496 L42 218 C42 184 54 162 72 146 Q70 127 89 116 Q95 94 120 89 Q132 66 158 67 Q170 54 180 54 Q190 54 202 67 Q228 66 240 89 Q265 94 271 116 Q290 127 288 146 C306 162 318 184 318 218 L318 496"
          stroke={`url(#${innerStrokeGradId})`}
          strokeWidth="1.2"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />

        {/* Delicate Inner Pointed Arch Accent */}
        <path
          d="M58 476 L58 228 C58 146 112 86 180 74 C248 86 302 146 302 228 L302 476"
          stroke={`url(#${innerStrokeGradId})`}
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />

        {/* Side Pillar Capital Motifs */}
        <g stroke="#c6963a" strokeWidth="1.1" opacity="0.72">
          <circle cx="28" cy="224" r="3" fill="#e8cb83" fillOpacity="0.55" />
          <circle cx="332" cy="224" r="3" fill="#e8cb83" fillOpacity="0.55" />
          <path d="M18 224 L38 224" />
          <path d="M322 224 L342 224" />
          <circle cx="28" cy="340" r="2.2" fill="#c6963a" fillOpacity="0.45" />
          <circle cx="332" cy="340" r="2.2" fill="#c6963a" fillOpacity="0.45" />
        </g>

        {/* Subtle Paisley / Lotus Crown Dots */}
        <g fill="#c6963a" opacity="0.68">
          <circle cx="112" cy="72" r="2" />
          <circle cx="248" cy="72" r="2" />
          <circle cx="78" cy="100" r="1.8" />
          <circle cx="282" cy="100" r="1.8" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Central royal wedding emblem uniting Jugal & Avni between their two arches.
 */
export function CoupleUnionEmblem({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center text-center", className)}>
      <span className="font-[family-name:var(--font-display-royal)] mb-2 text-[10px] font-semibold tracking-[0.32em] text-[#8e641b] uppercase">
        Shubh Vivah
      </span>

      <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
        {/* Outer Rotating Filigree Petal Ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="animate-mandala-slow pointer-events-none absolute inset-0 h-full w-full text-[#c6963a]"
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <circle
            cx="60"
            cy="60"
            r="49"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = i * 30;
            return (
              <g key={angle} transform={`rotate(${angle} 60 60)`}>
                <path
                  d="M60 4 C62.5 8.5 62.5 11.5 60 14 C57.5 11.5 57.5 8.5 60 4 Z"
                  fill="currentColor"
                  fillOpacity="0.5"
                />
              </g>
            );
          })}
        </svg>

        {/* Inner Jeweled Crimson & Gold Medallion */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#e8cb83]/85 bg-gradient-to-br from-[#8c1238] via-[#a61945] to-[#d81e5b] shadow-[0_14px_34px_rgba(140,18,56,0.32),inset_0_0_0_3px_rgba(253,249,243,0.18)] sm:h-[74px] sm:w-[74px]">
          <span className="font-serif text-3xl leading-none font-medium italic text-[#fdf9f3] drop-shadow-sm sm:text-4xl">
            &amp;
          </span>
        </div>
      </div>

      {/* Royal Wedding Date & Monogram */}
      <div className="mt-3 flex flex-col items-center gap-1">
        <span className="font-[family-name:var(--font-display-royal)] text-[11px] font-semibold tracking-[0.26em] text-[#8c1238] uppercase">
          26–28 Feb 2027
        </span>
        <span className="text-[11px] tracking-[0.18em] text-[#8e641b] uppercase">
          Jaipur
        </span>
      </div>
    </div>
  );
}
