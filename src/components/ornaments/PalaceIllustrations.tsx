import { cn } from "@/lib/utils";

/**
 * Subtle handmade cotton-rag paper grain texture using an inline SVG turbulence pattern.
 */
export function PaperTextureOverlay({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full opacity-[0.22] mix-blend-multiply",
        className
      )}
    >
      <filter id="royal-cotton-paper-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.78"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.72  0 0 0 0 0.58  0 0 0 0 0.36  0 0 0 0.28 0"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#royal-cotton-paper-grain)" />
    </svg>
  );
}

/**
 * Sacred Lord Ganesha emblem in fine gold-and-vermilion line art for the opening crest.
 */
export function GaneshaLineCrest({
  className,
  strokeColor = "#9b6e1d",
  accentColor = "#9e1938",
}: {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 96"
      className={cn("h-14 w-14", className)}
      fill="none"
    >
      <circle
        cx="48"
        cy="48"
        r="43"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeDasharray="2.5 3.5"
        strokeOpacity="0.6"
      />
      <circle
        cx="48"
        cy="48"
        r="37"
        stroke={strokeColor}
        strokeWidth="0.7"
        strokeOpacity="0.4"
      />
      <path
        data-draw-path
        d="M40 25 L48 15 L56 25 M43 22 L48 18 L53 22"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-draw-path
        d="M48 27 L48 32"
        stroke={accentColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        data-draw-path
        d="M34 32 C24 29 20 37 25 44 C28 48 33 46 35 42"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        data-draw-path
        d="M62 32 C72 29 76 37 71 44 C68 48 63 46 61 42"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        data-draw-path
        d="M35 33 C36 26 42 24 48 24 C54 24 60 26 61 33 C62 40 57 45 52 47 C47 49 48 56 54 58 C57 59 59 57 58 55"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        data-draw-path
        d="M41 44 C39 46 38 48 39 50"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        data-draw-path
        d="M28 67 Q48 75 68 67 Q59 62 48 64 Q37 62 28 67 Z"
        fill={accentColor}
        fillOpacity="0.14"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="11" r="1.8" fill={strokeColor} />
      <circle cx="15" cy="48" r="1.5" fill={strokeColor} fillOpacity="0.7" />
      <circle cx="81" cy="48" r="1.5" fill={strokeColor} fillOpacity="0.7" />
    </svg>
  );
}

/**
 * Light, engraved antique-gold hairline scalloped Rajasthani arch framing
 * so the luminous warm-ivory daylight sky remains open and airy.
 */
export function RoyalArchCanopy({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 h-24 w-full sm:h-32 lg:h-36"
      >
        <defs>
          <linearGradient id="daylight-arch-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b0802a" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#d4a442" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#b0802a" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* Subtle warm ivory vignette wash along top edge */}
        <path
          d="M0 0 L1440 0 L1440 165 Q1340 154 1280 112 Q1200 120 1130 82 Q1035 94 960 58 Q855 74 785 40 Q748 50 720 26 Q692 50 655 40 Q585 74 480 58 Q405 94 310 82 Q240 120 160 112 Q100 154 0 165 Z"
          fill="#fdf8ee"
          fillOpacity="0.45"
        />

        {/* Delicate engraved cusped gold arch */}
        <path
          d="M0 165 Q100 154 160 112 Q240 120 310 82 Q405 94 480 58 Q585 74 655 40 Q692 50 720 26 Q748 50 785 40 Q855 74 960 58 Q1035 94 1130 82 Q1200 120 1280 112 Q1340 154 1440 165"
          fill="none"
          stroke="url(#daylight-arch-gold)"
          strokeWidth="1.8"
        />
        <path
          d="M0 152 Q96 142 152 102 Q232 110 302 72 Q397 84 472 48 Q578 64 650 30 Q690 40 720 18 Q750 40 790 30 Q862 64 968 48 Q1043 84 1138 72 Q1208 110 1288 102 Q1344 142 1440 152"
          fill="none"
          stroke="#c6963a"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Delicate vertical hairline stationery frame on desktop edges */}
      <div className="pointer-events-none absolute inset-y-4 left-4 hidden w-px bg-gradient-to-b from-[#c6963a]/40 via-[#c6963a]/20 to-transparent lg:block" />
      <div className="pointer-events-none absolute inset-y-4 right-4 hidden w-px bg-gradient-to-b from-[#c6963a]/40 via-[#c6963a]/20 to-transparent lg:block" />
    </div>
  );
}

/**
 * Corner floral garland bracket (peach, cream, marigold & coral-rose blooms)
 * suspending two antique-gold temple bells — inspired by the reel's signature corner bells.
 */
export function HangingFloralToran({
  side,
  className,
}: {
  side: "left" | "right";
  className?: string;
}) {
  const isRight = side === "right";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 280"
      className={cn(
        "pointer-events-none h-44 w-36 sm:h-60 sm:w-52 lg:h-72 lg:w-60",
        isRight && "-scale-x-100",
        className
      )}
    >
      {/* Botanical green leaves tucked behind corner garland */}
      <path
        d="M6 16 Q56 12 88 38 Q48 48 6 24 Z"
        fill="#5f7d47"
        fillOpacity="0.82"
      />
      <path
        d="M8 46 Q32 76 26 112 Q8 82 6 48 Z"
        fill="#4c6b39"
        fillOpacity="0.85"
      />
      <path
        d="M84 10 Q138 6 176 26 Q132 34 86 22 Z"
        fill="#6b8a51"
        fillOpacity="0.78"
      />

      {/* Draped cream-gold garland curve */}
      <path
        d="M8 22 Q98 68 214 14"
        fill="none"
        stroke="#c6963a"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* Peach, marigold, cream & coral-crimson rose cluster */}
      {[
        { cx: 24, cy: 26, r: 14, outer: "#e76f62", inner: "#fbd5b5" },
        { cx: 52, cy: 36, r: 12, outer: "#f2a950", inner: "#fde4a6" },
        { cx: 80, cy: 44, r: 13, outer: "#c83254", inner: "#f4b2c1" },
        { cx: 112, cy: 44, r: 11, outer: "#f5c57a", inner: "#fff4d6" },
        { cx: 144, cy: 38, r: 12, outer: "#ea8564", inner: "#fde1cc" },
        { cx: 174, cy: 28, r: 10, outer: "#f2a950", inner: "#fde4a6" },
        { cx: 202, cy: 18, r: 8, outer: "#d84866", inner: "#f8c7d1" },
        { cx: 22, cy: 58, r: 11, outer: "#f2a950", inner: "#fde4a6" },
        { cx: 24, cy: 86, r: 9, outer: "#e76f62", inner: "#fbd5b5" },
      ].map((b, idx) => (
        <g key={idx}>
          <circle
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill={b.outer}
            stroke="#fff4df"
            strokeWidth="0.9"
          />
          <circle cx={b.cx} cy={b.cy} r={b.r * 0.48} fill={b.inner} />
        </g>
      ))}

      {/* Two Hanging Golden Temple Bells on Delicate Beaded Chains */}
      {[
        { x: 46, len: 196, bellScale: 1.05 },
        { x: 136, len: 142, bellScale: 0.9 },
      ].map((strand, i) => (
        <g key={i}>
          <line
            x1={strand.x}
            y1={42}
            x2={strand.x}
            y2={strand.len}
            stroke="#a87621"
            strokeOpacity="0.85"
            strokeWidth="1.3"
          />
          {[0.25, 0.45, 0.65, 0.85].map((t, j) => (
            <circle
              key={j}
              cx={strand.x}
              cy={42 + (strand.len - 42) * t}
              r={j % 2 === 0 ? 2.6 : 3.2}
              fill={j % 2 === 0 ? "#f8e2a6" : "#d99d3b"}
              stroke="#9a6918"
              strokeWidth="0.5"
            />
          ))}
          <g
            transform={`translate(${strand.x}, ${strand.len}) scale(${strand.bellScale})`}
          >
            <circle cx="0" cy="-1" r="3" fill="#c6963a" />
            <path
              d="M-11 20 Q-9 5 0 2 Q9 5 11 20 L15 25 L-15 25 Z"
              fill="#d29c3a"
              stroke="#7e5210"
              strokeWidth="0.9"
            />
            <path
              d="M-7 19 Q-5 8 0 6 Q5 8 7 19"
              fill="none"
              stroke="#f9e6ad"
              strokeOpacity="0.7"
              strokeWidth="1"
            />
            <circle cx="0" cy="28" r="3" fill="#b47e24" />
          </g>
        </g>
      ))}
    </svg>
  );
}

/**
 * Delicate botanical corner accent (peach roses, crimson lotus & gold-veined leaves).
 */
export function CornerFloralBouquet({
  flipX = false,
  className,
}: {
  flipX?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 200"
      className={cn(
        "pointer-events-none h-28 w-32 sm:h-40 sm:w-44 lg:h-48 lg:w-52",
        flipX && "-scale-x-100",
        className
      )}
    >
      <path
        d="M12 190 Q48 138 96 126 Q72 162 24 190 Z"
        fill="#4f6c3d"
        fillOpacity="0.82"
        stroke="#c6963a"
        strokeWidth="0.9"
      />
      <path
        d="M6 168 Q24 110 64 82 Q52 132 18 174 Z"
        fill="#3d592e"
        fillOpacity="0.85"
        stroke="#c6963a"
        strokeWidth="0.9"
      />
      <g transform="translate(64, 138)">
        <path
          d="M0 -30 C13 -16 14 2 0 16 C-14 2 -13 -16 0 -30 Z"
          fill="#e65382"
          stroke="#fbe0e8"
          strokeWidth="0.9"
        />
        <path
          d="M-6 -22 C-24 -16 -28 4 -8 14 C-11 0 -9 -11 -6 -22 Z"
          fill="#c41e54"
          stroke="#f5b8cb"
          strokeWidth="0.8"
        />
        <path
          d="M6 -22 C24 -16 28 4 8 14 C11 0 9 -11 6 -22 Z"
          fill="#c41e54"
          stroke="#f5b8cb"
          strokeWidth="0.8"
        />
        <circle cx="0" cy="4" r="4.5" fill="#f2d694" />
      </g>
      <g transform="translate(114, 168)">
        <circle cx="0" cy="0" r="16" fill="#eb7c5c" stroke="#fde4c8" strokeWidth="0.9" />
        <circle cx="-1" cy="-1" r="10" fill="#f5a788" />
      </g>
      <g transform="translate(34, 102)">
        <circle cx="0" cy="0" r="10" fill="#e6922e" stroke="#fce79c" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="4.5" fill="#fce79c" />
      </g>
    </svg>
  );
}
