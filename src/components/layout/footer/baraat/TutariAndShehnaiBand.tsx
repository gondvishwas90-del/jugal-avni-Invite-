import { BaraatSharedDefs, ExpressiveFaceLeft, ShapedHand, jt } from "./CharacterPrimitives";

interface TutariPlayerProps {
  turban: string;
  jacket: string;
  hasDrum?: boolean;
  strideDuration?: number;
  phaseDelay?: number;
}

/**
 * Traditional Rajasthani musician in vibrant turban, jacket & cream pleated
 * angarkha skirt with orange hem blowing a sweeping curved gold Tutari horn.
 */
export function TutariPlayer({
  turban,
  jacket,
  hasDrum = false,
  strideDuration = 1.48,
  phaseDelay = 0,
}: TutariPlayerProps) {
  const dur = `${strideDuration}s`;
  const uid = `tut-${turban.replace("#", "")}-${jacket.replace("#", "")}`;

  return (
    <svg
      viewBox="0 0 116 196"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]"
      aria-label="Musician blowing a curved brass Tutari wedding horn"
    >
      <BaraatSharedDefs prefix={uid} />
      <ellipse cx="56" cy="184" rx="22" ry="4.5" fill="#4b3e37" fillOpacity="0.18" />

      {/* Back Articulated Leg */}
      <g style={{ ...jt(56, 120), animation: `walkThighBack ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M52 120 L59 120 L60 150 L53 150 Z" fill="#efe2d0" />
        <g style={{ ...jt(56, 150), animation: `walkShinBendB ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M53 150 L59 150 L58 176 L51 176 Z" fill="#e2d1bc" />
          <path d="M47 175 Q44 178 46 181 L59 180 L58 175 Z" fill="#b36e24" />
        </g>
      </g>

      {/* Front Articulated Leg */}
      <g style={{ ...jt(56, 120), animation: `walkThighFront ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M52 120 L60 120 L61 150 L53 150 Z" fill="#f7ecdb" />
        <g style={{ ...jt(57, 150), animation: `walkShinBendA ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M53 150 L60 150 L59 176 L52 176 Z" fill="#f7ecdb" />
          <path d="M47 175 Q43 178 45 181 L60 180 L59 175 Z" fill="#c77b24" />
        </g>
      </g>

      {/* Upper Body, Cream Pleated Angarkha Skirt & Curved Tutari Horn */}
      <g style={{ ...jt(56, 120), animation: `hornPlayTorso ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        {/* Cream Pleated Skirt with Orange Folk Border */}
        <path
          d="M44 96 L68 96 L78 152 Q56 156 34 152 Z"
          fill={`url(#${uid}-ivory-silk)`}
          stroke="#d5c0a4"
          strokeWidth="0.9"
        />
        <path d="M35 142 Q56 146 77 142 L78 152 Q56 156 34 152 Z" fill="#e66a1c" />
        <path
          d="M38 147 Q56 151 74 147"
          fill="none"
          stroke="#fae095"
          strokeWidth="1.2"
          strokeDasharray="2.5 2.5"
        />

        {/* Colored Royal Jacket */}
        <path
          d="M43 66 Q56 61 69 66 L70 100 Q56 104 42 100 Z"
          fill={jacket}
          stroke="#fae095"
          strokeWidth="0.9"
        />
        <rect x="42" y="94" width="28" height="5" rx="2" fill="#e89a25" />

        {/* Optional Drum at Waist */}
        {hasDrum && (
          <g transform="translate(46, 104) rotate(-8)">
            <rect
              x="-10"
              y="-9"
              width="20"
              height="18"
              rx="4"
              fill="#b5231e"
              stroke="#fae095"
              strokeWidth="1.1"
            />
            <ellipse cx="-10" cy="0" rx="2.5" ry="9" fill="#fff5df" stroke="#a7721b" strokeWidth="0.8" />
            <ellipse cx="10" cy="0" rx="2.5" ry="9" fill="#efe0c5" stroke="#a7721b" strokeWidth="0.8" />
          </g>
        )}

        {/* Sweeping Curved Gold Brass Tutari Horn Arching Overhead */}
        <g style={{ ...jt(50, 72), animation: `hornArmLift ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path
            d="M44 54 C24 52 16 32 30 16 C44 2 76 4 86 24 C92 36 86 52 78 58"
            fill="none"
            stroke={`url(#${uid}-gold-zari)`}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          {/* Bell Flare of Horn */}
          <path
            d="M74 53 L87 63 L72 64 Z"
            fill="#fae095"
            stroke="#9e6d1c"
            strokeWidth="0.9"
          />
          {/* Raised Arms Holding Horn */}
          <path
            d="M50 70 L39 62 L44 54"
            fill="none"
            stroke={jacket}
            strokeWidth="6.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ShapedHand x={44} y={54} rotate={-25} fill="#e3a77b" />
        </g>

        {/* Expressive Face & Turban */}
        <ExpressiveFaceLeft cx={55} cy={50} skinId={`${uid}-skin`} beard="mustache" />
        <path
          d="M43 46 Q41 32 56 31 Q70 32 68 46 Q56 41 43 46 Z"
          fill={turban}
          stroke="#fae095"
          strokeWidth="0.9"
        />
        <path d="M45 39 Q56 35 67 39" fill="none" stroke="#fae095" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

interface ShehnaiPlayerProps {
  turban: string;
  jacket: string;
  hasTrailingSash?: boolean;
  strideDuration?: number;
  phaseDelay?: number;
}

/**
 * Shehnai / Flute player in colorful jacket, turban & cream pleated skirt,
 * optionally featuring a long flowing pink-and-gold trailing sash.
 */
export function ShehnaiPlayer({
  turban,
  jacket,
  hasTrailingSash = false,
  strideDuration = 1.44,
  phaseDelay = 0,
}: ShehnaiPlayerProps) {
  const dur = `${strideDuration}s`;
  const uid = `sheh-${turban.replace("#", "")}-${jacket.replace("#", "")}`;

  return (
    <svg
      viewBox="0 0 112 196"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]"
      aria-label="Wedding musician playing a golden Shehnai"
    >
      <BaraatSharedDefs prefix={uid} />
      <ellipse cx="52" cy="184" rx="20" ry="4.2" fill="#4b3e37" fillOpacity="0.18" />

      {/* Back & Front Articulated Legs */}
      <g style={{ ...jt(52, 120), animation: `walkThighBack ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M48 120 L55 120 L56 150 L49 150 Z" fill="#e8d8c2" />
        <g style={{ ...jt(52, 150), animation: `walkShinBendB ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M49 150 L55 150 L54 176 L47 176 Z" fill="#dfccb2" />
          <path d="M43 175 Q40 178 42 181 L55 180 L54 175 Z" fill="#b36e24" />
        </g>
      </g>

      <g style={{ ...jt(52, 120), animation: `walkThighFront ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M48 120 L56 120 L57 150 L49 150 Z" fill="#f7ecdb" />
        <g style={{ ...jt(53, 150), animation: `walkShinBendA ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M49 150 L56 150 L55 176 L48 176 Z" fill="#f7ecdb" />
          <path d="M43 175 Q39 178 41 181 L56 180 L55 175 Z" fill="#c77b24" />
        </g>
      </g>

      <g style={{ ...jt(52, 120), animation: `walkTorsoBob ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        {/* Flowing Trailing Pink-and-Gold Sash */}
        {hasTrailingSash && (
          <g style={{ ...jt(62, 66), animation: `stoleFlow 2.2s ease-in-out ${phaseDelay}s infinite` }}>
            <path
              d="M62 66 Q84 82 94 128 L83 132 Q74 92 56 72 Z"
              fill="#e4487e"
              stroke="#fae095"
              strokeWidth="1"
            />
          </g>
        )}

        {/* Cream Pleated Angarkha Skirt with Orange Border */}
        <path
          d="M40 96 L64 96 L73 152 Q52 156 31 152 Z"
          fill={`url(#${uid}-ivory-silk)`}
          stroke="#d5c0a4"
          strokeWidth="0.9"
        />
        <path d="M32 142 Q52 146 72 142 L73 152 Q52 156 31 152 Z" fill="#e66a1c" />

        {/* Colored Tunic */}
        <path
          d="M39 66 Q52 61 65 66 L66 100 Q52 104 38 100 Z"
          fill={jacket}
          stroke="#fae095"
          strokeWidth="0.9"
        />
        <rect x="38" y="94" width="28" height="5" rx="2" fill="#e89a25" />

        {/* Golden Shehnai / Flute Held to Lips */}
        <g style={{ ...jt(46, 70), animation: `hornArmLift ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path
            d="M41 53 L12 64"
            stroke={`url(#${uid}-gold-zari)`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M12 64 L5 69 L8 60 Z" fill="#fae095" stroke="#9e6d1c" strokeWidth="0.7" />
          <path
            d="M46 70 L32 62 L27 59"
            fill="none"
            stroke={jacket}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ShapedHand x={27} y={59} rotate={-20} fill="#e3a77b" />
        </g>

        <ExpressiveFaceLeft cx={51} cy={50} skinId={`${uid}-skin`} beard="mustache" />
        <path
          d="M39 46 Q37 32 52 31 Q66 32 64 46 Q52 41 39 46 Z"
          fill={turban}
          stroke="#fae095"
          strokeWidth="0.9"
        />
        <path d="M41 39 Q52 35 63 39" fill="none" stroke="#fae095" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/**
 * Rear processional escort in deep royal-blue turban, bright orange Bandi vest
 * over white shirt, and cream pleated skirt with orange hem.
 */
export function ProcessionEscort({
  strideDuration = 1.52,
  phaseDelay = -0.35,
}: {
  strideDuration?: number;
  phaseDelay?: number;
}) {
  const dur = `${strideDuration}s`;
  return (
    <svg
      viewBox="0 0 100 196"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.14)]"
      aria-label="Royal procession escort marching in orange bandi vest"
    >
      <BaraatSharedDefs prefix="escort" />
      <ellipse cx="50" cy="184" rx="20" ry="4.2" fill="#4b3e37" fillOpacity="0.18" />

      <g style={{ ...jt(50, 120), animation: `walkThighBack ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M46 120 L53 120 L54 150 L47 150 Z" fill="#e8d8c2" />
        <g style={{ ...jt(50, 150), animation: `walkShinBendB ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M47 150 L53 150 L52 176 L45 176 Z" fill="#dfccb2" />
          <path d="M41 175 Q38 178 40 181 L53 180 L52 175 Z" fill="#b36e24" />
        </g>
      </g>

      <g style={{ ...jt(50, 120), animation: `walkThighFront ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M46 120 L54 120 L55 150 L47 150 Z" fill="#f7ecdb" />
        <g style={{ ...jt(51, 150), animation: `walkShinBendA ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M47 150 L54 150 L53 176 L46 176 Z" fill="#f7ecdb" />
          <path d="M41 175 Q37 178 39 181 L54 180 L53 175 Z" fill="#c77b24" />
        </g>
      </g>

      <g style={{ ...jt(50, 120), animation: `walkTorsoBob ${dur} ease-in-out ${phaseDelay}s infinite` }}>
        {/* Cream Pleated Skirt with Orange Folk Border */}
        <path
          d="M38 96 L62 96 L71 152 Q50 156 29 152 Z"
          fill="url(#escort-ivory-silk)"
          stroke="#d5c0a4"
          strokeWidth="0.9"
        />
        <path d="M30 142 Q50 146 70 142 L71 152 Q50 156 29 152 Z" fill="#e66a1c" />

        {/* Crisp White Sleeves & Shirt + Bright Orange Sleeveless Bandi Vest */}
        <path d="M38 66 Q50 61 62 66 L64 98 L36 98 Z" fill="#ffffff" stroke="#dfd4c4" strokeWidth="0.8" />
        <path d="M40 66 L60 66 L62 98 L38 98 Z" fill="#f06818" stroke="#fae095" strokeWidth="0.9" />
        <line x1="50" y1="67" x2="50" y2="97" stroke="#fae095" strokeWidth="1" />

        {/* Swinging Marching Arm */}
        <g style={{ ...jt(52, 70), animation: `upperArmBhangraA ${dur} ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M52 70 L56 96" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
          <ShapedHand x={56} y={96} rotate={10} fill="#e3a77b" />
        </g>

        <ExpressiveFaceLeft cx={49} cy={50} skinId="escort-skin" beard="mustache" />
        {/* Deep Royal-Blue Turban */}
        <path
          d="M37 46 Q35 32 50 31 Q64 32 62 46 Q50 41 37 46 Z"
          fill="#1b3d7a"
          stroke="#fae095"
          strokeWidth="0.9"
        />
        <path d="M39 39 Q50 35 61 39" fill="none" stroke="#fae095" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
