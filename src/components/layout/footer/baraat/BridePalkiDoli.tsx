import { BaraatSharedDefs, ExpressiveFaceLeft, ShapedHand, jt } from "./CharacterPrimitives";

interface BearerProps {
  x: number;
  turban: string;
  tunic: string;
  pants: string;
  phaseDelay: number;
  hasDrum?: boolean;
  prefix: string;
}

function PalkiBearer({
  x,
  turban,
  tunic,
  pants,
  phaseDelay,
  hasDrum = false,
  prefix,
}: BearerProps) {
  const dur = "1.1s";
  return (
    <g transform={`translate(${x}, 48)`}>
      {/* Ground Shadow */}
      <ellipse cx="32" cy="176" rx="16" ry="3.6" fill="#4b3e37" fillOpacity="0.18" />

      {/* Back Articulated Leg (Churidar + Cream Pleated Angarkha Skirt Hem + Mojari) */}
      <g
        style={{
          ...jt(31, 114),
          animation: `walkThighBack ${dur} ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path
          d="M27 114 L34 114 L35 144 L28 144 Z"
          fill={pants}
          stroke="#00000022"
          strokeWidth="0.6"
        />
        <g
          style={{
            ...jt(31, 144),
            animation: `walkShinBendB ${dur} ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M28 144 L34 144 L33 170 L27 170 Z" fill={pants} />
          <path d="M23 169 Q20 172 22 175 L35 174 L34 169 Z" fill="#c77b24" />
        </g>
      </g>

      {/* Front Articulated Leg */}
      <g
        style={{
          ...jt(32, 114),
          animation: `walkThighFront ${dur} ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path
          d="M28 114 L35 114 L36 144 L28 144 Z"
          fill={pants}
          stroke="#00000022"
          strokeWidth="0.6"
        />
        <g
          style={{
            ...jt(32, 144),
            animation: `walkShinBendA ${dur} ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M28 144 L35 144 L34 170 L27 170 Z" fill={pants} />
          <path d="M22 169 Q19 172 21 175 L35 174 L34 169 Z" fill="#d98c2b" />
        </g>
      </g>

      {/* Torso, Cream Pleated Skirt with Orange Patterned Hem & Shoulder Arm Holding Pole */}
      <g
        style={{
          ...jt(32, 114),
          animation: `walkTorsoBob ${dur} ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        {/* Cream Pleated Angarkha Skirt + Orange Folk Hem */}
        <path
          d="M22 92 L42 92 L49 144 Q32 148 15 144 Z"
          fill={`url(#${prefix}-ivory-silk)`}
          stroke="#d5c0a4"
          strokeWidth="0.8"
        />
        <path
          d="M16 135 Q32 139 48 135 L49 144 Q32 148 15 144 Z"
          fill="#e66a1c"
        />
        <path
          d="M18 139 Q32 143 46 139"
          fill="none"
          stroke="#fae095"
          strokeWidth="1.2"
          strokeDasharray="2.5 2.5"
        />

        {/* Colored Bearer Tunic */}
        <path
          d="M21 66 Q32 61 43 66 L44 96 Q32 100 20 96 Z"
          fill={tunic}
          stroke="#fae095"
          strokeWidth="0.8"
        />
        {/* Waist Sash */}
        <rect x="20" y="90" width="24" height="5" rx="2" fill="#e89a25" />

        {/* Optional Slung Side Drum on Rear-Outer Bearer */}
        {hasDrum && (
          <g transform="translate(36, 98) rotate(12)">
            <rect
              x="-8"
              y="-10"
              width="16"
              height="20"
              rx="5"
              fill="#b5231e"
              stroke="#fae095"
              strokeWidth="1.1"
            />
            <ellipse cx="0" cy="-10" rx="8" ry="2.8" fill="#fff5df" stroke="#a7721b" strokeWidth="0.9" />
            <ellipse cx="0" cy="10" rx="8" ry="2.8" fill="#efe0c5" stroke="#a7721b" strokeWidth="0.9" />
            <path d="M-6 -8 L0 8 L6 -8" fill="none" stroke="#fae095" strokeWidth="0.9" />
          </g>
        )}

        {/* Raised Shoulder Arm Supporting Golden Palki Pole */}
        <path
          d="M28 70 L20 60 L27 56"
          fill="none"
          stroke={tunic}
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ShapedHand x={27} y={56} rotate={-12} fill="#e3a77b" />

        {/* Expressive Face Facing Left */}
        <g
          style={{
            ...jt(32, 61),
            animation: `humanHeadLook 3.2s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <ExpressiveFaceLeft cx={31} cy={50} skinId={`${prefix}-skin`} beard="mustache" />
          {/* Colorful Folk Turban (Safa) */}
          <path
            d="M20 46 Q18 33 32 32 Q45 33 43 46 Q32 41 20 46 Z"
            fill={turban}
            stroke="#fae095"
            strokeWidth="0.85"
          />
          <path
            d="M22 39 Q32 35 42 39"
            fill="none"
            stroke="#fae095"
            strokeWidth="1.1"
            strokeOpacity="0.8"
          />
          <circle cx="29" cy="37" r="2" fill="#fae095" />
        </g>
      </g>
    </g>
  );
}

/**
 * Saffron-orange & gold domed Palanquin (Doli / Palki) carried on carved
 * golden poles by four coordinated bearers, with Bride Avni seated gracefully inside
 * in a vermilion bridal saree/lehenga and green-gold blouse.
 */
export function BridePalkiDoli() {
  return (
    <svg
      viewBox="0 0 380 232"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_12px_rgba(64,12,28,0.14)]"
      aria-label="Bride Avni carried in a traditional saffron-gold wedding palanquin by four bearers"
    >
      <BaraatSharedDefs prefix="palki" />
      <defs>
        <linearGradient id="palki-saffron" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9b26" />
          <stop offset="55%" stopColor="#eb6b15" />
          <stop offset="100%" stopColor="#b9420a" />
        </linearGradient>
        <linearGradient id="palki-dome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb838" />
          <stop offset="50%" stopColor="#ec6f17" />
          <stop offset="100%" stopColor="#a83508" />
        </linearGradient>
        <linearGradient id="palki-pole" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fae39c" />
          <stop offset="50%" stopColor="#d19a31" />
          <stop offset="100%" stopColor="#8e6014" />
        </linearGradient>
      </defs>

      {/* Far-Side Bearers (Front-Inner Sky-Blue, Rear-Inner Yellow) */}
      <PalkiBearer
        x={58}
        turban="#204a87"
        tunic="#3c8cc9"
        pants="#d9c09f"
        phaseDelay={-0.36}
        prefix="palki"
      />
      <PalkiBearer
        x={248}
        turban="#1f6f54"
        tunic="#eab324"
        pants="#24788f"
        phaseDelay={-0.72}
        prefix="palki"
      />

      {/* Domed Saffron-Orange & Gold Palki + Carved Poles + Bride Avni */}
      <g style={{ ...jt(190, 108), animation: "palkiBob 0.55s ease-in-out infinite" }}>
        {/* Main Horizontal Carved Golden Carrying Pole */}
        <path
          d="M12 103 Q190 107 366 103 L366 110 Q190 114 12 110 Z"
          fill="url(#palki-pole)"
          stroke="#7d510e"
          strokeWidth="0.9"
        />
        {/* Decorative Carved Pole Finials */}
        <circle cx="12" cy="106.5" r="4.5" fill="#fae095" stroke="#8e6014" strokeWidth="0.9" />
        <circle cx="366" cy="106.5" r="4.5" fill="#fae095" stroke="#8e6014" strokeWidth="0.9" />

        {/* Palanquin Interior Back Cushion & Gold Backdrop */}
        <rect
          x="118"
          y="78"
          width="144"
          height="78"
          rx="12"
          fill="#4a091d"
          stroke="url(#palki-gold-zari)"
          strokeWidth="2"
        />
        <rect
          x="124"
          y="84"
          width="132"
          height="66"
          rx="8"
          fill="#6e102e"
          opacity="0.88"
        />

        {/* Bride Avni Seated Gracefully Facing Left Inside Open Palanquin */}
        <g transform="translate(148, 86)">
          {/* Vermilion-Orange Bridal Lehenga Skirt Folded in Lap */}
          <path
            d="M12 46 Q38 42 64 46 L72 64 Q42 68 8 62 Z"
            fill="#dc321f"
            stroke="#fae095"
            strokeWidth="1"
          />
          <path
            d="M14 56 Q40 61 68 56"
            fill="none"
            stroke="#fae095"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />

          {/* Emerald-Green & Gold Embroidered Blouse */}
          <path
            d="M28 24 Q41 21 53 25 L55 46 Q41 49 27 45 Z"
            fill={`url(#palki-emerald-silk)`}
            stroke="#fae095"
            strokeWidth="0.9"
          />
          {/* Gold Bridal Necklace */}
          <path
            d="M32 25 Q40 34 49 25"
            fill="none"
            stroke="#fae095"
            strokeWidth="2"
            strokeDasharray="1.5 1.5"
          />

          {/* Draped Vermilion-Orange Ghoonghat Veil Over Head & Shoulder */}
          <path
            d="M30 4 Q48 2 55 18 Q59 38 66 56 L50 54 Q46 34 42 18 Z"
            fill="#e53d22"
            stroke="#fae095"
            strokeWidth="1"
          />

          {/* Bride's Gentle Hands Resting in Lap with Gold Bangles */}
          <path
            d="M34 30 L24 44 L34 48"
            fill="none"
            stroke="#176a52"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="46" r="2.2" fill="#fae095" />
          <ShapedHand x={34} y={48} rotate={12} fill="#f3c49c" />

          {/* Bride's Face Facing Left + Maang Tikka & Nose Ring */}
          <ExpressiveFaceLeft cx={36} cy={14} skinId="palki-skin" bindi />
          <circle cx="30.5" cy="6" r="1.6" fill="#fae095" />
        </g>

        {/* Palanquin Base Carriage Box (Saffron-Orange & Gold Filigree) */}
        <path
          d="M112 146 L268 146 L258 172 Q190 179 122 172 Z"
          fill="url(#palki-saffron)"
          stroke="#fae095"
          strokeWidth="1.6"
        />
        <path
          d="M122 155 Q190 163 258 155"
          fill="none"
          stroke="#fae095"
          strokeWidth="1.3"
          strokeDasharray="4 3"
        />

        {/* Carved Pillars & Draped Scalloped Curtains Framing the Opening */}
        <rect x="115" y="76" width="8" height="72" rx="3" fill="url(#palki-pole)" />
        <rect x="257" y="76" width="8" height="72" rx="3" fill="url(#palki-pole)" />
        <path
          d="M123 78 Q138 96 125 144 L119 144 L119 78 Z"
          fill="#d84218"
          stroke="#fae095"
          strokeWidth="0.9"
        />
        <path
          d="M257 78 Q242 96 255 144 L261 144 L261 78 Z"
          fill="#d84218"
          stroke="#fae095"
          strokeWidth="0.9"
        />

        {/* Curved Saffron-Orange & Gold Domed Roof + Tall Gold Kalash Spire */}
        <path
          d="M104 80 Q114 48 190 36 Q266 48 276 80 Q190 88 104 80 Z"
          fill="url(#palki-dome)"
          stroke="#fae095"
          strokeWidth="1.6"
        />
        {/* Decorative Gold Filigree Arch & Scalloped Tassels Along Roof Rim */}
        <path
          d="M116 74 Q190 52 264 74"
          fill="none"
          stroke="#fae095"
          strokeWidth="1.4"
          strokeDasharray="3.5 2.5"
        />
        {[114, 130, 146, 162, 178, 194, 210, 226, 242, 258, 268].map((tx) => (
          <circle key={tx} cx={tx} cy={81.5} r="2.2" fill="#fae095" />
        ))}

        {/* Gold Kalash Spire Top Finial */}
        <path
          d="M182 37 Q190 22 198 37 Z"
          fill="url(#palki-pole)"
          stroke="#fae095"
          strokeWidth="1"
        />
        <circle cx="190" cy="24" r="4" fill="#fae095" stroke="#9e6d1c" strokeWidth="0.9" />
        <path d="M190 12 L190 20" stroke="#fae095" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="190" cy="11" r="2.2" fill="#fff5d1" />
      </g>

      {/* Near-Side Bearers (Front-Outer Red Tunic, Rear-Outer Orange Tunic + Side Drum) */}
      <PalkiBearer
        x={22}
        turban="#1e498a"
        tunic="#c8242b"
        pants="#df6b8b"
        phaseDelay={0}
        prefix="palki"
      />
      <PalkiBearer
        x={286}
        turban="#d93872"
        tunic="#ec6f17"
        pants="#c87b48"
        phaseDelay={-0.36}
        hasDrum
        prefix="palki"
      />
    </svg>
  );
}
