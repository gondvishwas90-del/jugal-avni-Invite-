import { BaraatSharedDefs, ExpressiveFaceLeft, ShapedHand, jt } from "./CharacterPrimitives";

interface DholPlayerProps {
  variant: "ustad" | "youth";
  beatDuration?: number;
  phaseDelay?: number;
}

/**
 * Individually articulated human Dhol player facing LEFT.
 * Features distinct facial personality, 2-joint knee-bending stride,
 * 2-joint right (dagga) & fast left (tilli) drumstick strokes, and drum recoil.
 */
export function DholPlayer({
  variant,
  beatDuration = 1.1,
  phaseDelay = 0,
}: DholPlayerProps) {
  const isUstad = variant === "ustad";
  const prefix = isUstad ? "dhol-u" : "dhol-y";
  const kurta = isUstad ? `url(#${prefix}-saffron-silk)` : `url(#${prefix}-emerald-silk)`;
  const kurtaStroke = isUstad ? "#a86411" : "#0e4d3a";
  const vest = isUstad ? `url(#${prefix}-crimson-silk)` : "#580c24";
  const safa = isUstad ? "#d81e5b" : "#e59a28";
  const torsoWidth = isUstad ? 1.06 : 0.96;

  return (
    <svg
      viewBox="0 0 130 195"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.16)]"
      aria-label="Traditional Dhol player beating rhythms"
    >
      <BaraatSharedDefs prefix={prefix} />

      {/* Ground Contact Shadow */}
      <ellipse cx="64" cy="186" rx="28" ry="5" fill="#6b3e22" fillOpacity="0.2" />

      {/* Far Leg (2-Joint Thigh + Shin) */}
      <g
        style={{
          ...jt(66, 120),
          animation: `walkThighBack ${beatDuration * 1.35}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M61 118 L66 150 L74 149 L71 118 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <g
          style={{
            ...jt(70, 149),
            animation: `walkShinBendB ${beatDuration * 1.35}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M66 148 L67 179 L74 179 L74 148 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
          <path d="M60 178 L75 178 L75 184 L57 184 Z" fill="#70102d" stroke="#e8cb83" strokeWidth="0.7" />
        </g>
      </g>

      {/* Near Leg (2-Joint Thigh + Shin) */}
      <g
        style={{
          ...jt(57, 120),
          animation: `walkThighFront ${beatDuration * 1.35}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M51 118 L50 150 L59 150 L62 118 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b294" strokeWidth="0.8" />
        <g
          style={{
            ...jt(54, 150),
            animation: `walkShinBendA ${beatDuration * 1.35}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M50 149 L50 179 L58 179 L59 149 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b294" strokeWidth="0.8" />
          <path d="M43 178 L59 178 L59 184 L41 184 Z" fill="#9e143f" stroke="#fae095" strokeWidth="0.7" />
        </g>
      </g>

      {/* Rhythmic Upper Body & Dhol */}
      <g
        style={{
          ...jt(62, 118),
          animation: `dholBounce ${beatDuration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        {/* Far Left Arm (Tilli Thin Stick at syncopated rhythm) */}
        <g
          style={{
            ...jt(55, 74),
            animation: `dholLeftShoulder ${beatDuration * 0.62}s ease-in-out ${phaseDelay - 0.15}s infinite`,
          }}
        >
          <path
            d="M55 74 L43 87 L40 97"
            fill="none"
            stroke={kurta}
            strokeWidth="7.4"
            strokeLinecap="round"
          />
          <ShapedHand x={39} y={98} rotate={-40} fill={`url(#${prefix}-skin-far)`} />
          <line
            x1="39"
            y1="98"
            x2="26"
            y2="115"
            stroke="#f7e2b6"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </g>

        {/* Kurta & Embroidered Bandi Vest */}
        <g transform={`translate(${(1 - torsoWidth) * 62}, 0) scale(${torsoWidth}, 1)`}>
          <path
            d="M47 67 Q62 63 76 69 L78 124 Q60 128 46 122 Z"
            fill={kurta}
            stroke={kurtaStroke}
            strokeWidth="0.85"
          />
          {/* Subtle Silk Fold Lines */}
          <path d="M53 98 Q56 112 52 123 M68 99 Q71 112 67 124" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1" />
          <path
            d="M48 68 Q62 65 73 69 L73 104 Q60 107 47 102 Z"
            fill={vest}
            stroke="#fae095"
            strokeWidth="0.95"
          />
          {/* Gold Buttons */}
          {[75, 84, 93].map((by) => (
            <circle key={by} cx="55" cy={by} r="1.4" fill="#fae095" />
          ))}
        </g>

        {/* Slung Royal Dhol Drum */}
        <g
          style={{
            ...jt(50, 104),
            animation: `dholDrumRecoil ${beatDuration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <line x1="68" y1="68" x2="41" y2="98" stroke="#f3d689" strokeWidth="2.6" />
          <g transform="rotate(-15 50 107)">
            <rect
              x="29"
              y="94"
              width="40"
              height="27"
              rx="4.5"
              fill="#7c3214"
              stroke="#fae095"
              strokeWidth="1.15"
            />
            <path
              d="M33 95 L39 120 L45 95 L51 120 L57 95 L63 120"
              fill="none"
              stroke="#d81e5b"
              strokeWidth="1.35"
            />
            <ellipse cx="29" cy="107.5" rx="4.8" ry="13.5" fill="#fbf2df" stroke="#c6963a" strokeWidth="1.05" />
            <ellipse cx="69" cy="107.5" rx="4.2" ry="13" fill="#f3e1c2" stroke="#c6963a" strokeWidth="1.05" />
          </g>
        </g>

        {/* Near Right Arm (2-Joint Shoulder + Elbow + Curved Dagga Stick) */}
        <g
          style={{
            ...jt(68, 74),
            animation: `dholRightShoulder ${beatDuration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path
            d="M68 74 L73 89"
            fill="none"
            stroke={kurta}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <g
            style={{
              ...jt(73, 89),
              animation: `dholRightForearm ${beatDuration}s ease-in-out ${phaseDelay}s infinite`,
            }}
          >
            <path
              d="M73 89 L60 100"
              fill="none"
              stroke={kurta}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <ShapedHand x={59} y={100} rotate={-30} fill={`url(#${prefix}-skin)`} />
            <path
              d="M58 100 Q48 103 42 110"
              fill="none"
              stroke="#f2d694"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Expressive Head & Layered Safa */}
        <g style={{ ...jt(60, 62), animation: `humanHeadLook ${beatDuration * 2.4}s ease-in-out ${phaseDelay}s infinite` }}>
          <ExpressiveFaceLeft
            cx={59}
            cy={49}
            skinId={`${prefix}-skin`}
            beard={isUstad ? "full-beard" : "mustache"}
            laughing={true}
          />
          <path
            d="M49 44 Q51 29 66 30 Q74 34 72 46 Q61 47 49 44 Z"
            fill={safa}
            stroke="#fae095"
            strokeWidth="1.05"
          />
          <path
            d="M51 39 Q62 35 71 42"
            fill="none"
            stroke={`url(#${prefix}-gold-zari)`}
            strokeWidth="1.8"
          />
          <path
            d="M70 44 Q79 52 77 65"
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

interface BandMemberProps {
  instrument: "trumpet" | "cymbal";
  strideDuration?: number;
  phaseDelay?: number;
}

/**
 * Humanized Royal Wedding Band Musician facing LEFT with 2-joint stride,
 * expressive facial details, and instrument-specific upper-body & arm motion.
 */
export function BandMember({
  instrument,
  strideDuration = 1.45,
  phaseDelay = 0,
}: BandMemberProps) {
  const isTrumpet = instrument === "trumpet";
  const prefix = isTrumpet ? "band-t" : "band-c";
  const jacket = isTrumpet ? `url(#${prefix}-crimson-silk)` : `url(#${prefix}-indigo-silk)`;

  return (
    <svg
      viewBox="0 0 130 195"
      className="h-full w-auto overflow-visible drop-shadow-[0_6px_10px_rgba(64,12,28,0.16)]"
      aria-label={isTrumpet ? "Wedding band brass trumpet player" : "Wedding band cymbal player"}
    >
      <BaraatSharedDefs prefix={prefix} />

      <ellipse cx="64" cy="186" rx="26" ry="4.5" fill="#6b3e22" fillOpacity="0.18" />

      {/* Far Leg */}
      <g
        style={{
          ...jt(66, 120),
          animation: `walkThighBack ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M62 118 L66 150 L74 149 L70 118 Z" fill="#dfd2be" stroke="#bfa98b" strokeWidth="0.8" />
        <g
          style={{
            ...jt(70, 149),
            animation: `walkShinBendB ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M66 148 L67 179 L74 179 L74 148 Z" fill="#dfd2be" stroke="#bfa98b" strokeWidth="0.8" />
          <path d="M61 178 L75 178 L75 184 L58 184 Z" fill="#4f091f" />
        </g>
      </g>

      {/* Near Leg */}
      <g
        style={{
          ...jt(57, 120),
          animation: `walkThighFront ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path d="M52 118 L50 150 L59 150 L62 118 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b395" strokeWidth="0.8" />
        <g
          style={{
            ...jt(54, 150),
            animation: `walkShinBendA ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
          }}
        >
          <path d="M50 149 L49 179 L57 179 L59 149 Z" fill={`url(#${prefix}-ivory-silk)`} stroke="#c8b395" strokeWidth="0.8" />
          <path d="M42 178 L58 178 L58 184 L40 184 Z" fill="#7f1030" />
        </g>
      </g>

      {/* Band Uniform Torso & Instrument */}
      <g
        style={{
          ...jt(61, 118),
          animation: isTrumpet
            ? `hornPlayTorso ${strideDuration * 1.4}s ease-in-out ${phaseDelay}s infinite`
            : `walkTorsoBob ${strideDuration}s ease-in-out ${phaseDelay}s infinite`,
        }}
      >
        <path
          d="M49 66 Q62 61 75 67 L76 122 Q60 125 48 120 Z"
          fill={jacket}
          stroke="#fae095"
          strokeWidth="1"
        />
        {/* Brass Frogging & Epaulette */}
        <path
          d="M50 75 L69 75 M50 84 L69 84 M50 93 L69 93"
          stroke="#f4d88c"
          strokeWidth="1.4"
        />
        <ellipse cx="67" cy="67" rx="6.5" ry="3.2" fill="#fae095" />

        {isTrumpet ? (
          <g
            style={{
              ...jt(63, 70),
              animation: `hornArmLift ${strideDuration * 1.4}s ease-in-out ${phaseDelay}s infinite`,
            }}
          >
            {/* Far Arm */}
            <path d="M55 71 L43 68 L39 58" fill="none" stroke={jacket} strokeWidth="6.8" strokeLinecap="round" />
            {/* Near Arm */}
            <path d="M67 72 L56 76 L43 58" fill="none" stroke={jacket} strokeWidth="7.4" strokeLinecap="round" />
            <ShapedHand x={42} y={57} rotate={-25} fill={`url(#${prefix}-skin)`} />

            {/* Gleaming Brass Trumpet Pointing LEFT */}
            <path
              d="M50 54 L18 50 L9 43 L9 59 L18 53 L50 56 Z"
              fill="#f6d57a"
              stroke="#9e6d1c"
              strokeWidth="0.9"
            />
            <ellipse cx="9" cy="51" rx="2.6" ry="8" fill="#fff0bb" stroke="#9e6d1c" strokeWidth="0.85" />
          </g>
        ) : (
          <>
            {/* Far Arm + Left Cymbal */}
            <g
              style={{
                ...jt(54, 72),
                animation: `cymbalClapLeft ${strideDuration * 0.72}s ease-in-out ${phaseDelay}s infinite`,
              }}
            >
              <path d="M54 72 L42 81 L34 74" fill="none" stroke={jacket} strokeWidth="6.8" strokeLinecap="round" />
              <ShapedHand x={33} y={73} rotate={-20} fill={`url(#${prefix}-skin-far)`} />
              <ellipse cx="27" cy="73" rx="3.8" ry="12" fill="#f6d87d" stroke="#9e6d1c" strokeWidth="0.95" />
            </g>

            {/* Near Arm + Right Cymbal */}
            <g
              style={{
                ...jt(67, 72),
                animation: `cymbalClapRight ${strideDuration * 0.72}s ease-in-out ${phaseDelay}s infinite`,
              }}
            >
              <path d="M67 72 L55 83 L41 77" fill="none" stroke={jacket} strokeWidth="7.4" strokeLinecap="round" />
              <ShapedHand x={40} y={76} rotate={-15} fill={`url(#${prefix}-skin)`} />
              <ellipse cx="34" cy="75" rx="3.8" ry="12" fill="#fae6ab" stroke="#9e6d1c" strokeWidth="0.95" />
            </g>
          </>
        )}

        {/* Face & Plumed Royal Band Cap */}
        <ExpressiveFaceLeft
          cx={59}
          cy={49}
          skinId={`${prefix}-skin`}
          beard={isTrumpet ? "mustache" : "full-beard"}
          laughing={!isTrumpet}
        />
        <path
          d="M49 43 Q51 31 65 31 Q72 34 70 44 Z"
          fill={jacket}
          stroke="#fae095"
          strokeWidth="1.05"
        />
        <path
          d="M56 31 Q53 19 60 20 Q62 26 59 31 Z"
          fill="#fdf8ef"
          stroke="#e8cb83"
          strokeWidth="0.85"
        />
      </g>
    </svg>
  );
}
