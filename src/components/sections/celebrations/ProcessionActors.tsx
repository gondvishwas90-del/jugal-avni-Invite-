import {
  ArticulatedHand,
  ExpressiveHumanFace,
  SceneSharedDefs,
  jt,
} from "./CharacterRigPrimitives";

/**
 * Royal Chhatri Umbrella Bearer facing LEFT (viewBox 130x220).
 * Independently articulated walking stride and swaying golden chhatri tassels.
 */
export function RiggedUmbrellaBearer({
  prefix,
  variant = "crimson",
  strideDuration = 1.65,
  phaseDelay = 0,
  roleAttr = "chhatri",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  variant?: "crimson" | "ivory";
  strideDuration?: number;
  phaseDelay?: number;
  roleAttr?: string;
  className?: string;
}) {
  const isCrimson = variant === "crimson";
  const canopy = isCrimson ? `url(#${prefix}-crimson)` : `url(#${prefix}-ivory)`;
  const achkan = isCrimson ? `url(#${prefix}-ivory)` : `url(#${prefix}-crimson)`;

  return (
    <svg viewBox="0 0 130 220" className={className} data-actor={roleAttr} aria-label="Royal wedding chhatri umbrella bearer">
      <SceneSharedDefs prefix={prefix} />
      <ellipse cx="64" cy="210" rx="26" ry="5" fill="#6b3e22" fillOpacity="0.18" />

      <g style={{ ...jt(68, 144), animation: `storyWalkThighBack ${strideDuration}s ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M64 142 L68 174 L76 173 L72 142 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <path d="M68 172 L69 203 L76 203 L76 172 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <path d="M63 202 L77 202 L77 208 L60 208 Z" fill="#5e0d26" />
      </g>
      <g style={{ ...jt(59, 144), animation: `storyWalkThighFront ${strideDuration}s ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M53 142 L51 174 L60 174 L64 142 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b395" strokeWidth="0.8" />
        <path d="M51 173 L50 203 L58 203 L60 173 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b395" strokeWidth="0.8" />
        <path d="M43 202 L59 202 L59 208 L41 208 Z" fill="#8c1238" />
      </g>

      <g style={{ ...jt(64, 142), animation: `storyTorsoBreathe ${strideDuration}s ease-in-out ${phaseDelay}s infinite` }}>
        <g style={{ ...jt(46, 110), animation: `storyFabricSway ${strideDuration * 1.4}s ease-in-out ${phaseDelay}s infinite` }}>
          <line x1="47" y1="128" x2="43" y2="26" stroke="#c6963a" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="43" cy="18" r="3.2" fill="#fae095" />
          <path
            d="M3 47 Q20 21 43 21 Q66 21 83 47 Q70 52 62 47 Q52 52 43 47 Q34 52 24 47 Q16 52 3 47 Z"
            fill={canopy}
            stroke="#fae095"
            strokeWidth="1.4"
          />
          {[8, 25, 43, 61, 78].map((tx) => (
            <g key={tx}>
              <line x1={tx} y1="47" x2={tx} y2="59" stroke="#fae095" strokeWidth="1.2" />
              <circle cx={tx} cy="61" r="2.1" fill="#e8cb83" />
            </g>
          ))}
        </g>

        <path d="M52 91 Q66 87 79 93 L81 151 Q64 155 50 148 Z" fill={achkan} stroke="#c6963a" strokeWidth="0.95" />
        <rect x="51" y="116" width="29" height="5.2" rx="1.5" fill={`url(#${prefix}-gold)`} />
        <path d="M64 97 L55 109 L46 107" fill="none" stroke={achkan} strokeWidth="7.4" strokeLinecap="round" />
        <ArticulatedHand x={45} y={107} rotate={-15} fill={`url(#${prefix}-skin)`} />

        <g style={jt(62, 85)}>
          <ExpressiveHumanFace cx={62} cy={73} skinId={`${prefix}-skin`} facing="left" beard="silver-mustache" />
          <path d="M52 68 Q54 53 69 54 Q77 57 75 69 Z" fill="#9e143f" stroke="#fae095" strokeWidth="1" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Royal Brass Band Musician (Trumpet or Cymbals) facing LEFT (viewBox 135x200).
 */
export function RiggedBandPlayer({
  prefix,
  instrument,
  strideDuration = 1.45,
  phaseDelay = 0,
  roleAttr = "band",
  className = "h-full w-auto overflow-visible",
}: {
  prefix: string;
  instrument: "trumpet" | "cymbal";
  strideDuration?: number;
  phaseDelay?: number;
  roleAttr?: string;
  className?: string;
}) {
  const isTrumpet = instrument === "trumpet";
  const jacket = isTrumpet ? `url(#${prefix}-crimson)` : `url(#${prefix}-indigo)`;

  return (
    <svg viewBox="0 0 135 200" className={className} data-actor={roleAttr} aria-label="Royal wedding brass band musician">
      <SceneSharedDefs prefix={prefix} />
      <ellipse cx="64" cy="188" rx="26" ry="4.5" fill="#6b3e22" fillOpacity="0.18" />

      <g style={{ ...jt(66, 122), animation: `storyWalkThighBack ${strideDuration}s ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M62 120 L66 153 L74 152 L70 120 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <path d="M66 152 L67 182 L74 182 L74 152 Z" fill="#e5d5bc" stroke="#bea687" strokeWidth="0.8" />
        <path d="M60 181 L75 181 L75 187 L58 187 Z" fill="#4f0a20" />
      </g>
      <g style={{ ...jt(57, 122), animation: `storyWalkThighFront ${strideDuration}s ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M51 120 L50 153 L59 153 L62 120 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b395" strokeWidth="0.8" />
        <path d="M50 152 L49 182 L57 182 L59 152 Z" fill={`url(#${prefix}-ivory)`} stroke="#c8b395" strokeWidth="0.8" />
        <path d="M42 181 L58 181 L58 187 L40 187 Z" fill="#8c1238" />
      </g>

      <g style={{ ...jt(62, 120), animation: `storyTorsoBreathe ${strideDuration}s ease-in-out ${phaseDelay}s infinite` }}>
        <path d="M48 69 Q62 65 76 70 L78 128 Q62 132 47 126 Z" fill={jacket} stroke="#fae095" strokeWidth="1" />
        <path d="M50 79 L74 79 M50 92 L74 92" stroke="#fae095" strokeWidth="1.2" />

        {isTrumpet ? (
          <g style={{ ...jt(62, 74), animation: `storyShoulderShimmy ${strideDuration * 1.1}s ease-in-out ${phaseDelay}s infinite` }}>
            <path d="M66 76 L52 84 L41 72" fill="none" stroke={jacket} strokeWidth="7.2" strokeLinecap="round" />
            <ArticulatedHand x={40} y={71} rotate={-25} fill={`url(#${prefix}-skin)`} />
            <path d="M48 56 L17 50 L9 43 L9 61 L17 54 L48 58 Z" fill={`url(#${prefix}-gold)`} stroke="#8e641b" strokeWidth="0.8" />
          </g>
        ) : (
          <>
            <g style={{ ...jt(52, 76), animation: `storyClapLeft ${strideDuration * 0.7}s ease-in-out ${phaseDelay}s infinite` }}>
              <path d="M52 76 L41 87 L34 78" fill="none" stroke={jacket} strokeWidth="6.8" strokeLinecap="round" />
              <ellipse cx="32" cy="77" rx="3.2" ry="11" fill={`url(#${prefix}-gold)`} stroke="#8e641b" strokeWidth="0.8" />
            </g>
            <g style={{ ...jt(67, 76), animation: `storyClapRight ${strideDuration * 0.7}s ease-in-out ${phaseDelay}s infinite` }}>
              <path d="M67 76 L55 89 L42 79" fill="none" stroke={jacket} strokeWidth="7.2" strokeLinecap="round" />
              <ellipse cx="40" cy="78" rx="3.2" ry="11" fill={`url(#${prefix}-gold)`} stroke="#8e641b" strokeWidth="0.8" />
            </g>
          </>
        )}

        <g style={jt(60, 62)}>
          <ExpressiveHumanFace cx={59} cy={50} skinId={`${prefix}-skin`} facing="left" beard="mustache" />
          <path d="M49 44 Q51 31 67 32 Q74 36 72 47 Z" fill={isTrumpet ? "#9e143f" : "#1c335e"} stroke="#fae095" strokeWidth="1" />
          <path d="M52 33 Q61 23 64 33" fill="#fae095" />
        </g>
      </g>
    </svg>
  );
}
