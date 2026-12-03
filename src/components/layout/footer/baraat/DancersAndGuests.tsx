import { BaraatSharedDefs, ExpressiveFaceLeft, ShapedHand, jt } from "./CharacterPrimitives";

interface MaleDancerProps {
  pose: "bhangra" | "rumal";
  duration?: number;
  phaseDelay?: number;
}

/**
 * Lifelike male Baraat dancer facing LEFT with 2-joint elbow/knee articulation,
 * expressive joyful face, silk kurta & brocade Nehru jacket.
 */
export function MaleDancer({
  pose,
  duration = 1.25,
  phaseDelay = 0,
}: MaleDancerProps) {
  const isBhangra = pose === "bhangra";
  const prefix = isBhangra ? "md-bh" : "md-rm";
  const jacket = isBhangra ? `url(#${prefix}-rani-silk)` : `url(#${prefix}-indigo-silk)`;
  const kurta = `url(#${prefix}-ivory-silk)`;
  const safa = isBhangra ? "#e59a28" : "#9e143f";

  return (
    <svg
      viewBox="0 0 130 195"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.16)]"
      aria-label="Male Baraat dancer celebrating"
    >
      <BaraatSharedDefs prefix={prefix} />

      <ellipse cx="64" cy="186" rx="27" ry="4.8" fill="#6b3e22" fillOpacity="0.19" />

      {/* Far Leg (2-Joint) */}
      <g
        style={{
          ...jt(66, 120),
          animation: `walkThighBack ${duration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M62 118 L66 150 L74 149 L70 118 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <g
          style={{
            ...jt(70, 149),
            animation: `walkShinBendB ${duration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M66 148 L67 179 L74 179 L74 148 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M61 178 L75 178 L75 184 L58 184 Z" fill="#8c1238" />
        </g>
      </g>

      {/* Near Leg (2-Joint with Dynamic Bhangra Knee Lift) */}
      <g
        style={{
          ...jt(57, 120),
          animation: isBhangra
            ? `bhangraKneeStep ${duration}s ease-in-out ${phaseDelay}s infinite`
            : `walkThighFront ${duration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M51 118 L50 150 L59 150 L62 118 Z" fill={kurta} stroke="#c8b395" strokeWidth="0.8" />
        <g
          style={{
            ...jt(54, 150),
            animation: `walkShinBendA ${duration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M50 149 L49 179 L57 179 L59 149 Z" fill={kurta} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M42 178 L58 178 L58 184 L40 184 Z" fill="#b81d4d" stroke="#fae095" strokeWidth="0.6" />
        </g>
      </g>

      {/* Dancing Upper Body */}
      <g
        style={{
          ...jt(62, 118),
          animation: `maleDanceTorso ${duration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        {/* Far Arm Raised (2-Joint Shoulder + Elbow) */}
        <g
          style={{
            ...jt(53, 72),
            animation: `upperArmBhangraA ${duration * 0.9}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M53 72 L40 59" fill="none" stroke={kurta} strokeWidth="7.2" strokeLinecap="round" />
          <g
            style={{
              ...jt(40, 59),
              animation: `forearmBhangraA ${duration * 0.9}s ease-in-out ${phaseDelay}s infinite`,
            }}
          >
            <path d="M40 59 L35 39" fill="none" stroke={kurta} strokeWidth="6.4" strokeLinecap="round" />
            <ShapedHand x={35} y={37} rotate={-70} fill={`url(#${prefix}-skin-far)`} />
          </g>
        </g>

        {/* Kurta & Brocade Nehru Jacket */}
        <path
          d="M48 67 Q62 63 75 69 L77 128 Q60 132 46 125 Z"
          fill={kurta}
          stroke="#cbb596"
          strokeWidth="0.9"
        />
        <path
          d="M49 68 Q62 65 73 69 L74 108 Q60 111 48 106 Z"
          fill={jacket}
          stroke="#fae095"
          strokeWidth="0.95"
        />
        <path d="M53 79 L59 77 L60 82 L53 83 Z" fill="#fae095" />

        {/* Near Arm: Overhead Bhangra Pump OR Twirling Silk Rumal */}
        {isBhangra ? (
          <g
            style={{
              ...jt(68, 72),
              animation: `upperArmBhangraB ${duration * 0.9}s ease-in-out ${phaseDelay}s infinite`,
            }}
          >
            <path d="M68 72 L81 58" fill="none" stroke={kurta} strokeWidth="7.8" strokeLinecap="round" />
            <g
              style={{
                ...jt(81, 58),
                animation: `forearmBhangraB ${duration * 0.9}s ease-in-out ${phaseDelay}s infinite`,
              }}
            >
              <path d="M81 58 L77 37" fill="none" stroke={kurta} strokeWidth="6.8" strokeLinecap="round" />
              <ShapedHand x={77} y={35} rotate={-105} fill={`url(#${prefix}-skin)`} />
            </g>
          </g>
        ) : (
          <g
            style={{
              ...jt(68, 72),
              animation: `rumalTwirl ${duration * 0.85}s ease-in-out ${phaseDelay}s infinite`,
            }}
          >
            <path d="M68 72 L81 58 L77 39" fill="none" stroke={kurta} strokeWidth="7.5" strokeLinecap="round" />
            <ShapedHand x={77} y={38} rotate={-95} fill={`url(#${prefix}-skin)`} />
            {/* Flowing Silk Rumal */}
            <path
              d="M77 37 Q93 28 99 43 Q87 50 77 37 Z"
              fill={`url(#${prefix}-saffron-silk)`}
              stroke="#fae4a6"
              strokeWidth="0.9"
            />
          </g>
        )}

        {/* Expressive Joyful Face & Layered Safa */}
        <g style={{ ...jt(60, 62), animation: `humanHeadLook ${duration * 2.1}s ease-in-out ${phaseDelay}s infinite` }}>
          <ExpressiveFaceLeft
            cx={59}
            cy={49}
            skinId={`${prefix}-skin`}
            beard={isBhangra ? "mustache" : "clean"}
            laughing={true}
          />
          <path
            d="M49 44 Q51 29 66 30 Q74 34 72 46 Q61 47 49 44 Z"
            fill={safa}
            stroke="#fae095"
            strokeWidth="1.05"
          />
          <path
            d="M70 44 Q79 52 78 65"
            fill="none"
            stroke={safa}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

interface FemaleDancerProps {
  pose: "dupatta-twirl" | "garba-clap";
  duration?: number;
  phaseDelay?: number;
}

/**
 * Graceful female Baraat dancer facing LEFT with multi-layer flaring lehenga,
 * billowing sheer zari-trimmed dupatta, 2-joint wrist mudra arms, and expressive smile.
 */
export function FemaleDancer({
  pose,
  duration = 1.45,
  phaseDelay = 0,
}: FemaleDancerProps) {
  const isTwirl = pose === "dupatta-twirl";
  const prefix = isTwirl ? "fd-tw" : "fd-cl";
  const lehenga = isTwirl ? `url(#${prefix}-rani-silk)` : `url(#${prefix}-saffron-silk)`;
  const choli = isTwirl ? `url(#${prefix}-crimson-silk)` : "#7f1030";
  const dupatta = isTwirl ? "#f7c4d6" : `url(#${prefix}-emerald-silk)`;

  return (
    <svg
      viewBox="0 0 135 195"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.16)]"
      aria-label="Female Baraat dancer performing graceful steps"
    >
      <BaraatSharedDefs prefix={prefix} />

      <ellipse cx="66" cy="186" rx="30" ry="5" fill="#6b3e22" fillOpacity="0.18" />

      {/* Peeking Steps & Gold Juttis */}
      <g
        style={{
          ...jt(68, 155),
          animation: `walkThighBack ${duration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M62 170 L66 180 L75 180 L72 170 Z" fill={`url(#${prefix}-skin-far)`} />
        <path d="M63 178 L76 178 L76 184 L61 184 Z" fill="#b68024" />
      </g>
      <g
        style={{
          ...jt(56, 155),
          animation: `walkThighFront ${duration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M49 170 L47 180 L56 180 L58 170 Z" fill={`url(#${prefix}-skin)`} />
        <path d="M42 178 L57 178 L57 184 L40 184 Z" fill="#fae095" stroke="#a7721b" strokeWidth="0.6" />
      </g>

      {/* Swaying Upper Body + Flowing Dupatta + Flaring Lehenga */}
      <g
        style={{
          ...jt(63, 114),
          animation: `femaleGraceSway ${duration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        {/* Multi-layer Trailing Dupatta */}
        <g
          style={{
            ...jt(68, 72),
            animation: `dupattaBillow ${duration * 1.15}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path
            d="M69 67 Q98 76 108 111 Q114 139 101 155 Q90 137 86 113 Q78 90 64 78 Z"
            fill={dupatta}
            fillOpacity="0.9"
            stroke="#fae095"
            strokeWidth="1.25"
          />
          <path
            d="M74 74 Q94 92 98 144"
            fill="none"
            stroke="#fae095"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </g>

        {/* Pleated Lehenga Skirt with Zari Shading */}
        <g
          style={{
            ...jt(63, 104),
            animation: `lehengaFlare ${duration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path
            d="M52 104 L76 104 Q91 147 95 176 Q63 182 34 176 Q41 143 52 104 Z"
            fill={lehenga}
            stroke="#fae095"
            strokeWidth="1.1"
          />
          <path
            d="M56 106 L48 174 M63 106 L63 177 M71 106 L81 174"
            stroke="#fae095"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path
            d="M36 169 Q63 176 92 169"
            fill="none"
            stroke="#fff0bb"
            strokeWidth="2.8"
            strokeDasharray="4 2"
          />
        </g>

        {/* Far Graceful Arm (2-Joint) */}
        <g
          style={{
            ...jt(53, 74),
            animation: isTwirl
              ? `femaleGraceArm ${duration}s ease-in-out ${phaseDelay}s infinite`
              : `guestClapLeft ${duration * 0.68}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M53 74 L40 67" fill="none" stroke={`url(#${prefix}-skin-far)`} strokeWidth="5.4" strokeLinecap="round" />
          <path d="M49 70 L56 74 L52 79 L46 75 Z" fill={choli} />
          <g
            style={{
              ...jt(40, 67),
              animation: `femaleWristTurn ${duration}s ease-in-out ${phaseDelay}s infinite`,
            }}
          >
            <path d="M40 67 L33 50" fill="none" stroke={`url(#${prefix}-skin-far)`} strokeWidth="4.8" strokeLinecap="round" />
            <circle cx="35" cy="56" r="2.2" fill="#fae095" />
            <ShapedHand x={32} y={48} rotate={-75} fill={`url(#${prefix}-skin-far)`} />
          </g>
        </g>

        {/* Embroidered Choli Blouse & Zari Kamarbandh */}
        <path
          d="M51 69 Q63 65 76 70 L75 98 Q62 101 52 97 Z"
          fill={choli}
          stroke="#fae095"
          strokeWidth="0.95"
        />
        <rect x="52" y="98" width="24" height="6" rx="2" fill={`url(#${prefix}-gold-zari)`} />

        {/* Near Graceful Arm (2-Joint) */}
        <g
          style={{
            ...jt(72, 74),
            animation: isTwirl
              ? `femaleGraceArm ${duration}s ease-in-out ${phaseDelay - 0.45}s infinite`
              : `guestClapRight ${duration * 0.68}s ease-in-out ${phaseDelay + 0.1}s infinite`,
          }}
        >
          <path d="M72 74 L59 86" fill="none" stroke={`url(#${prefix}-skin)`} strokeWidth="5.8" strokeLinecap="round" />
          <path d="M67 70 L75 74 L71 80 L65 76 Z" fill={choli} />
          <g
            style={{
              ...jt(59, 86),
              animation: `femaleWristTurn ${duration}s ease-in-out ${phaseDelay - 0.3}s infinite`,
            }}
          >
            <path d="M59 86 L42 68" fill="none" stroke={`url(#${prefix}-skin)`} strokeWidth="5.1" strokeLinecap="round" />
            <circle cx="46" cy="72" r="2.3" fill="#fae095" />
            <ShapedHand x={41} y={66} rotate={-45} fill={`url(#${prefix}-skin)`} />
          </g>
        </g>

        {/* Expressive Smiling Face, Bindi, Gajra Bun & Jhumka */}
        <g style={{ ...jt(61, 61), animation: `humanHeadLook ${duration * 2.2}s ease-in-out ${phaseDelay}s infinite` }}>
          <ExpressiveFaceLeft
            cx={60}
            cy={49}
            skinId={`${prefix}-skin`}
            bindi={true}
            laughing={isTwirl}
          />
          <path d="M53 41 Q62 34 71 44 Q71 54 66 56 Q65 46 53 41 Z" fill="#260b12" />
          <circle cx="71" cy="49" r="5.2" fill="#260b12" />
          <path d="M68 44 Q73 44 74 50" fill="none" stroke="#fff8e8" strokeWidth="2.3" strokeDasharray="1.5 1.5" />
          <circle cx="53.5" cy="42" r="1.9" fill="#fae095" />
          <circle cx="64" cy="54" r="2.2" fill="#fae095" />
        </g>
      </g>
    </svg>
  );
}

interface UmbrellaBearerProps {
  variant: "crimson" | "ivory";
  strideDuration?: number;
  phaseDelay?: number;
}

/**
 * Royal Wedding Umbrella (Chhatri) bearer walking LEFT with 2-joint stride,
 * expressive dignified face, and swaying gold tassels.
 */
export function UmbrellaBearer({
  variant,
  strideDuration = 1.65,
  phaseDelay = 0,
}: UmbrellaBearerProps) {
  const isCrimson = variant === "crimson";
  const prefix = isCrimson ? "umb-c" : "umb-i";
  const canopy = isCrimson ? `url(#${prefix}-crimson-silk)` : `url(#${prefix}-emerald-silk)`;
  const achkan = isCrimson ? `url(#${prefix}-ivory-silk)` : `url(#${prefix}-crimson-silk)`;
  const turban = isCrimson ? "#d81e5b" : "#e59a28";

  return (
    <svg
      viewBox="0 0 140 220"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_11px_rgba(64,12,28,0.16)]"
      aria-label="Royal attendant carrying a decorative wedding umbrella"
    >
      <BaraatSharedDefs prefix={prefix} />

      <ellipse cx="66" cy="210" rx="26" ry="4.8" fill="#6b3e22" fillOpacity="0.18" />

      {/* Far Leg */}
      <g
        style={{
          ...jt(68, 144),
          animation: `walkThighBack ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M64 142 L68 174 L76 173 L72 142 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <g
          style={{
            ...jt(72, 173),
            animation: `walkShinBendB ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M68 172 L69 203 L76 203 L76 172 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M63 202 L77 202 L77 208 L60 208 Z" fill="#5e0d26" />
        </g>
      </g>

      {/* Near Leg */}
      <g
        style={{
          ...jt(59, 144),
          animation: `walkThighFront ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M53 142 L51 174 L60 174 L64 142 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b395" strokeWidth="0.8" />
        <g
          style={{
            ...jt(55, 174),
            animation: `walkShinBendA ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M51 173 L50 203 L58 203 L60 173 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M43 202 L59 202 L59 208 L41 208 Z" fill="#8c1238" />
        </g>
      </g>

      {/* Attendant Body & Tall Decorative Chhatri */}
      <g
        style={{
          ...jt(64, 142),
          animation: `walkTorsoBob ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <g
          style={{
            ...jt(46, 110),
            animation: `chhatriBob ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <line x1="47" y1="128" x2="43" y2="26" stroke="#c6963a" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="43" cy="18" r="3.2" fill="#fae095" />
          <path d="M43 20 L43 26" stroke="#c6963a" strokeWidth="2.2" />

          <path
            d="M3 47 Q20 21 43 21 Q66 21 83 47 Q70 52 62 47 Q52 52 43 47 Q34 52 24 47 Q16 52 3 47 Z"
            fill={canopy}
            stroke="#fae095"
            strokeWidth="1.45"
          />
          <path d="M16 47 Q43 36 70 47" fill="none" stroke="#fae095" strokeWidth="1" strokeDasharray="3 2" />

          {[7, 24, 43, 62, 79].map((tx, idx) => (
            <g
              key={tx}
              style={{
                ...jt(tx, 47),
                animation: `tasselSwing ${1.45 + idx * 0.12}s ease-in-out ${phaseDelay + idx * 0.15}s infinite`,
              }}
            >
              <line x1={tx} y1="47" x2={tx} y2="59" stroke="#fae095" strokeWidth="1.3" />
              <circle cx={tx} cy="61" r="2.3" fill="#e8cb83" />
            </g>
          ))}
        </g>

        <path
          d="M52 91 Q66 87 79 93 L81 151 Q64 155 50 148 Z"
          fill={achkan}
          stroke="#c6963a"
          strokeWidth="0.95"
        />
        <rect x="51" y="116" width="29" height="5.5" rx="1.5" fill={`url(#${prefix}-gold-zari)`} />

        {/* Holding Arm (2-Joint) */}
        <path d="M64 97 L55 109 L46 107" fill="none" stroke={achkan} strokeWidth="7.4" strokeLinecap="round" />
        <ShapedHand x={45} y={107} rotate={-15} fill={`url(#${prefix}-skin)`} />

        {/* Expressive Dignified Face & Turban */}
        <g style={{ ...jt(62, 85), animation: `humanHeadLook ${strideDuration * 2}s ease-in-out ${phaseDelay}s infinite` }}>
          <ExpressiveFaceLeft
            cx={62}
            cy={73}
            skinId={`${prefix}-skin`}
            beard={isCrimson ? "silver-mustache" : "clean"}
          />
          <path
            d="M52 68 Q54 53 69 54 Q77 57 75 69 Z"
            fill={turban}
            stroke="#fae095"
            strokeWidth="1.05"
          />
        </g>
      </g>
    </svg>
  );
}

interface CelebratingGuestProps {
  variant: "clapping" | "cheering" | "saree-guest";
  duration?: number;
  phaseDelay?: number;
}

/**
 * Individualized Baraat friends & family guests walking LEFT with unique builds,
 * expressive smiling faces, 2-joint stride, clapping, cheering, and silk saree drape.
 */
export function CelebratingGuest({
  variant,
  duration = 1.4,
  phaseDelay = 0,
}: CelebratingGuestProps) {
  if (variant === "saree-guest") {
    const prefix = "cg-sr";
    return (
      <svg
        viewBox="0 0 125 195"
        className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.16)]"
        aria-label="Family guest celebrating in traditional saree"
      >
        <BaraatSharedDefs prefix={prefix} />
        <ellipse cx="60" cy="186" rx="24" ry="4.5" fill="#6b3e22" fillOpacity="0.17" />

        <g style={{ ...jt(62, 156), animation: `walkThighBack ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M58 174 L67 174 L69 183 L56 183 Z" fill="#8c1238" />
        </g>
        <g style={{ ...jt(51, 156), animation: `walkThighFront ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M44 174 L55 174 L55 183 L41 183 Z" fill="#fae095" stroke="#a7721b" strokeWidth="0.6" />
        </g>

        <g style={{ ...jt(60, 118), animation: `femaleGraceSway ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
          {/* Billowing Saree Pallu */}
          <g style={{ ...jt(66, 75), animation: `dupattaBillow ${duration * 1.2}s ease-in-out ${phaseDelay}s infinite` }}>
            <path d="M66 71 Q88 83 91 122 Q79 128 71 109 Z" fill={`url(#${prefix}-crimson-silk)`} stroke="#fae095" strokeWidth="1.05" />
          </g>

          {/* Silk Saree Drape */}
          <path
            d="M49 69 Q62 65 74 71 L79 175 Q60 180 42 174 L46 105 Z"
            fill={`url(#${prefix}-rani-silk)`}
            stroke="#fae095"
            strokeWidth="1.05"
          />
          <path d="M48 69 Q62 90 76 119" fill="none" stroke="#fae095" strokeWidth="2.5" />
          <path d="M43 169 Q60 175 78 169" fill="none" stroke="#fff0bb" strokeWidth="2.5" />

          {/* Far & Near Clapping Arms */}
          <g style={{ ...jt(52, 78), animation: `guestClapLeft ${duration * 0.65}s ease-in-out ${phaseDelay}s infinite` }}>
            <path d="M52 76 L41 85 L36 78" fill="none" stroke={`url(#${prefix}-skin-far)`} strokeWidth="5.2" strokeLinecap="round" />
            <ShapedHand x={35} y={77} rotate={-25} fill={`url(#${prefix}-skin-far)`} />
          </g>
          <g style={{ ...jt(65, 78), animation: `guestClapRight ${duration * 0.65}s ease-in-out ${phaseDelay}s infinite` }}>
            <path d="M65 76 L51 89 L39 80" fill="none" stroke={`url(#${prefix}-skin)`} strokeWidth="5.4" strokeLinecap="round" />
            <ShapedHand x={38} y={79} rotate={-15} fill={`url(#${prefix}-skin)`} />
          </g>

          <g style={{ ...jt(58, 62), animation: `humanHeadLook ${duration * 2.3}s ease-in-out ${phaseDelay}s infinite` }}>
            <ExpressiveFaceLeft cx={57} cy={49} skinId={`${prefix}-skin`} bindi={true} laughing={true} />
            <path d="M51 42 Q59 35 67 44 Q67 54 62 56 Q62 47 51 42 Z" fill="#260b12" />
            <circle cx="67" cy="49" r="4.8" fill="#260b12" />
          </g>
        </g>
      </svg>
    );
  }

  const isCheering = variant === "cheering";
  const prefix = isCheering ? "cg-ch" : "cg-cl";
  const kurta = isCheering ? `url(#${prefix}-emerald-silk)` : `url(#${prefix}-ivory-silk)`;
  const vest = isCheering ? `url(#${prefix}-saffron-silk)` : `url(#${prefix}-crimson-silk)`;

  return (
    <svg
      viewBox="0 0 125 195"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.16)]"
      aria-label={isCheering ? "Wedding guest cheering with raised hand" : "Wedding guest clapping happily"}
    >
      <BaraatSharedDefs prefix={prefix} />
      <ellipse cx="60" cy="186" rx="25" ry="4.5" fill="#6b3e22" fillOpacity="0.18" />

      {/* Far Leg */}
      <g style={{ ...jt(62, 120), animation: `walkThighBack ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M58 118 L62 150 L70 149 L66 118 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <g style={{ ...jt(66, 149), animation: `walkShinBendB ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M62 148 L63 179 L70 179 L70 148 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M57 178 L71 178 L71 184 L55 184 Z" fill="#6b0d29" />
        </g>
      </g>

      {/* Near Leg */}
      <g style={{ ...jt(53, 120), animation: `walkThighFront ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M47 118 L46 150 L55 150 L58 118 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b395" strokeWidth="0.8" />
        <g style={{ ...jt(50, 150), animation: `walkShinBendA ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
          <path d="M46 149 L45 179 L53 179 L55 149 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M39 178 L55 178 L55 184 L37 184 Z" fill="#8c1238" />
        </g>
      </g>

      <g style={{ ...jt(58, 118), animation: `walkTorsoBob ${duration}s ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M45 67 Q59 62 73 68 L75 128 Q58 131 44 125 Z" fill={kurta} stroke="#b69f80" strokeWidth="0.85" />
        <path d="M46 68 Q59 64 71 69 L72 106 Q58 109 45 104 Z" fill={vest} stroke="#fae095" strokeWidth="0.9" />

        {isCheering ? (
          <>
            <g style={{ ...jt(51, 71), animation: `guestCheerWave ${duration * 0.85}s ease-in-out ${phaseDelay}s infinite` }}>
              <path d="M51 71 L38 56 L35 37" fill="none" stroke={kurta} strokeWidth="6.8" strokeLinecap="round" />
              <ShapedHand x={35} y={35} rotate={-80} fill={`url(#${prefix}-skin)`} />
            </g>
            <path d="M67 73 L72 88 L60 97" fill="none" stroke={kurta} strokeWidth="6.8" strokeLinecap="round" />
            <ShapedHand x={59} y={97} rotate={-25} fill={`url(#${prefix}-skin)`} />
          </>
        ) : (
          <>
            <g style={{ ...jt(51, 73), animation: `guestClapLeft ${duration * 0.58}s ease-in-out ${phaseDelay}s infinite` }}>
              <path d="M51 73 L41 85 L36 78" fill="none" stroke={kurta} strokeWidth="6.8" strokeLinecap="round" />
              <ShapedHand x={35} y={77} rotate={-25} fill={`url(#${prefix}-skin-far)`} />
            </g>
            <g style={{ ...jt(66, 73), animation: `guestClapRight ${duration * 0.58}s ease-in-out ${phaseDelay}s infinite` }}>
              <path d="M66 73 L53 89 L41 79" fill="none" stroke={kurta} strokeWidth="7.1" strokeLinecap="round" />
              <ShapedHand x={40} y={78} rotate={-15} fill={`url(#${prefix}-skin)`} />
            </g>
          </>
        )}

        <g style={{ ...jt(57, 62), animation: `humanHeadLook ${duration * 2}s ease-in-out ${phaseDelay}s infinite` }}>
          <ExpressiveFaceLeft
            cx={56}
            cy={49}
            skinId={`${prefix}-skin`}
            beard={isCheering ? "clean" : "silver-mustache"}
            hairColor={isCheering ? "#260b12" : "#6b5f5d"}
            laughing={true}
          />
          <path
            d="M49 43 Q56 34 66 42 Q66 48 63 49 Q61 42 49 43 Z"
            fill={isCheering ? "#260b12" : "#786e6c"}
          />
        </g>
      </g>
    </svg>
  );
}
