import type { CSSProperties } from "react";

export const jt = (x: number, y: number): CSSProperties => ({
  transformBox: "view-box",
  transformOrigin: `${x}px ${y}px`,
});

/**
 * Shared SVG gradient palette for warm human skin, depth shading,
 * silk garments, and antique gold zari embroidery across all Baraat actors.
 */
export function BaraatSharedDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <linearGradient id={`${prefix}-skin`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f3c49c" />
        <stop offset="60%" stopColor="#e3a77b" />
        <stop offset="100%" stopColor="#cc8759" />
      </linearGradient>
      <linearGradient id={`${prefix}-skin-far`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#de9f73" />
        <stop offset="100%" stopColor="#be794d" />
      </linearGradient>
      <linearGradient id={`${prefix}-ivory-silk`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fffdf8" />
        <stop offset="65%" stopColor="#f6ead7" />
        <stop offset="100%" stopColor="#e5d1b4" />
      </linearGradient>
      <linearGradient id={`${prefix}-crimson-silk`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#b01948" />
        <stop offset="55%" stopColor="#861034" />
        <stop offset="100%" stopColor="#5a0821" />
      </linearGradient>
      <linearGradient id={`${prefix}-rani-silk`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#eb3874" />
        <stop offset="55%" stopColor="#c91852" />
        <stop offset="100%" stopColor="#8d0e37" />
      </linearGradient>
      <linearGradient id={`${prefix}-saffron-silk`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f6b94c" />
        <stop offset="60%" stopColor="#df8f20" />
        <stop offset="100%" stopColor="#b3650f" />
      </linearGradient>
      <linearGradient id={`${prefix}-emerald-silk`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#269172" />
        <stop offset="60%" stopColor="#176a52" />
        <stop offset="100%" stopColor="#0f4938" />
      </linearGradient>
      <linearGradient id={`${prefix}-indigo-silk`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#35568f" />
        <stop offset="60%" stopColor="#213866" />
        <stop offset="100%" stopColor="#142344" />
      </linearGradient>
      <linearGradient id={`${prefix}-gold-zari`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#a7721b" />
        <stop offset="45%" stopColor="#fae095" />
        <stop offset="100%" stopColor="#b68024" />
      </linearGradient>
    </defs>
  );
}

/**
 * Expressive side/three-quarter human face facing LEFT with brow, almond eye,
 * subtle nose profile, cheek warmth, and natural joyful smile.
 */
export function ExpressiveFaceLeft({
  cx = 56,
  cy = 48,
  skinId,
  beard = "clean",
  bindi = false,
  laughing = false,
  hairColor = "#260b12",
}: {
  cx?: number;
  cy?: number;
  skinId: string;
  beard?: "clean" | "mustache" | "silver-mustache" | "full-beard";
  bindi?: boolean;
  laughing?: boolean;
  hairColor?: string;
}) {
  return (
    <g>
      {/* Neck with warm shadow */}
      <path
        d={`M${cx - 2} ${cy + 7} L${cx + 5} ${cy + 7} L${cx + 6} ${cy + 16} L${cx - 2} ${cy + 16} Z`}
        fill={`url(#${skinId})`}
      />
      {/* Sculpted Head & Jaw + Nose Silhouette facing LEFT */}
      <path
        d={`
          M${cx - 8} ${cy - 4}
          Q${cx - 9} ${cy - 10} ${cx} ${cy - 10}
          Q${cx + 9} ${cy - 10} ${cx + 9} ${cy}
          Q${cx + 9} ${cy + 8} ${cx + 1} ${cy + 10}
          Q${cx - 6} ${cy + 10} ${cx - 8} ${cy + 4}
          L${cx - 10.5} ${cy + 1.5}
          L${cx - 8} ${cy - 1}
          Z
        `}
        fill={`url(#${skinId})`}
      />
      {/* Ear */}
      <ellipse cx={cx + 5.5} cy={cy + 1} rx="2" ry="3.1" fill={`url(#${skinId})`} stroke="#b97549" strokeWidth="0.6" />

      {/* Warm Cheek Blush */}
      <ellipse cx={cx - 2.5} cy={cy + 2.5} rx="2.6" ry="1.5" fill="#d96b63" fillOpacity="0.28" />

      {/* Expressive Eyebrow & Almond Eye */}
      <path
        d={`M${cx - 6.8} ${cy - 3.6} Q${cx - 4.4} ${cy - 5} ${cx - 2} ${cy - 3.6}`}
        fill="none"
        stroke={hairColor}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <ellipse cx={cx - 4.4} cy={cy - 1.4} rx="1.65" ry="1.15" fill="#fffaf4" />
      <circle cx={cx - 4.8} cy={cy - 1.4} r="0.95" fill="#230810" />
      <circle cx={cx - 5.1} cy={cy - 1.7} r="0.32" fill="#ffffff" />

      {/* Bindi / Wedding Tilak */}
      {bindi ? <circle cx={cx - 7} cy={cy - 4.5} r="1.1" fill="#c8184d" /> : null}

      {/* Joyful Smile / Laugh */}
      {laughing ? (
        <path
          d={`M${cx - 7.4} ${cy + 4.2} Q${cx - 4.5} ${cy + 7.2} ${cx - 2.2} ${cy + 4.4} Z`}
          fill="#ffffff"
          stroke="#8a382c"
          strokeWidth="0.7"
        />
      ) : (
        <path
          d={`M${cx - 7.2} ${cy + 4.2} Q${cx - 4.6} ${cy + 6.2} ${cx - 2.2} ${cy + 4.3}`}
          fill="none"
          stroke="#8a382c"
          strokeWidth="1"
          strokeLinecap="round"
        />
      )}

      {/* Facial Hair Variants */}
      {beard === "mustache" || beard === "silver-mustache" ? (
        <path
          d={`M${cx - 8.2} ${cy + 2.8} Q${cx - 5.5} ${cy + 1.5} ${cx - 2.5} ${cy + 3.2}`}
          fill="none"
          stroke={beard === "silver-mustache" ? "#d9d2cc" : hairColor}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      ) : null}
      {beard === "full-beard" ? (
        <path
          d={`M${cx - 8} ${cy + 2.5} Q${cx - 6} ${cy + 10.5} ${cx + 2} ${cy + 9.5} Q${cx + 5.5} ${cy + 6} ${cx + 4.5} ${cy + 2} Q${cx} ${cy + 5.5} ${cx - 4} ${cy + 4.8} Z`}
          fill={hairColor}
          fillOpacity="0.92"
        />
      ) : null}
    </g>
  );
}

/**
 * Shaped realistic human hand (palm + thumb + fingers) instead of a plain circle.
 */
export function ShapedHand({
  x,
  y,
  rotate = 0,
  fill,
}: {
  x: number;
  y: number;
  rotate?: number;
  fill: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <path
        d="M-3 -2 Q0 -4.5 3.8 -2.5 L5.2 0.2 Q4.2 3.2 0.5 3.4 L-2.8 2.2 Z"
        fill={fill}
        stroke="#b67247"
        strokeWidth="0.55"
      />
      <path d="M-1 -2.5 Q-2.8 -5.2 -0.5 -5.5 Q1 -4.2 1 -2.2" fill={fill} stroke="#b67247" strokeWidth="0.5" />
    </g>
  );
}
