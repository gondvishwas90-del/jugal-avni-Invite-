import type { CSSProperties } from "react";

export const jt = (x: number, y: number): CSSProperties => ({
  transformBox: "view-box",
  transformOrigin: `${x}px ${y}px`,
});

/**
 * Per-SVG unique gradient definitions matching the royal wedding palette:
 * Warm ivory, cream, burgundy, rani pink, antique gold, saffron & peacock teal.
 */
export function SceneSharedDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <linearGradient id={`${prefix}-skin`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f5c9a3" />
        <stop offset="60%" stopColor="#e4a97d" />
        <stop offset="100%" stopColor="#ca8558" />
      </linearGradient>
      <linearGradient id={`${prefix}-skin-far`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#dfa074" />
        <stop offset="100%" stopColor="#bc774b" />
      </linearGradient>
      <linearGradient id={`${prefix}-ivory`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fffdf9" />
        <stop offset="65%" stopColor="#f6ead7" />
        <stop offset="100%" stopColor="#e5d0b2" />
      </linearGradient>
      <linearGradient id={`${prefix}-crimson`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#b01948" />
        <stop offset="55%" stopColor="#861034" />
        <stop offset="100%" stopColor="#580820" />
      </linearGradient>
      <linearGradient id={`${prefix}-rani`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ec3a76" />
        <stop offset="55%" stopColor="#c91852" />
        <stop offset="100%" stopColor="#8d0e37" />
      </linearGradient>
      <linearGradient id={`${prefix}-saffron`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f8c152" />
        <stop offset="60%" stopColor="#e08f20" />
        <stop offset="100%" stopColor="#b1630e" />
      </linearGradient>
      <linearGradient id={`${prefix}-emerald`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#269273" />
        <stop offset="60%" stopColor="#176b53" />
        <stop offset="100%" stopColor="#0f4737" />
      </linearGradient>
      <linearGradient id={`${prefix}-indigo`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#355894" />
        <stop offset="60%" stopColor="#213866" />
        <stop offset="100%" stopColor="#142344" />
      </linearGradient>
      <linearGradient id={`${prefix}-gold`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#a7721b" />
        <stop offset="45%" stopColor="#fae095" />
        <stop offset="100%" stopColor="#b68024" />
      </linearGradient>
      <linearGradient id={`${prefix}-peacock`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#198276" />
        <stop offset="50%" stopColor="#145874" />
        <stop offset="100%" stopColor="#1b3a6b" />
      </linearGradient>
      <linearGradient id={`${prefix}-ghodi`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="55%" stopColor="#f6eee3" />
        <stop offset="100%" stopColor="#e2d1bc" />
      </linearGradient>
      <linearGradient id={`${prefix}-ghodi-shade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#eae0d1" />
        <stop offset="100%" stopColor="#c3ae95" />
      </linearGradient>
    </defs>
  );
}

/**
 * Expressive human face supporting left/right/front facing angles,
 * subtle nose/brow/almond eye, bindi/tilak/maang-tikka, and happy reactions.
 */
export function ExpressiveHumanFace({
  cx,
  cy,
  skinId,
  facing = "left",
  expression = "smile",
  beard = "clean",
  bindi = false,
  maangTikka = false,
  noseRing = false,
  hairColor = "#240a11",
}: {
  cx: number;
  cy: number;
  skinId: string;
  facing?: "left" | "right" | "front";
  expression?: "smile" | "laugh" | "tender";
  beard?: "clean" | "mustache" | "silver-mustache" | "full-beard";
  bindi?: boolean;
  maangTikka?: boolean;
  noseRing?: boolean;
  hairColor?: string;
}) {
  const dir = facing === "right" ? -1 : 1;
  const isFront = facing === "front";

  return (
    <g>
      {/* Neck */}
      <path
        d={`M${cx - 3.5} ${cy + 6} L${cx + 4.5} ${cy + 6} L${cx + 5} ${cy + 16} L${cx - 3} ${cy + 16} Z`}
        fill={`url(#${skinId})`}
      />

      {/* Sculpted Head & Jaw */}
      {isFront ? (
        <ellipse cx={cx} cy={cy} rx="9" ry="10.2" fill={`url(#${skinId})`} />
      ) : (
        <path
          d={`
            M${cx - 8 * dir} ${cy - 4}
            Q${cx - 9 * dir} ${cy - 10} ${cx} ${cy - 10}
            Q${cx + 9 * dir} ${cy - 10} ${cx + 9 * dir} ${cy}
            Q${cx + 9 * dir} ${cy + 8} ${cx + 1 * dir} ${cy + 10}
            Q${cx - 6 * dir} ${cy + 10} ${cx - 8 * dir} ${cy + 4}
            L${cx - 10.6 * dir} ${cy + 1.4}
            L${cx - 8 * dir} ${cy - 1}
            Z
          `}
          fill={`url(#${skinId})`}
        />
      )}

      {/* Ear */}
      {!isFront && (
        <ellipse
          cx={cx + 5.5 * dir}
          cy={cy + 1}
          rx="2"
          ry="3.1"
          fill={`url(#${skinId})`}
          stroke="#b97549"
          strokeWidth="0.6"
        />
      )}

      {/* Warm Cheek Blush */}
      <ellipse
        cx={isFront ? cx - 4.5 : cx - 2.5 * dir}
        cy={cy + 2.5}
        rx="2.5"
        ry="1.4"
        fill="#d96b63"
        fillOpacity="0.28"
      />
      {isFront && (
        <ellipse
          cx={cx + 4.5}
          cy={cy + 2.5}
          rx="2.5"
          ry="1.4"
          fill="#d96b63"
          fillOpacity="0.28"
        />
      )}

      {/* Brows & Almond Eyes */}
      {isFront ? (
        <>
          <path
            d={`M${cx - 6} ${cy - 3.6} Q${cx - 3.8} ${cy - 5} ${cx - 1.6} ${cy - 3.6}`}
            fill="none"
            stroke={hairColor}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d={`M${cx + 1.6} ${cy - 3.6} Q${cx + 3.8} ${cy - 5} ${cx + 6} ${cy - 3.6}`}
            fill="none"
            stroke={hairColor}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <ellipse cx={cx - 3.8} cy={cy - 1.3} rx="1.55" ry="1.1" fill="#fffaf4" />
          <circle cx={cx - 3.8} cy={cy - 1.3} r="0.9" fill="#230810" />
          <ellipse cx={cx + 3.8} cy={cy - 1.3} rx="1.55" ry="1.1" fill="#fffaf4" />
          <circle cx={cx + 3.8} cy={cy - 1.3} r="0.9" fill="#230810" />
        </>
      ) : (
        <>
          <path
            d={`M${cx - 6.8 * dir} ${cy - 3.6} Q${cx - 4.4 * dir} ${cy - 5} ${cx - 2 * dir} ${cy - 3.6}`}
            fill="none"
            stroke={hairColor}
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <ellipse cx={cx - 4.4 * dir} cy={cy - 1.4} rx="1.65" ry="1.15" fill="#fffaf4" />
          <circle cx={cx - 4.8 * dir} cy={cy - 1.4} r="0.95" fill="#230810" />
          <circle cx={cx - 5.1 * dir} cy={cy - 1.7} r="0.32" fill="#ffffff" />
        </>
      )}

      {/* Bindi & Maang Tikka */}
      {bindi && (
        <circle
          cx={isFront ? cx : cx - 6.8 * dir}
          cy={cy - 4.6}
          r="1.1"
          fill="#c8184d"
        />
      )}
      {maangTikka && (
        <g>
          <line
            x1={isFront ? cx : cx - 4 * dir}
            y1={cy - 9.5}
            x2={isFront ? cx : cx - 6.2 * dir}
            y2={cy - 6.3}
            stroke="#fae095"
            strokeWidth="1.1"
          />
          <circle
            cx={isFront ? cx : cx - 6.2 * dir}
            cy={cy - 6.2}
            r="1.6"
            fill="#fae095"
            stroke="#c6963a"
            strokeWidth="0.6"
          />
        </g>
      )}
      {noseRing && !isFront && (
        <circle
          cx={cx - 8.8 * dir}
          cy={cy + 2}
          r="2.1"
          fill="none"
          stroke="#fae095"
          strokeWidth="0.85"
        />
      )}

      {/* Expression */}
      {expression === "laugh" ? (
        <path
          d={`M${cx - (isFront ? 3.5 : 7.2 * dir)} ${cy + 4.1} Q${cx - (isFront ? 0 : 4.5 * dir)} ${cy + 7.2} ${cx + (isFront ? 3.5 : -2.1 * dir)} ${cy + 4.3} Z`}
          fill="#ffffff"
          stroke="#8a382c"
          strokeWidth="0.7"
        />
      ) : (
        <path
          d={`M${cx - (isFront ? 3.2 : 7 * dir)} ${cy + 4.2} Q${cx - (isFront ? 0 : 4.5 * dir)} ${cy + (expression === "tender" ? 5.9 : 6.4)} ${cx + (isFront ? 3.2 : -2.1 * dir)} ${cy + 4.3}`}
          fill="none"
          stroke="#8a382c"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      )}

      {/* Facial Hair */}
      {(beard === "mustache" || beard === "silver-mustache") && !isFront && (
        <path
          d={`M${cx - 8.2 * dir} ${cy + 2.8} Q${cx - 5.5 * dir} ${cy + 1.5} ${cx - 2.5 * dir} ${cy + 3.2}`}
          fill="none"
          stroke={beard === "silver-mustache" ? "#d9d2cc" : hairColor}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      )}
      {beard === "full-beard" && !isFront && (
        <path
          d={`M${cx - 8 * dir} ${cy + 2.5} Q${cx - 6 * dir} ${cy + 10.5} ${cx + 2 * dir} ${cy + 9.5} Q${cx + 5.5 * dir} ${cy + 6} ${cx + 4.5 * dir} ${cy + 2} Q${cx} ${cy + 5.5} ${cx - 4 * dir} ${cy + 4.8} Z`}
          fill={hairColor}
          fillOpacity="0.92"
        />
      )}
    </g>
  );
}

/** Shaped human palm & fingers */
export function ArticulatedHand({
  x,
  y,
  rotate = 0,
  fill,
  ring = false,
  henna = false,
}: {
  x: number;
  y: number;
  rotate?: number;
  fill: string;
  ring?: boolean;
  henna?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <path
        d="M-3 -2 Q0 -4.5 3.8 -2.5 L5.4 0.2 Q4.2 3.2 0.5 3.4 L-2.8 2.2 Z"
        fill={fill}
        stroke="#b67247"
        strokeWidth="0.55"
      />
      <path
        d="M-1 -2.5 Q-2.8 -5.2 -0.5 -5.5 Q1 -4.2 1 -2.2"
        fill={fill}
        stroke="#b67247"
        strokeWidth="0.5"
      />
      {henna && (
        <g fill="#7c2814" fillOpacity="0.72">
          <circle cx="0.6" cy="0.2" r="1.2" />
          <circle cx="3.1" cy="-0.6" r="0.6" />
          <circle cx="2.7" cy="1.2" r="0.6" />
        </g>
      )}
      {ring && (
        <circle
          cx="3.5"
          cy="-1.1"
          r="1.35"
          fill="#fae095"
          stroke="#b68024"
          strokeWidth="0.6"
        />
      )}
    </g>
  );
}

/**
 * Multi-jointed standing Groom Jugal SVG (viewBox 140x210).
 * Wrap in `transform="scale(-1, 1)"` or pass `facing="right" | "left"`.
 * Exposes `data-rig` attributes for independent GSAP limb & head choreography.
 */
export function RiggedGroom({
  prefix,
  facing = "right",
  walking = false,
  sehra = false,
  haldiCheek = false,
  expression = "smile",
  roleAttr = "groom",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  facing?: "left" | "right";
  walking?: boolean;
  sehra?: boolean;
  haldiCheek?: boolean;
  expression?: "smile" | "laugh" | "tender";
  roleAttr?: string;
  className?: string;
}) {
  const flip = facing === "right" ? "translate(140, 0) scale(-1, 1)" : undefined;

  return (
    <svg
      viewBox="0 0 140 210"
      className={className}
      data-actor={roleAttr}
      aria-label="Groom Jugal in ivory and antique-gold royal sherwani"
    >
      <SceneSharedDefs prefix={prefix} />
      <g transform={flip}>
        <ellipse cx="70" cy="198" rx="28" ry="5" fill="#6b3e22" fillOpacity="0.2" />

        {/* Far Leg */}
        <g
          data-rig="leg-far"
          style={
            walking
              ? { ...jt(73, 128), animation: "storyWalkThighBack 1.3s ease-in-out infinite" }
              : jt(73, 128)
          }
        >
          <path d="M68 126 L73 160 L81 159 L77 126 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <g
            style={
              walking
                ? { ...jt(77, 160), animation: "storyWalkShin 1.3s ease-in-out infinite" }
                : jt(77, 160)
            }
          >
            <path d="M73 159 L74 191 L81 191 L81 159 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
            <path d="M66 190 L82 190 L82 196 L64 196 Z" fill="#8c1238" stroke="#e8cb83" strokeWidth="0.7" />
          </g>
        </g>

        {/* Near Leg */}
        <g
          data-rig="leg-near"
          style={
            walking
              ? { ...jt(64, 128), animation: "storyWalkThighFront 1.3s ease-in-out infinite" }
              : jt(64, 128)
          }
        >
          <path d="M58 126 L57 160 L66 160 L69 126 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b294" strokeWidth="0.8" />
          <g
            style={
              walking
                ? { ...jt(61, 160), animation: "storyWalkShin 1.3s ease-in-out -0.65s infinite" }
                : jt(61, 160)
            }
          >
            <path d="M57 159 L57 191 L65 191 L66 159 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b294" strokeWidth="0.8" />
            <path d="M49 190 L66 190 L66 196 L47 196 Z" fill="#9e143f" stroke="#fae095" strokeWidth="0.7" />
          </g>
        </g>

        {/* Upper Body & Ivory Gold Sherwani */}
        <g data-rig="torso" style={{ ...jt(68, 125), animation: "storyTorsoBreathe 3.4s ease-in-out infinite" }}>
          {/* Far Arm */}
          <g data-rig="arm-far" style={jt(59, 76)}>
            <path d="M59 76 L49 93" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="7.8" strokeLinecap="round" />
            <g data-rig="forearm-far" style={jt(49, 93)}>
              <path d="M49 93 L38 104" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="6.8" strokeLinecap="round" />
              <ArticulatedHand x={37} y={105} rotate={-22} fill={`url(#${prefix}-skin-far)`} />
            </g>
          </g>

          {/* Sherwani Coat */}
          <path
            d="M54 70 Q68 65 82 72 L85 148 Q68 153 51 146 Z"
            fill={`url(#${prefix}-ivory)`}
            stroke="#c6963a"
            strokeWidth="1.05"
          />
          <path d="M62 72 L62 146" stroke={`url(#${prefix}-gold)`} strokeWidth="1.6" />
          {[80, 90, 100, 110].map((by) => (
            <circle key={by} cx="62" cy={by} r="1.4" fill="#c6963a" />
          ))}

          {/* Crimson Velvet Stole */}
          <g data-rig="stole" style={{ ...jt(75, 72), animation: "storyFabricSway 3.6s ease-in-out infinite" }}>
            <path
              d="M74 71 Q86 85 88 124 Q80 128 74 114 Z"
              fill={`url(#${prefix}-crimson)`}
              stroke="#fae095"
              strokeWidth="1"
            />
          </g>

          {/* Pearl Kantha Necklace */}
          <path d="M58 72 Q66 83 74 72" fill="none" stroke="#fae095" strokeWidth="2.2" />
          <path d="M57 74 Q66 87 75 74" fill="none" stroke="#d81e5b" strokeWidth="1.2" />

          {/* Expressive Head & Royal Wedding Safa */}
          <g data-rig="head" style={jt(67, 65)}>
            <ExpressiveHumanFace
              cx={66}
              cy={51}
              skinId={`${prefix}-skin`}
              facing="left"
              expression={expression}
              beard="clean"
            />
            {haldiCheek && (
              <ellipse cx="62" cy="54" rx="3.5" ry="2.2" fill="#f3b21b" fillOpacity="0.82" />
            )}
            {/* Safa Turban */}
            <path
              d="M55 46 Q57 29 73 30 Q82 34 80 48 Q68 49 55 46 Z"
              fill={`url(#${prefix}-rani)`}
              stroke="#fae095"
              strokeWidth="1.1"
            />
            <path d="M57 40 Q69 35 79 42" fill="none" stroke={`url(#${prefix}-gold)`} strokeWidth="2" />
            <path d="M78 46 Q87 55 86 68" fill="none" stroke="#c91852" strokeWidth="4.4" strokeLinecap="round" />
            {/* Kalgi Plume */}
            <path d="M59 34 Q53 20 62 19 Q66 25 63 34 Z" fill="#fae095" stroke="#b68024" strokeWidth="0.7" />
            <circle cx="60" cy="34" r="2.2" fill="#d81e5b" stroke="#fae095" strokeWidth="0.7" />
            {sehra && (
              <g stroke="#fff6dd" strokeWidth="0.95" strokeDasharray="1.5 2">
                <line x1="56" y1="46" x2="54" y2="66" />
                <line x1="60" y1="47" x2="58" y2="67" />
                <line x1="64" y1="47" x2="62" y2="67" />
              </g>
            )}
          </g>

          {/* Near Arm (Controllable for ring exchange / garland / namaste) */}
          <g data-rig="arm-near" style={jt(73, 76)}>
            <path d="M73 76 L79 93" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="8.2" strokeLinecap="round" />
            <g data-rig="forearm-near" style={jt(79, 93)}>
              <path d="M79 93 L64 103" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="7.2" strokeLinecap="round" />
              <ArticulatedHand x={63} y={103} rotate={-18} fill={`url(#${prefix}-skin)`} />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Multi-jointed Bride Avni SVG (viewBox 150x210).
 * Supports standing or seated (for Mehendi) and left/right orientation.
 */
export function RiggedBride({
  prefix,
  facing = "left",
  mode = "standing",
  haldiCheek = false,
  hennaHands = false,
  expression = "smile",
  roleAttr = "bride",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  facing?: "left" | "right";
  mode?: "standing" | "seated";
  haldiCheek?: boolean;
  hennaHands?: boolean;
  expression?: "smile" | "laugh" | "tender";
  roleAttr?: string;
  className?: string;
}) {
  const flip = facing === "right" ? "translate(150, 0) scale(-1, 1)" : undefined;
  const isSeated = mode === "seated";

  return (
    <svg
      viewBox="0 0 150 210"
      className={className}
      data-actor={roleAttr}
      aria-label="Bride Avni in crimson and rani-pink embroidered bridal lehenga"
    >
      <SceneSharedDefs prefix={prefix} />
      <g transform={flip}>
        <ellipse cx="75" cy="198" rx={isSeated ? 38 : 34} ry="5.5" fill="#6b3e22" fillOpacity="0.19" />

        {/* Gold Juttis (Standing) */}
        {!isSeated && (
          <g>
            <path d="M56 188 L68 188 L68 195 L53 195 Z" fill="#fae095" stroke="#a7721b" strokeWidth="0.7" />
            <path d="M74 188 L86 188 L87 195 L72 195 Z" fill="#e8cb83" stroke="#a7721b" strokeWidth="0.7" />
          </g>
        )}

        <g data-rig="torso" style={{ ...jt(75, 125), animation: "storyTorsoBreathe 3.6s ease-in-out infinite" }}>
          {/* Trailing Veil / Dupatta */}
          <g data-rig="dupatta" style={{ ...jt(82, 68), animation: "storyFabricSway 3.9s ease-in-out infinite" }}>
            <path
              d="M78 43 Q106 56 116 104 Q122 142 108 166 Q94 146 90 112 Q84 82 72 68 Z"
              fill={`url(#${prefix}-rani)`}
              fillOpacity="0.88"
              stroke="#fae095"
              strokeWidth="1.2"
            />
          </g>

          {/* Far Arm */}
          <g data-rig="arm-far" style={jt(63, 79)}>
            <path d="M63 79 L52 95" fill="none" stroke={`url(#${prefix}-skin-far)`} strokeWidth="6" strokeLinecap="round" />
            <g data-rig="forearm-far" style={jt(52, 95)}>
              <path d="M52 95 L42 105" fill="none" stroke={`url(#${prefix}-skin-far)`} strokeWidth="5.4" strokeLinecap="round" />
              {/* Chooda Bangles */}
              <path d="M44 102 L47 100" stroke="#fff7e2" strokeWidth="2.5" />
              <path d="M46 100 L49 98" stroke="#d81e5b" strokeWidth="2" />
              <ArticulatedHand x={41} y={106} rotate={-20} fill={`url(#${prefix}-skin-far)`} henna={hennaHands} />
            </g>
          </g>

          {/* Multi-layered Flaring Bridal Lehenga Skirt */}
          <g data-rig="lehenga" style={jt(74, 112)}>
            {isSeated ? (
              <path
                d="M58 110 Q74 114 90 110 L114 176 Q75 186 42 174 Z"
                fill={`url(#${prefix}-crimson)`}
                stroke="#fae095"
                strokeWidth="1.2"
              />
            ) : (
              <path
                d="M59 109 Q74 113 88 109 L105 187 Q74 196 44 187 Z"
                fill={`url(#${prefix}-crimson)`}
                stroke="#fae095"
                strokeWidth="1.2"
              />
            )}
            {/* Zari Pleats & Hem */}
            <path
              d={isSeated ? "M44 168 Q75 178 112 169" : "M46 179 Q74 188 103 179"}
              fill="none"
              stroke={`url(#${prefix}-gold)`}
              strokeWidth="3.2"
            />
            <path
              d={isSeated ? "M67 115 L58 168 M75 115 L75 171 M83 115 L94 168" : "M67 113 L56 179 M74 114 L74 181 M81 113 L92 179"}
              fill="none"
              stroke="#fae095"
              strokeOpacity="0.35"
              strokeWidth="1.1"
            />
          </g>

          {/* Embroidered Choli Blouse & Necklace */}
          <path
            d="M59 73 Q74 69 87 75 L88 106 Q73 110 59 105 Z"
            fill={`url(#${prefix}-rani)`}
            stroke="#fae095"
            strokeWidth="1.05"
          />
          <path d="M64 74 Q72 86 81 75" fill="none" stroke="#fae095" strokeWidth="2.4" />
          <path d="M62 76 Q72 91 83 77" fill="none" stroke="#e8cb83" strokeWidth="1.3" />

          {/* Draped Front Dupatta Sash */}
          <path
            d="M60 74 Q74 96 92 126"
            fill="none"
            stroke="#f7c4d6"
            strokeWidth="4.6"
            strokeOpacity="0.86"
          />
          <path
            d="M60 74 Q74 96 92 126"
            fill="none"
            stroke="#fae095"
            strokeWidth="1.1"
          />

          {/* Expressive Bridal Face, Hair Bun, Maang Tikka & Nath */}
          <g data-rig="head" style={jt(72, 65)}>
            <ExpressiveHumanFace
              cx={71}
              cy={51}
              skinId={`${prefix}-skin`}
              facing="left"
              expression={expression}
              bindi={true}
              maangTikka={true}
              noseRing={true}
            />
            {haldiCheek && (
              <ellipse cx="67" cy="54" rx="3.4" ry="2.1" fill="#f3b21b" fillOpacity="0.82" />
            )}
            {/* Bridal Hair & Floral Gajra Bun */}
            <path d="M64 43 Q73 36 82 46 Q82 57 77 59 Q77 48 64 43 Z" fill="#240a11" />
            <circle cx="83" cy="50" r="5.5" fill="#240a11" />
            <path
              d="M79 44 Q87 46 88 54"
              fill="none"
              stroke="#fff6e6"
              strokeWidth="2.6"
              strokeDasharray="1.5 2"
              strokeLinecap="round"
            />
            {/* Odhani Head Veil */}
            <path
              d="M63 41 Q75 33 88 45 Q91 58 84 68"
              fill="none"
              stroke={`url(#${prefix}-crimson)`}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path d="M63 41 Q75 33 88 45" fill="none" stroke="#fae095" strokeWidth="1.2" />
          </g>

          {/* Near Arm (Controllable for ring exchange / garland / mehendi inspect) */}
          <g data-rig="arm-near" style={jt(79, 79)}>
            <path d="M79 79 L83 95" fill="none" stroke={`url(#${prefix}-skin)`} strokeWidth="6.2" strokeLinecap="round" />
            <g data-rig="forearm-near" style={jt(83, 95)}>
              <path d="M83 95 L68 104" fill="none" stroke={`url(#${prefix}-skin)`} strokeWidth="5.6" strokeLinecap="round" />
              {/* Bridal Chooda */}
              <path d="M70 102 L73 100" stroke="#fff7e2" strokeWidth="2.6" />
              <path d="M72 100 L75 98" stroke="#d81e5b" strokeWidth="2.2" />
              <ArticulatedHand x={67} y={104} rotate={-15} fill={`url(#${prefix}-skin)`} henna={hennaHands} />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Configurable Family Member / Guest SVG (viewBox 130x200).
 * Supports saree-aunt, elder-uncle, young-guest, clapping, cheering, or carrying tray/garland/banner.
 */
export function RiggedGuest({
  prefix,
  gender = "male",
  facing = "left",
  action = "clapping",
  attire = "crimson",
  beard = "clean",
  elder = false,
  walking = false,
  roleAttr = "guest",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  gender?: "male" | "female";
  facing?: "left" | "right";
  action?: "clapping" | "cheering" | "carrying" | "resting";
  attire?: "crimson" | "rani" | "saffron" | "emerald" | "indigo" | "ivory";
  beard?: "clean" | "mustache" | "silver-mustache";
  elder?: boolean;
  walking?: boolean;
  roleAttr?: string;
  className?: string;
}) {
  const flip = facing === "right" ? "translate(130, 0) scale(-1, 1)" : undefined;
  const hairColor = elder ? "#7b706d" : "#240a11";
  const attireGrad = `url(#${prefix}-${attire})`;

  if (gender === "female") {
    return (
      <svg
        viewBox="0 0 130 200"
        className={className}
        data-actor={roleAttr}
        aria-label="Wedding family member celebrating"
      >
        <SceneSharedDefs prefix={prefix} />
        <g transform={flip}>
          <ellipse cx="64" cy="188" rx="25" ry="4.5" fill="#6b3e22" fillOpacity="0.17" />
          <g data-rig="torso" style={{ ...jt(64, 120), animation: "storyTorsoBreathe 3.2s ease-in-out infinite" }}>
            {/* Saree Pallu */}
            <g data-rig="pallu" style={{ ...jt(70, 76), animation: "storyFabricSway 3.5s ease-in-out infinite" }}>
              <path d="M70 72 Q91 84 95 123 Q83 129 75 110 Z" fill={attireGrad} stroke="#fae095" strokeWidth="1" />
            </g>
            {/* Saree Skirt */}
            <path d="M52 70 Q65 66 78 72 L83 180 Q63 185 45 178 L49 108 Z" fill={attireGrad} stroke="#fae095" strokeWidth="1.05" />
            <path d="M51 70 Q65 92 79 122" fill="none" stroke="#fae095" strokeWidth="2.4" />
            <path d="M46 173 Q63 179 81 173" fill="none" stroke="#fff0bb" strokeWidth="2.4" />

            {/* Arms */}
            <g
              data-rig="arm-far"
              style={
                action === "clapping"
                  ? { ...jt(55, 79), animation: "storyClapLeft 0.9s ease-in-out infinite" }
                  : jt(55, 79)
              }
            >
              <path d="M55 78 L43 87 L37 81" fill="none" stroke={`url(#${prefix}-skin-far)`} strokeWidth="5.2" strokeLinecap="round" />
              <ArticulatedHand x={36} y={80} rotate={-25} fill={`url(#${prefix}-skin-far)`} />
            </g>
            <g
              data-rig="arm-near"
              style={
                action === "clapping"
                  ? { ...jt(69, 79), animation: "storyClapRight 0.9s ease-in-out infinite" }
                  : jt(69, 79)
              }
            >
              <path d="M69 78 L54 90 L41 82" fill="none" stroke={`url(#${prefix}-skin)`} strokeWidth="5.4" strokeLinecap="round" />
              <ArticulatedHand x={40} y={81} rotate={-15} fill={`url(#${prefix}-skin)`} />
            </g>

            {/* Face & Hair */}
            <g data-rig="head" style={jt(62, 64)}>
              <ExpressiveHumanFace
                cx={61}
                cy={50}
                skinId={`${prefix}-skin`}
                facing="left"
                expression="laugh"
                bindi={true}
                hairColor={hairColor}
              />
              <path d="M54 43 Q62 36 71 45 Q71 55 66 57 Q66 48 54 43 Z" fill={hairColor} />
              <circle cx="71" cy="50" r="4.8" fill={hairColor} />
            </g>
          </g>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 130 200"
      className={className}
      data-actor={roleAttr}
      aria-label="Wedding guest celebrating"
    >
      <SceneSharedDefs prefix={prefix} />
      <g transform={flip}>
        <ellipse cx="64" cy="188" rx="25" ry="4.5" fill="#6b3e22" fillOpacity="0.18" />

        {/* Legs */}
        <g
          data-rig="leg-far"
          style={
            walking
              ? { ...jt(66, 122), animation: "storyWalkThighBack 1.3s ease-in-out infinite" }
              : jt(66, 122)
          }
        >
          <path d="M62 120 L66 153 L74 152 L70 120 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M66 151 L67 182 L74 182 L74 151 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M60 181 L75 181 L75 187 L58 187 Z" fill="#6b0d29" />
        </g>
        <g
          data-rig="leg-near"
          style={
            walking
              ? { ...jt(57, 122), animation: "storyWalkThighFront 1.3s ease-in-out infinite" }
              : jt(57, 122)
          }
        >
          <path d="M51 120 L50 153 L59 153 L62 120 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M50 152 L49 182 L57 182 L59 152 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M42 181 L59 181 L59 187 L40 187 Z" fill="#8c1238" />
        </g>

        <g data-rig="torso" style={{ ...jt(62, 120), animation: "storyTorsoBreathe 3.1s ease-in-out infinite" }}>
          <path d="M49 69 Q63 64 77 70 L79 130 Q62 134 48 128 Z" fill={`url(#${prefix}-ivory)`} stroke="#b69f80" strokeWidth="0.85" />
          <path d="M50 70 Q63 66 75 71 L76 108 Q62 111 49 106 Z" fill={attireGrad} stroke="#fae095" strokeWidth="0.9" />

          {/* Arms */}
          {action === "cheering" ? (
            <>
              <g data-rig="arm-far" style={jt(55, 73)}>
                <path d="M55 73 L42 58 L39 39" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="6.8" strokeLinecap="round" />
                <ArticulatedHand x={39} y={37} rotate={-80} fill={`url(#${prefix}-skin)`} />
              </g>
              <g data-rig="arm-near" style={jt(71, 75)}>
                <path d="M71 75 L76 90 L64 99" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="6.8" strokeLinecap="round" />
                <ArticulatedHand x={63} y={99} rotate={-25} fill={`url(#${prefix}-skin)`} />
              </g>
            </>
          ) : (
            <>
              <g
                data-rig="arm-far"
                style={
                  action === "clapping"
                    ? { ...jt(55, 75), animation: "storyClapLeft 0.85s ease-in-out infinite" }
                    : jt(55, 75)
                }
              >
                <path d="M55 75 L45 87 L39 80" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="6.8" strokeLinecap="round" />
                <ArticulatedHand x={38} y={79} rotate={-25} fill={`url(#${prefix}-skin-far)`} />
              </g>
              <g
                data-rig="arm-near"
                style={
                  action === "clapping"
                    ? { ...jt(70, 75), animation: "storyClapRight 0.85s ease-in-out infinite" }
                    : jt(70, 75)
                }
              >
                <path d="M70 75 L57 90 L44 81" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="7.1" strokeLinecap="round" />
                <ArticulatedHand x={43} y={80} rotate={-15} fill={`url(#${prefix}-skin)`} />
              </g>
            </>
          )}

          <g data-rig="head" style={jt(61, 63)}>
            <ExpressiveHumanFace
              cx={60}
              cy={50}
              skinId={`${prefix}-skin`}
              facing="left"
              beard={beard}
              hairColor={hairColor}
              expression="laugh"
            />
            <path d="M53 44 Q60 35 70 43 Q70 49 67 50 Q65 43 53 44 Z" fill={hairColor} />
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Articulated Folk / Sangeet Dancer (viewBox 140x200).
 * Distinct Rajasthani ghagra-choli or male dhol-folk/bhangra outfits with independent rhythms.
 */
export function RiggedDancer({
  prefix,
  gender,
  facing = "left",
  danceStyle = "rajasthani",
  attire = "rani",
  duration = 1.35,
  phaseDelay = 0,
  roleAttr = "dancer",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  gender: "female" | "male";
  facing?: "left" | "right";
  danceStyle?: "rajasthani" | "bollywood" | "traditional";
  attire?: "crimson" | "rani" | "saffron" | "emerald" | "indigo";
  duration?: number;
  phaseDelay?: number;
  roleAttr?: string;
  className?: string;
}) {
  const flip = facing === "right" ? "translate(140, 0) scale(-1, 1)" : undefined;
  const attireGrad = `url(#${prefix}-${attire})`;

  if (gender === "female") {
    const dupattaColor = attire === "rani" ? "#f9c6d7" : attire === "saffron" ? `url(#${prefix}-crimson)` : "#fae095";
    return (
      <svg viewBox="0 0 140 200" className={className} data-actor={roleAttr} aria-label="Indian wedding female dancer">
        <SceneSharedDefs prefix={prefix} />
        <g transform={flip}>
          <ellipse cx="68" cy="188" rx="31" ry="5" fill="#6b3e22" fillOpacity="0.18" />
          <g style={{ ...jt(68, 120), animation: `storyDanceBounce ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
            {/* Billowing Dupatta */}
            <g style={{ ...jt(74, 72), animation: `storyFabricSway ${duration * 1.15}s ease-in-out ${phaseDelay}s infinite` }}>
              <path
                d="M73 66 Q102 74 114 111 Q120 138 106 154 Q93 136 90 112 Q81 88 68 78 Z"
                fill={dupattaColor}
                fillOpacity="0.9"
                stroke="#fae095"
                strokeWidth="1.05"
              />
            </g>

            {/* Swirling Multi-Pleat Rajasthani Ghagra Skirt */}
            <g style={{ ...jt(67, 108), animation: `storyGhagraTwirl ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
              <path
                d="M54 106 Q68 110 81 106 L101 180 Q68 190 36 180 Z"
                fill={attireGrad}
                stroke="#fae095"
                strokeWidth="1.2"
              />
              {/* Mirror-Work & Gota Patti Skirt Bands */}
              <path d="M40 166 Q68 176 96 166" fill="none" stroke="#fae095" strokeWidth="2.6" />
              <path d="M44 150 Q68 159 92 150" fill="none" stroke="#fff3cd" strokeWidth="1.3" strokeDasharray="3 3" />
              {[49, 61, 74, 86].map((mx) => (
                <circle key={mx} cx={mx} cy="173" r="1.6" fill="#fffaf0" />
              ))}
            </g>

            {/* Choli */}
            <path d="M55 70 Q68 66 80 71 L81 105 Q68 108 55 104 Z" fill={`url(#${prefix}-crimson)`} stroke="#fae095" strokeWidth="1" />

            {/* Expressive Dance Arms */}
            <g
              data-rig="arm-far"
              style={{
                ...jt(57, 74),
                animation: `storyShoulderShimmy ${duration * 0.9}s ease-in-out ${phaseDelay}s infinite`,
              }}
            >
              <path
                d={danceStyle === "bollywood" ? "M57 74 L41 61 L35 42" : "M57 74 L42 66 L36 52"}
                fill="none"
                stroke={`url(#${prefix}-skin-far)`}
                strokeWidth="5.4"
                strokeLinecap="round"
              />
              <ArticulatedHand
                x={35}
                y={danceStyle === "bollywood" ? 41 : 51}
                rotate={-50}
                fill={`url(#${prefix}-skin-far)`}
              />
            </g>
            <g
              data-rig="arm-near"
              style={{
                ...jt(76, 74),
                animation: `storyShoulderShimmy ${duration * 0.9}s ease-in-out ${phaseDelay - 0.3}s infinite`,
              }}
            >
              <path
                d={danceStyle === "traditional" ? "M76 74 L89 88 L76 99" : "M76 74 L91 65 L96 47"}
                fill="none"
                stroke={`url(#${prefix}-skin)`}
                strokeWidth="5.6"
                strokeLinecap="round"
              />
              <ArticulatedHand
                x={danceStyle === "traditional" ? 75 : 96}
                y={danceStyle === "traditional" ? 100 : 46}
                rotate={danceStyle === "traditional" ? -15 : 40}
                fill={`url(#${prefix}-skin)`}
              />
            </g>

            {/* Face + Borla/Tikka */}
            <g data-rig="head" style={jt(67, 60)}>
              <ExpressiveHumanFace
                cx={66}
                cy={49}
                skinId={`${prefix}-skin`}
                facing="left"
                expression="laugh"
                bindi={true}
                maangTikka={true}
              />
              <path d="M59 42 Q67 35 76 44 Q76 54 71 56 Q71 47 59 42 Z" fill="#240a11" />
              <circle cx="76" cy="49" r="4.6" fill="#240a11" />
            </g>
          </g>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 140 200" className={className} data-actor={roleAttr} aria-label="Indian wedding male dancer">
      <SceneSharedDefs prefix={prefix} />
      <g transform={flip}>
        <ellipse cx="68" cy="188" rx="28" ry="5" fill="#6b3e22" fillOpacity="0.19" />
        {/* Legs */}
        <g style={{ ...jt(70, 122), animation: `storyWalkThighBack ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M66 120 L71 153 L79 152 L75 120 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M71 152 L72 182 L79 182 L79 152 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M65 181 L80 181 L80 187 L62 187 Z" fill="#8c1238" />
        </g>
        <g style={{ ...jt(61, 122), animation: `storyWalkThighFront ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M55 120 L53 153 L62 153 L66 120 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M53 152 L52 182 L60 182 L62 152 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M45 181 L61 181 L61 187 L43 187 Z" fill="#b81d4d" stroke="#fae095" strokeWidth="0.6" />
        </g>

        <g style={{ ...jt(66, 120), animation: `storyDanceBounce ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M52 69 Q66 64 80 70 L82 129 Q65 133 50 127 Z" fill={`url(#${prefix}-ivory)`} stroke="#cbb596" strokeWidth="0.9" />
          <path d="M53 70 Q66 66 78 71 L79 109 Q65 112 52 107 Z" fill={attireGrad} stroke="#fae095" strokeWidth="0.95" />

          {/* Arms */}
          <g style={{ ...jt(57, 74), animation: `storyShoulderShimmy ${duration * 0.85}s ease-in-out ${phaseDelay}s infinite` }}>
            <path d="M57 74 L43 59 L38 39" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="7.2" strokeLinecap="round" />
            <ArticulatedHand x={38} y={37} rotate={-75} fill={`url(#${prefix}-skin-far)`} />
          </g>
          <g style={{ ...jt(73, 74), animation: `storyShoulderShimmy ${duration * 0.85}s ease-in-out ${phaseDelay - 0.25}s infinite` }}>
            <path
              d={danceStyle === "rajasthani" ? "M73 74 L88 60 L94 42" : "M73 74 L86 58 L81 38"}
              fill="none"
              stroke={`url(#${prefix}-ivory)`}
              strokeWidth="7.6"
              strokeLinecap="round"
            />
            <ArticulatedHand
              x={danceStyle === "rajasthani" ? 94 : 81}
              y={danceStyle === "rajasthani" ? 40 : 36}
              rotate={-90}
              fill={`url(#${prefix}-skin)`}
            />
          </g>

          <g data-rig="head" style={jt(65, 62)}>
            <ExpressiveHumanFace
              cx={64}
              cy={50}
              skinId={`${prefix}-skin`}
              facing="left"
              expression="laugh"
              beard="mustache"
            />
            <path d="M54 45 Q56 30 71 31 Q79 35 77 47 Q66 48 54 45 Z" fill="#e59a28" stroke="#fae095" strokeWidth="1.05" />
            <path d="M75 45 Q84 53 83 66" fill="none" stroke="#e59a28" strokeWidth="4.2" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Dhol Player SVG with independent left (tilli) & right (dagga) drumstick animations.
 */
export function RiggedDholPlayer({
  prefix,
  facing = "left",
  attire = "saffron",
  beatDuration = 1.05,
  phaseDelay = 0,
  roleAttr = "dhol",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  facing?: "left" | "right";
  attire?: "saffron" | "emerald" | "crimson";
  beatDuration?: number;
  phaseDelay?: number;
  roleAttr?: string;
  className?: string;
}) {
  const flip = facing === "right" ? "translate(135, 0) scale(-1, 1)" : undefined;

  return (
    <svg viewBox="0 0 135 200" className={className} data-actor={roleAttr} aria-label="Dhol musician playing wedding beats">
      <SceneSharedDefs prefix={prefix} />
      <g transform={flip}>
        <ellipse cx="66" cy="188" rx="28" ry="5" fill="#6b3e22" fillOpacity="0.2" />
        {/* Legs */}
        <g style={{ ...jt(68, 122), animation: `storyWalkThighBack ${beatDuration * 1.4}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M64 120 L68 153 L76 152 L73 120 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M68 151 L69 182 L76 182 L76 151 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M62 181 L77 181 L77 187 L59 187 Z" fill="#70102d" />
        </g>
        <g style={{ ...jt(59, 122), animation: `storyWalkThighFront ${beatDuration * 1.4}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M53 120 L52 153 L61 153 L64 120 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b294" strokeWidth="0.8" />
          <path d="M52 152 L52 182 L60 182 L61 152 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b294" strokeWidth="0.8" />
          <path d="M45 181 L61 181 L61 187 L43 187 Z" fill="#9e143f" stroke="#fae095" strokeWidth="0.7" />
        </g>

        <g style={{ ...jt(64, 120), animation: `storyDanceBounce ${beatDuration}s ease-in-out ${phaseDelay}s infinite` }}>
          {/* Far Left Arm (Tilli Stick) */}
          <g style={{ ...jt(57, 76), animation: `storyDholLeft ${beatDuration * 0.65}s ease-in-out ${phaseDelay}s infinite` }}>
            <path d="M57 76 L45 89 L42 99" fill="none" stroke={`url(#${prefix}-${attire})`} strokeWidth="7.2" strokeLinecap="round" />
            <ArticulatedHand x={41} y={100} rotate={-40} fill={`url(#${prefix}-skin-far)`} />
            <line x1="41" y1="100" x2="28" y2="117" stroke="#f7e2b6" strokeWidth="1.9" strokeLinecap="round" />
          </g>

          {/* Kurta & Bandi */}
          <path d="M49 69 Q64 65 78 71 L80 126 Q62 130 48 124 Z" fill={`url(#${prefix}-${attire})`} stroke="#a86411" strokeWidth="0.85" />
          <path d="M50 70 Q64 67 75 71 L75 106 Q62 109 49 104 Z" fill={`url(#${prefix}-crimson)`} stroke="#fae095" strokeWidth="0.95" />

          {/* Dhol Drum */}
          <g transform="rotate(-15 52 109)">
            <rect x="31" y="96" width="40" height="27" rx="4.5" fill="#7c3214" stroke="#fae095" strokeWidth="1.15" />
            <path d="M35 97 L41 122 L47 97 L53 122 L59 97 L65 122" fill="none" stroke="#d81e5b" strokeWidth="1.35" />
            <ellipse cx="31" cy="109.5" rx="4.8" ry="13.5" fill="#fbf2df" stroke="#c6963a" strokeWidth="1.05" />
            <ellipse cx="71" cy="109.5" rx="4.2" ry="13" fill="#f3e1c2" stroke="#c6963a" strokeWidth="1.05" />
          </g>

          {/* Near Right Arm (Dagga Stick) */}
          <g style={{ ...jt(70, 76), animation: `storyDholRight ${beatDuration}s ease-in-out ${phaseDelay}s infinite` }}>
            <path d="M70 76 L75 91 L62 102" fill="none" stroke={`url(#${prefix}-${attire})`} strokeWidth="7.8" strokeLinecap="round" />
            <ArticulatedHand x={61} y={102} rotate={-30} fill={`url(#${prefix}-skin)`} />
            <path d="M60 102 Q50 105 44 112" fill="none" stroke="#f2d694" strokeWidth="2.6" strokeLinecap="round" />
          </g>

          <g data-rig="head" style={jt(62, 64)}>
            <ExpressiveHumanFace cx={61} cy={51} skinId={`${prefix}-skin`} facing="left" beard="mustache" expression="laugh" />
            <path d="M51 46 Q53 31 68 32 Q76 36 74 48 Q63 49 51 46 Z" fill="#d81e5b" stroke="#fae095" strokeWidth="1.05" />
            <path d="M72 46 Q81 54 79 67" fill="none" stroke="#d81e5b" strokeWidth="4.2" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Graceful Indian Peacock with independent leg walk, sinuous neck, royal crest,
 * and controllable `[data-rig="feather-fan"]` iridescent tail plume.
 */
export function RiggedPeacock({
  prefix,
  facing = "right",
  fanOpen = true,
  roleAttr = "peacock",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  facing?: "left" | "right";
  fanOpen?: boolean;
  roleAttr?: string;
  className?: string;
}) {
  const flip = facing === "left" ? "translate(200, 0) scale(-1, 1)" : undefined;
  const featherAngles = [-64, -48, -32, -16, 0, 16, 32, 48, 64];

  return (
    <svg viewBox="0 0 200 185" className={className} data-actor={roleAttr} aria-label="Graceful Indian peacock">
      <SceneSharedDefs prefix={prefix} />
      <g transform={flip}>
        <ellipse cx="96" cy="175" rx="38" ry="5" fill="#4f3e24" fillOpacity="0.16" />

        {/* Expandable Iridescent Feather Fan */}
        <g
          data-rig="feather-fan"
          style={{
            ...jt(82, 128),
            transform: fanOpen ? "scale(1)" : "scale(0.18, 0.45)",
            opacity: fanOpen ? 1 : 0.35,
            animation: fanOpen ? "storyPeacockFeatherShimmer 4.2s ease-in-out infinite" : undefined,
          }}
        >
          {featherAngles.map((angle, idx) => (
            <g key={idx} transform={`translate(82, 128) rotate(${angle - 12})`}>
              <path
                d="M0 0 Q-8 -44 0 -86 Q8 -44 0 0 Z"
                fill={`url(#${prefix}-peacock)`}
                fillOpacity="0.88"
                stroke="#fae095"
                strokeWidth="0.7"
              />
              {/* Peacock Eye-Spot (Ocellus) */}
              <ellipse cx="0" cy="-76" rx="6.2" ry="8" fill="#177865" stroke="#e8cb83" strokeWidth="0.9" />
              <ellipse cx="0" cy="-76.5" rx="3.8" ry="5" fill="#143d73" />
              <circle cx="0" cy="-77" r="1.8" fill="#fae095" />
            </g>
          ))}
        </g>

        {/* Closed Tail Train (subtle trailing plume when fan closed) */}
        <path
          d="M72 128 Q40 144 18 162 Q42 159 68 143 Z"
          fill={`url(#${prefix}-peacock)`}
          stroke="#e8cb83"
          strokeWidth="0.9"
        />

        {/* Articulated Legs */}
        <g data-rig="leg-far" style={jt(96, 138)}>
          <path d="M96 138 L92 169 L87 173 M92 169 L98 173" fill="none" stroke="#a7721b" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <g data-rig="leg-near" style={jt(106, 138)}>
          <path d="M106 138 L109 170 L104 174 M109 170 L115 174" fill="none" stroke="#c6963a" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Sculpted Peacock Body & Wing */}
        <path
          d="M68 124 Q84 108 112 114 Q124 122 114 136 Q92 146 68 134 Z"
          fill={`url(#${prefix}-peacock)`}
          stroke="#e8cb83"
          strokeWidth="1"
        />
        <path d="M76 122 Q94 114 108 124 Q95 135 76 128 Z" fill="#1f6d60" stroke="#fae095" strokeWidth="0.8" />

        {/* Sinuous Articulated Neck, Head & Crown Crest */}
        <g data-rig="neck" style={{ ...jt(112, 118), animation: "storyPeacockNeck 3.4s ease-in-out infinite" }}>
          <path
            d="M111 119 Q124 98 126 76 Q128 65 136 63 Q142 64 141 72 Q134 74 133 84 Q130 106 118 124 Z"
            fill="#174c78"
            stroke="#73c2ad"
            strokeWidth="0.9"
          />
          {/* Beak */}
          <path d="M140 65 L149 68 L140 71 Z" fill="#e8cb83" />
          {/* Eye */}
          <circle cx="136.5" cy="66.5" r="1.4" fill="#ffffff" />
          <circle cx="136.8" cy="66.5" r="0.8" fill="#1b0710" />
          {/* 3-Feather Royal Crest */}
          <g stroke="#2fa393" strokeWidth="1.2">
            <line x1="133" y1="63" x2="128" y2="52" />
            <line x1="135" y1="63" x2="134" y2="50" />
            <line x1="137" y1="63" x2="140" y2="52" />
          </g>
          <circle cx="128" cy="51.5" r="1.7" fill="#fae095" />
          <circle cx="134" cy="49.5" r="1.7" fill="#fae095" />
          <circle cx="140" cy="51.5" r="1.7" fill="#fae095" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Groom Jugal on decorated White Ghodi (facing LEFT, viewBox 250x220)
 * with 4-beat two-segment leg cycle, arched neck, head nod, ear flick, tail swish.
 */
export function RiggedGroomOnHorse({
  prefix,
  roleAttr = "groom-horse",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  roleAttr?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 250 220" className={className} data-actor={roleAttr} aria-label="Groom Jugal riding decorated white horse">
      <SceneSharedDefs prefix={prefix} />
      <ellipse cx="122" cy="209" rx="72" ry="7" fill="#6b3e22" fillOpacity="0.22" />

      {/* Far Hind & Front Legs */}
      <g style={{ ...jt(164, 136), animation: "storyHorseLegUpper 2s ease-in-out -1s infinite" }}>
        <path d="M155 134 Q166 151 169 170 L158 171 Q154 154 147 138 Z" fill={`url(#${prefix}-ghodi-shade)`} stroke="#baa287" strokeWidth="0.9" />
        <g style={{ ...jt(163, 170), animation: "storyHorseHindLower 2s ease-in-out -1s infinite" }}>
          <path d="M158 169 L161 201 L168 201 L168 170 Z" fill={`url(#${prefix}-ghodi-shade)`} stroke="#baa287" strokeWidth="0.9" />
          <path d="M158 200 L169 200 L169 207 L156 207 Z" fill="#684d3d" />
        </g>
      </g>
      <g style={{ ...jt(80, 136), animation: "storyHorseLegUpper 2s ease-in-out -1.5s infinite" }}>
        <path d="M74 134 Q76 152 77 170 L86 170 Q86 152 87 135 Z" fill={`url(#${prefix}-ghodi-shade)`} stroke="#baa287" strokeWidth="0.9" />
        <g style={{ ...jt(81, 170), animation: "storyHorseFrontLower 2s ease-in-out -1.5s infinite" }}>
          <path d="M77 169 L75 201 L82 201 L85 169 Z" fill={`url(#${prefix}-ghodi-shade)`} stroke="#baa287" strokeWidth="0.9" />
          <path d="M73 200 L83 200 L83 207 L71 207 Z" fill="#684d3d" />
        </g>
      </g>

      {/* Horse Torso + Tail + Neck + Head + Groom */}
      <g style={{ ...jt(122, 130), animation: "storyTorsoBreathe 1s ease-in-out infinite" }}>
        <g style={{ ...jt(180, 108), animation: "storyHorseTail 1.85s ease-in-out infinite" }}>
          <path d="M179 109 Q204 114 208 144 Q212 168 201 180 Q192 167 192 146 Q190 126 175 115 Z" fill={`url(#${prefix}-ghodi)`} stroke="#c9b49b" strokeWidth="0.9" />
        </g>
        <path d="M65 116 Q72 99 98 100 L160 99 Q181 100 182 120 Q182 141 162 145 Q125 148 88 145 Q65 142 65 116 Z" fill={`url(#${prefix}-ghodi)`} stroke="#c7b299" strokeWidth="1" />
        <path d="M92 99 Q124 106 160 99 Q173 116 168 144 Q130 150 88 141 Q86 120 92 99 Z" fill={`url(#${prefix}-crimson)`} stroke="#fae095" strokeWidth="1.5" />

        {/* Neck & Head */}
        <g style={{ ...jt(78, 115), animation: "storyPeacockNeck 2s ease-in-out infinite" }}>
          <path d="M64 117 Q57 93 48 63 Q45 53 51 49 Q63 53 76 78 Q89 97 95 105 Z" fill={`url(#${prefix}-ghodi)`} stroke="#c7b299" strokeWidth="1" />
          <path d="M55 72 Q67 93 83 105" fill="none" stroke="#e59a28" strokeWidth="4.2" strokeLinecap="round" strokeDasharray="1 5" />
          <g style={{ ...jt(49, 55), animation: "storyPeacockNeck 2s ease-in-out -0.25s infinite" }}>
            <g style={{ ...jt(47, 48), animation: "storyHorseEar 4s ease-in-out infinite" }}>
              <path d="M46 49 L44 35 L52 44 Z" fill="#faf3e8" stroke="#c7b299" strokeWidth="0.9" />
            </g>
            <path d="M54 50 Q44 43 35 52 L19 71 Q15 78 21 83 Q28 86 37 79 L53 68 Q59 61 54 50 Z" fill={`url(#${prefix}-ghodi)`} stroke="#c7b299" strokeWidth="1" />
            <circle cx="40" cy="57" r="2" fill="#230810" />
            <path d="M31 54 Q26 39 36 37 Q40 44 36 53 Z" fill="#d81e5b" stroke="#fae095" strokeWidth="0.8" />
          </g>
        </g>

        {/* Groom Jugal Seated */}
        <g data-rig="groom-torso" style={{ ...jt(125, 102), animation: "storyTorsoBreathe 2s ease-in-out infinite" }}>
          <path d="M111 49 Q125 45 138 51 L141 104 Q124 109 109 102 Z" fill={`url(#${prefix}-ivory)`} stroke="#c6963a" strokeWidth="1" />
          <path d="M132 51 Q143 66 144 98 Q137 101 131 89 Z" fill={`url(#${prefix}-crimson)`} stroke="#fae095" strokeWidth="0.9" />
          <path d="M116 92 L106 119 L114 121 L123 95 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b294" strokeWidth="0.8" />
          <path d="M100 119 L114 119 L114 125 L98 125 Z" fill="#8c1238" stroke="#fae095" strokeWidth="0.7" />
          <path d="M126 56 L112 72 L99 66" fill="none" stroke={`url(#${prefix}-ivory)`} strokeWidth="7.5" strokeLinecap="round" />
          <ArticulatedHand x={98} y={66} rotate={-20} fill={`url(#${prefix}-skin)`} />
          <ExpressiveHumanFace cx={123} cy={35} skinId={`${prefix}-skin`} facing="left" expression="smile" />
          <path d="M113 30 Q115 15 130 16 Q138 19 136 32 Q125 33 113 30 Z" fill={`url(#${prefix}-rani)`} stroke="#fae095" strokeWidth="1" />
          <path d="M117 19 Q111 7 119 6 Q123 12 120 19 Z" fill="#fae095" />
          <g style={{ ...jt(114, 30), animation: "storyFabricSway 2.4s ease-in-out infinite" }} stroke="#fff6dd" strokeWidth="0.9" strokeDasharray="1.5 2">
            <line x1="114" y1="30" x2="112" y2="49" />
            <line x1="118" y1="31" x2="116" y2="50" />
          </g>
        </g>
      </g>

      {/* Near Hind & Front Legs */}
      <g style={{ ...jt(151, 136), animation: "storyHorseLegUpper 2s ease-in-out infinite" }}>
        <path d="M142 134 Q153 151 157 170 L146 171 Q142 154 134 138 Z" fill={`url(#${prefix}-ghodi)`} stroke="#c7b299" strokeWidth="0.95" />
        <g style={{ ...jt(151, 170), animation: "storyHorseHindLower 2s ease-in-out infinite" }}>
          <path d="M146 169 L149 201 L156 201 L156 170 Z" fill={`url(#${prefix}-ghodi)`} stroke="#c7b299" strokeWidth="0.95" />
          <path d="M146 200 L157 200 L157 207 L144 207 Z" fill="#5e4334" />
        </g>
      </g>
      <g style={{ ...jt(89, 136), animation: "storyHorseLegUpper 2s ease-in-out -0.5s infinite" }}>
        <path d="M83 134 Q85 152 86 170 L95 170 Q95 152 96 135 Z" fill={`url(#${prefix}-ghodi)`} stroke="#c7b299" strokeWidth="0.95" />
        <g style={{ ...jt(90, 170), animation: "storyHorseFrontLower 2s ease-in-out -0.5s infinite" }}>
          <path d="M86 169 L84 201 L91 201 L94 169 Z" fill={`url(#${prefix}-ghodi)`} stroke="#c7b299" strokeWidth="0.95" />
          <path d="M82 200 L92 200 L92 207 L80 207 Z" fill="#5e4334" />
        </g>
      </g>
    </svg>
  );
}
