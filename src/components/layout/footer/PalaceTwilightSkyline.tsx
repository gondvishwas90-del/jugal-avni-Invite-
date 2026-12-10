import { cn } from "@/lib/utils";

interface PalaceLantern {
  x: number;
  y: number;
  w: number;
  h: number;
}

const PALACE_LANTERNS: PalaceLantern[] = [
  { x: 248, y: 220, w: 6, h: 14 },
  { x: 356, y: 214, w: 7, h: 16 },
  { x: 454, y: 218, w: 7, h: 15 },
  { x: 544, y: 204, w: 8, h: 18 },
  { x: 646, y: 196, w: 9, h: 20 },
  { x: 686, y: 192, w: 10, h: 22 },
  { x: 720, y: 188, w: 12, h: 26 },
  { x: 754, y: 192, w: 10, h: 22 },
  { x: 794, y: 196, w: 9, h: 20 },
  { x: 896, y: 204, w: 8, h: 18 },
  { x: 986, y: 218, w: 7, h: 15 },
  { x: 1084, y: 214, w: 7, h: 16 },
  { x: 1192, y: 220, w: 6, h: 14 },
];

/**
 * Atmospheric Jaipur / Shiv Vilas palace horizon SVG with authentic Rajasthani
 * lotus-onion domes, chhatri cupolas, cypress garden wings, and soft
 * candlelit jharokha lanterns that progressively kindle with blessings.
 */
export function PalaceTwilightSkyline({
  className,
  blessingCount = 0,
}: {
  className?: string;
  blessingCount?: number;
}) {
  const litThreshold = Math.min(PALACE_LANTERNS.length, 5 + blessingCount * 2);
  const centerIdx = Math.floor(PALACE_LANTERNS.length / 2);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative w-full overflow-hidden select-none",
        className
      )}
    >
      {/* Soft warm candlelit horizon aura behind the central dome */}
      <div
        className="pointer-events-none absolute bottom-4 left-1/2 h-40 w-[56%] -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-1000"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(232,203,131,0.18) 0%, rgba(184,29,77,0.12) 48%, transparent 78%)",
          opacity: Math.min(0.95, 0.4 + blessingCount * 0.12),
        }}
      />

      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="xMidYMax slice"
        className="h-36 w-full sm:h-48 lg:h-56"
        fill="none"
      >
        <defs>
          <linearGradient id="skyline-aravalli-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#580c24" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#21030d" stopOpacity="0.88" />
          </linearGradient>

          <linearGradient id="skyline-aravalli-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#46081c" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#1b020a" stopOpacity="0.96" />
          </linearGradient>

          <linearGradient id="skyline-palace-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3c0617" stopOpacity="0.96" />
            <stop offset="65%" stopColor="#22030d" stopOpacity="0.99" />
            <stop offset="100%" stopColor="#150208" stopOpacity="1" />
          </linearGradient>

          <linearGradient id="skyline-gold-catchlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e8cb83" stopOpacity="0" />
            <stop offset="18%" stopColor="#e8cb83" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#fae4a6" stopOpacity="0.65" />
            <stop offset="82%" stopColor="#e8cb83" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#e8cb83" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="skyline-lantern-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffeec2" stopOpacity="0.85" />
            <stop offset="38%" stopColor="#efb958" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#c6963a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="skyline-arch-flame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff3c8" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#e6b04d" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#9b5c16" stopOpacity="0.35" />
          </linearGradient>

          <linearGradient id="skyline-base-mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#150208" stopOpacity="0" />
            <stop offset="100%" stopColor="#150208" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Distant Aravalli Mountain Ridge */}
        <path
          data-skyline-far
          d="M0 218 C140 166 260 188 410 156 C550 128 650 170 760 144 C880 116 1020 164 1170 148 C1290 135 1375 162 1440 176 L1440 260 L0 260 Z"
          fill="url(#skyline-aravalli-far)"
        />

        {/* Secondary Aravalli Foothills */}
        <path
          data-skyline-far
          d="M0 228 C180 198 310 212 460 192 C600 174 710 202 860 186 C1010 170 1180 206 1440 192 L1440 260 L0 260 Z"
          fill="url(#skyline-aravalli-mid)"
        />

        {/* Main Shiv Vilas Inspired Rajasthani Palace Horizon */}
        <g data-skyline-mid>
          {/* Left & Right Cypress Garden Silhouettes */}
          <path
            d="M112 260 L114 224 Q120 198 126 224 L128 260 Z
               M146 260 L148 214 Q155 182 162 214 L164 260 Z
               M1276 260 L1278 214 Q1285 182 1292 214 L1294 260 Z
               M1312 260 L1314 224 Q1320 198 1326 224 L1328 260 Z"
            fill="#1e030c"
            fillOpacity="0.88"
          />

          {/* Palace Body, Curved Onion Domes & Chhatri Pavilions */}
          <path
            d="M0 260 L0 228 L188 228 L194 212 L226 212 L232 198
               C232 184 242 174 248 168 C254 174 264 184 264 198
               L270 212 L322 212 L332 194 L344 194
               C340 176 348 164 356 156 C364 164 372 176 368 194
               L380 194 L390 212 L428 212 L434 196 L474 196 L480 212
               L512 212 L522 186 L532 186
               C525 162 534 148 544 138 C554 148 563 162 556 186
               L566 186 L576 202 L614 202 L624 168 L646 168
               C640 144 648 130 658 120 C668 130 676 144 670 168
               L676 168 L684 142
               C668 106 686 78 720 58 C754 78 772 106 756 142
               L764 168 L770 168
               C764 144 772 130 782 120 C792 130 800 144 794 168
               L816 168 L826 202 L864 202 L874 186 L884 186
               C877 162 886 148 896 138 C906 148 915 162 908 186
               L918 186 L928 212 L960 212 L966 196 L1006 196 L1012 212
               L1050 212 L1060 194 L1072 194
               C1068 176 1076 164 1084 156 C1092 164 1100 176 1096 194
               L1108 194 L1118 212 L1170 212 L1176 198
               C1176 184 1186 174 1192 168 C1198 174 1208 184 1208 198
               L1214 212 L1252 212 L1258 228 L1440 228 L1440 260 Z"
            fill="url(#skyline-palace-body)"
          />

          {/* Kalash Finials & Spires */}
          <g stroke="#e8cb83" strokeLinecap="round" strokeOpacity="0.72">
            {/* Central Grand Kalash */}
            <line x1="720" y1="40" x2="720" y2="60" strokeWidth="1.4" />
            <circle cx="720" cy="49" r="2.2" fill="#fae4a6" stroke="none" />
            <circle cx="720" cy="39" r="1.4" fill="#fae4a6" stroke="none" />

            {/* Flanking Chhatri Finials */}
            <line x1="658" y1="108" x2="658" y2="121" strokeWidth="1.1" />
            <line x1="782" y1="108" x2="782" y2="121" strokeWidth="1.1" />
            <line x1="544" y1="126" x2="544" y2="139" strokeWidth="1.1" />
            <line x1="896" y1="126" x2="896" y2="139" strokeWidth="1.1" />
            <line x1="356" y1="146" x2="356" y2="157" strokeWidth="1" />
            <line x1="1084" y1="146" x2="1084" y2="157" strokeWidth="1" />
          </g>

          {/* Subtle Moonlight & Gold-Foil Catchlight Along Palace Roofline */}
          <path
            data-footer-draw
            d="M0 228 L188 228 L194 212 L226 212 L232 198
               C232 184 242 174 248 168 C254 174 264 184 264 198
               L270 212 L322 212 L332 194 L344 194
               C340 176 348 164 356 156 C364 164 372 176 368 194
               L380 194 L390 212 L428 212 L434 196 L474 196 L480 212
               L512 212 L522 186 L532 186
               C525 162 534 148 544 138 C554 148 563 162 556 186
               L566 186 L576 202 L614 202 L624 168 L646 168
               C640 144 648 130 658 120 C668 130 676 144 670 168
               L676 168 L684 142
               C668 106 686 78 720 58 C754 78 772 106 756 142
               L764 168 L770 168
               C764 144 772 130 782 120 C792 130 800 144 794 168
               L816 168 L826 202 L864 202 L874 186 L884 186
               C877 162 886 148 896 138 C906 148 915 162 908 186
               L918 186 L928 212 L960 212 L966 196 L1006 196 L1012 212
               L1050 212 L1060 194 L1072 194
               C1068 176 1076 164 1084 156 C1092 164 1100 176 1096 194
               L1108 194 L1118 212 L1170 212 L1176 198
               C1176 184 1186 174 1192 168 C1198 174 1208 184 1208 198
               L1214 212 L1252 212 L1258 228 L1440 228"
            stroke="url(#skyline-gold-catchlight)"
            strokeWidth="1.1"
          />

          {/* Recessed Palace Jharokha Arches with Soft Candlelit Lanterns */}
          {PALACE_LANTERNS.map((win, idx) => {
            const distFromCenter = Math.abs(idx - centerIdx);
            const isLit = distFromCenter * 2 < litThreshold;
            const halfW = win.w / 2;
            const archTop = win.y - win.h;
            const archShoulder = archTop + win.h * 0.42;

            return (
              <g key={`${win.x}-${idx}`}>
                {isLit && (
                  <circle
                    cx={win.x}
                    cy={win.y - win.h * 0.45}
                    r={win.w * 2.5}
                    fill="url(#skyline-lantern-halo)"
                    className="transition-opacity duration-1000"
                  />
                )}
                <path
                  d={`M${win.x - halfW} ${win.y} L${win.x - halfW} ${archShoulder} Q${win.x - halfW * 0.65} ${archTop + 3} ${win.x} ${archTop} Q${win.x + halfW * 0.65} ${archTop + 3} ${win.x + halfW} ${archShoulder} L${win.x + halfW} ${win.y} Z`}
                  fill={isLit ? "url(#skyline-arch-flame)" : "#5c3510"}
                  fillOpacity={isLit ? 0.92 : 0.24}
                  stroke="#e8cb83"
                  strokeOpacity={isLit ? 0.45 : 0.14}
                  strokeWidth="0.6"
                  className="transition-all duration-1000"
                />
              </g>
            );
          })}
        </g>

        {/* Bottom Velvet Mist Fade */}
        <rect
          x="0"
          y="218"
          width="1440"
          height="42"
          fill="url(#skyline-base-mist)"
        />
      </svg>
    </div>
  );
}
