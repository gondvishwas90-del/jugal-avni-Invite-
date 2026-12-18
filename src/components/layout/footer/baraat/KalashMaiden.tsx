import { BaraatSharedDefs, ExpressiveFaceLeft, ShapedHand, jt } from "./CharacterPrimitives";

/**
 * Leading Rajasthani welcome maiden facing LEFT:
 * dressed in gold-embroidered rani-pink Bandhani lehenga & translucent odhni veil,
 * balanced golden Mangal Kalash (coconut + mango leaves) on head,
 * articulated walking legs & feet grounded firmly on the courtyard floor.
 */
export function KalashMaiden({
  strideDuration = 1.15,
  phaseDelay = 0,
}: {
  strideDuration?: number;
  phaseDelay?: number;
}) {
  const dur = `${strideDuration}s`;
  const prefix = "kalash-m";

  return (
    <svg
      viewBox="0 0 132 224"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_12px_rgba(16,2,8,0.42)]"
      aria-label="Rajasthani maiden walking ahead carrying sacred Mangal Kalash"
    >
      <BaraatSharedDefs prefix={prefix} />
      <defs>
        <linearGradient id="kalash-brass-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0b5" />
          <stop offset="45%" stopColor="#e8b84b" />
          <stop offset="100%" stopColor="#a6721a" />
        </linearGradient>
      </defs>

      {/* Courtyard Contact Shadow */}
      <ellipse cx="64" cy="212" rx="34" ry="5" fill="#120208" fillOpacity="0.45" />

      {/* Back Articulated Walking Foot & Ghungroo Ankle */}
      <g
        style={{
          ...jt(68, 152),
          animation: `walkThighBack ${dur} ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <g
          style={{
            ...jt(70, 182),
            animation: `walkShinBendB ${dur} ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M67 174 L67 204 L74 204 L74 174 Z" fill={`url(#${prefix}-skin-far)`} />
          {/* Payal anklet + bare/mojari toe */}
          <ellipse cx="70.5" cy="202" rx="4.2" ry="1.6" fill="#fae095" />
          <path d="M59 204 Q56 207 58 210 L75 210 L74 204 Z" fill={`url(#${prefix}-skin-far)`} stroke="#9c5a3c" strokeWidth="0.6" />
        </g>
      </g>

      {/* Near Articulated Walking Foot */}
      <g
        style={{
          ...jt(58, 152),
          animation: `walkThighFront ${dur} ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <g
          style={{
            ...jt(56, 182),
            animation: `walkShinBendA ${dur} ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M53 174 L52 204 L59 204 L60 174 Z" fill={`url(#${prefix}-skin)`} />
          <ellipse cx="55.5" cy="202" rx="4.2" ry="1.6" fill="#fae095" />
          <path d="M44 204 Q41 207 43 210 L60 210 L59 204 Z" fill={`url(#${prefix}-skin)`} stroke="#9c5a3c" strokeWidth="0.6" />
        </g>
      </g>

      {/* Graceful Flowing Lehenga Skirt & Swaying Upper Body */}
      <g
        style={{
          ...jt(64, 150),
          animation: `femaleWalkBody ${dur} ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        {/* Flared Rani-Pink & Gold Bandhani Lehenga */}
        <path
          d="M49 124 L76 124 Q92 162 104 201 Q66 211 26 201 Q40 162 49 124 Z"
          fill={`url(#${prefix}-rani-silk)`}
          stroke="#fae095"
          strokeWidth="1.15"
        />
        {/* Vertical Gota-Patti Pleat Folds & Gold Dots */}
        <path
          d="M55 126 Q48 164 40 202 M63 126 Q62 166 61 204 M71 126 Q78 166 86 201"
          fill="none"
          stroke="#fae095"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        {[
          [48, 165],
          [60, 152],
          [73, 168],
          [53, 185],
          [79, 184],
          [67, 178],
        ].map(([bx, by], i) => (
          <circle key={i} cx={bx} cy={by} r="1.4" fill="#fae095" fillOpacity="0.88" />
        ))}
        {/* Wide Embroidered Golden Hem Border */}
        <path
          d="M30 193 Q66 203 100 193 L104 201 Q66 211 26 201 Z"
          fill={`url(#${prefix}-gold-zari)`}
          stroke="#75102d"
          strokeWidth="0.7"
        />
        <path
          d="M32 197 Q66 207 98 197"
          fill="none"
          stroke="#8c1238"
          strokeWidth="1.1"
          strokeDasharray="2.5 2.5"
        />

        {/* Emerald Green Choli Blouse & Gold Waistband */}
        <path
          d="M50 96 Q64 91 75 96 L76 125 Q63 128 49 124 Z"
          fill={`url(#${prefix}-emerald-silk)`}
          stroke="#fae095"
          strokeWidth="0.95"
        />
        <path d="M51 111 Q62 115 74 111" fill="none" stroke="#fae095" strokeOpacity="0.7" strokeWidth="1" />
        <rect x="49" y="122" width="27" height="4.5" rx="1.5" fill={`url(#${prefix}-gold-zari)`} />

        {/* Draped Bandhani Odhni Pallu Crossing Shoulder */}
        <path
          d="M49 95 Q64 114 78 138 L83 132 Q69 107 55 92 Z"
          fill={`url(#${prefix}-crimson-silk)`}
          stroke="#fae095"
          strokeWidth="1"
        />

        {/* Back/Right Graceful Arm Steadying Kalash Pot on Head */}
        <path
          d="M72 99 L88 86 L86 58"
          fill="none"
          stroke={`url(#${prefix}-skin)`}
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Gold Bangles on Kalash Wrist */}
        <path d="M84 65 L89 65 M84 68 L89 68" stroke="#fae095" strokeWidth="1.4" />
        <ShapedHand x={85} y={56} rotate={-25} fill={`url(#${prefix}-skin)`} />

        {/* Front/Left Delicate Hand Lifting Translucent Odhni Edge */}
        <path
          d="M51 98 L40 92 L37 76"
          fill="none"
          stroke={`url(#${prefix}-skin)`}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M36 80 L40 80 M36 83 L40 83" stroke="#fae095" strokeWidth="1.3" />
        <ShapedHand x={36} y={74} rotate={20} fill={`url(#${prefix}-skin)`} />

        {/* Graceful Profile Face, Borla Maang-Tikka, Necklace & Long Braid */}
        <ExpressiveFaceLeft cx={62} cy={78} skinId={`${prefix}-skin`} />
        <path
          d="M55 68 Q64 65 73 70 Q76 80 73 89 L78 92"
          fill="none"
          stroke="#1f1215"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Gold Borla & Necklace Haar */}
        <circle cx="53" cy="69" r="2.2" fill="#fae095" stroke="#9e143f" strokeWidth="0.6" />
        <path d="M55 95 Q62 103 70 95" fill="none" stroke="#fae095" strokeWidth="2.1" strokeDasharray="1.5 1.5" />

        {/* Sheer Veil Draped Over Crown & Cascading Behind */}
        <path
          d="M36 74 Q48 62 66 64 Q80 68 82 94 L77 122 Q72 95 69 75 Q55 70 36 74 Z"
          fill="#d81e5b"
          fillOpacity="0.62"
          stroke="#fae095"
          strokeWidth="1.15"
        />

        {/* Balanced Hammered Gold Mangal Kalash + Mango Leaves + Coconut */}
        <g style={{ ...jt(64, 62), animation: "kalashBalance 2.2s ease-in-out infinite" }}>
          {/* Emerald Mango Leaves Fan */}
          <path
            d="M55 37 Q47 26 53 24 Q58 29 59 37 M64 36 Q61 23 64 20 Q67 23 64 36 M73 37 Q80 26 75 24 Q69 29 69 37"
            fill="#1f8c66"
            stroke="#fae095"
            strokeWidth="0.8"
          />
          {/* Sacred Coconut */}
          <ellipse cx="64" cy="27" rx="7.5" ry="9" fill="#6f4324" stroke="#3c2110" strokeWidth="0.8" />
          <path d="M62 18 L64 14 L66 18" stroke="#8b5a34" strokeWidth="1.4" strokeLinecap="round" />
          {/* Ribbed Brass Kalash Pot */}
          <ellipse cx="64" cy="48" rx="14.5" ry="12" fill="url(#kalash-brass-gold)" stroke="#7b4e10" strokeWidth="1" />
          <path d="M51 47 Q64 52 77 47" fill="none" stroke="#8c1238" strokeWidth="1.4" strokeDasharray="2 2.5" />
          <path d="M55 37 H73 L70 34 H58 Z" fill="url(#kalash-brass-gold)" stroke="#7b4e10" strokeWidth="0.9" />
          <ellipse cx="64" cy="60" rx="8.5" ry="2.2" fill="#d81e5b" stroke="#fae095" strokeWidth="0.7" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Cheerful bearded Rajasthani escort in saffron-gold embroidered jama & crimson-purple turban
 * walking beside the Groom's stallion and raising one hand in joyful celebration.
 */
export function RajasthaniEscort({
  duration = 1.15,
  phaseDelay = -0.35,
}: {
  duration?: number;
  phaseDelay?: number;
}) {
  const dur = `${duration}s`;
  const prefix = "rj-esc";

  return (
    <svg
      viewBox="0 0 128 205"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_11px_rgba(16,2,8,0.42)]"
      aria-label="Cheerful bearded wedding escort walking beside the groom's horse"
    >
      <BaraatSharedDefs prefix={prefix} />
      <ellipse cx="64" cy="196" rx="28" ry="4.8" fill="#120208" fillOpacity="0.45" />

      {/* Back Articulated Leg */}
      <g style={{ ...jt(66, 130), animation: `walkThighBack ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M62 128 L66 160 L74 159 L70 128 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <g style={{ ...jt(70, 159), animation: `walkShinBendB ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M66 158 L67 189 L74 189 L74 158 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M61 188 L75 188 L75 194 L58 194 Z" fill="#7c1031" stroke="#fae095" strokeWidth="0.7" />
        </g>
      </g>

      {/* Near Articulated Leg */}
      <g style={{ ...jt(57, 130), animation: `walkThighFront ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M51 128 L50 160 L59 160 L62 128 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b395" strokeWidth="0.8" />
        <g style={{ ...jt(54, 160), animation: `walkShinBendA ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M50 159 L49 189 L57 189 L59 159 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M42 188 L58 188 L58 194 L40 194 Z" fill="#a81643" stroke="#fae095" strokeWidth="0.7" />
        </g>
      </g>

      {/* Upper Body & Flared Saffron-Marigold Jama */}
      <g style={{ ...jt(62, 128), animation: `walkTorsoBob ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        {/* Raised Right Celebrating Arm */}
        <g style={{ ...jt(52, 82), animation: `guestCheerWave 1.4s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M52 82 L38 64 L31 44" fill="none" stroke={`url(#${prefix}-saffron-silk)`} strokeWidth="7.4" strokeLinecap="round" strokeLinejoin="round" />
          <ShapedHand x={30} y={42} rotate={-70} fill={`url(#${prefix}-skin-far)`} />
        </g>

        {/* Flared Mughal-Rajasthani Saffron Jama with Gold Dot Embroidery */}
        <path
          d="M49 77 Q62 73 75 79 L87 154 Q63 160 39 154 Z"
          fill={`url(#${prefix}-saffron-silk)`}
          stroke="#fae095"
          strokeWidth="1.05"
        />
        {[
          [53, 120],
          [66, 118],
          [48, 138],
          [62, 136],
          [75, 138],
        ].map(([dx, dy], idx) => (
          <circle key={idx} cx={dx} cy={dy} r="1.3" fill="#fff5d0" fillOpacity="0.88" />
        ))}
        {/* Ornate Hem Band & Purple-Crimson Kamarbandh Sash */}
        <path d="M40 147 Q63 153 86 147 L87 154 Q63 160 39 154 Z" fill="#8c1238" stroke="#fae095" strokeWidth="0.7" />
        <path d="M48 106 Q62 112 77 107 L78 116 Q62 121 47 115 Z" fill="#701342" stroke="#fae095" strokeWidth="0.8" />
        <path d="M55 79 Q62 93 69 79" fill="none" stroke="#fff7e6" strokeWidth="2" strokeDasharray="1.5 2" />

        {/* Left Arm Reaching Toward Horse Rein */}
        <path d="M71 84 L82 95 L90 83" fill="none" stroke={`url(#${prefix}-saffron-silk)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
        <ShapedHand x={91} y={81} rotate={20} fill={`url(#${prefix}-skin)`} />

        {/* Expressive Bearded Face & Royal Purple-Crimson Turban */}
        <g style={{ ...jt(62, 71), animation: `humanHeadLook 3.2s ease-in-out ${phaseDelay}s infinite` }}>
          <ExpressiveFaceLeft cx={61} cy={59} skinId={`${prefix}-skin`} beard="full-beard" />
          <path
            d="M50 53 Q52 38 68 39 Q77 42 74 54 Z"
            fill="#881242"
            stroke="#fae095"
            strokeWidth="1.15"
          />
          <path d="M53 47 Q63 42 72 48" fill="none" stroke="#fae095" strokeWidth="1.8" />
          <circle cx="57" cy="43" r="2.2" fill="#fae095" />
        </g>
      </g>
    </svg>
  );
}
