import { BaraatSharedDefs, ExpressiveFaceLeft, ShapedHand, jt } from "./CharacterPrimitives";

/**
 * Prominent royal centerpiece: Groom Jugal in ivory-gold brocade sherwani,
 * crimson velvet stole & swaying pearl sehra astride a sculpted white ghodi
 * with independent neck, head, ear, tail, and 4-beat two-segment leg motion.
 */
export function GroomOnHorse() {
  return (
    <svg
      viewBox="0 0 250 220"
      className="h-full w-auto overflow-visible drop-shadow-[0_8px_14px_rgba(64,12,28,0.18)]"
      aria-label="Groom Jugal riding a decorated white wedding horse"
    >
      <BaraatSharedDefs prefix="groom" />
      <defs>
        <linearGradient id="ghodi-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f6eee3" />
          <stop offset="100%" stopColor="#e2d1bc" />
        </linearGradient>
        <linearGradient id="ghodi-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eae0d1" />
          <stop offset="100%" stopColor="#c3ae95" />
        </linearGradient>
        <radialGradient id="groom-halo" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#fae095" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#f3d173" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#f3d173" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Royal Aura Highlighting the Groom */}
      <ellipse cx="122" cy="108" rx="95" ry="90" fill="url(#groom-halo)" />

      {/* Ground Contact Shadow */}
      <ellipse cx="122" cy="209" rx="72" ry="7" fill="#6b3e22" fillOpacity="0.22" />

      {/* ================================================================
          FAR-SIDE LEGS (4-Beat Offsets: Back-Left -1s, Front-Left -1.5s)
         ================================================================ */}
      <g
        style={{
          ...jt(164, 136),
          animation: "horseLegUpper 2s ease-in-out -1s infinite",
        }}
      >
        <path
          d="M155 134 Q166 151 169 170 L158 171 Q154 154 147 138 Z"
          fill="url(#ghodi-shade)"
          stroke="#baa287"
          strokeWidth="0.9"
        />
        <g
          style={{
            ...jt(163, 170),
            animation: "horseHindLower 2s ease-in-out -1s infinite",
          }}
        >
          <path
            d="M158 169 L161 201 L168 201 L168 170 Z"
            fill="url(#ghodi-shade)"
            stroke="#baa287"
            strokeWidth="0.9"
          />
          <path d="M158 200 L169 200 L169 207 L156 207 Z" fill="#684d3d" />
          <ellipse cx="164" cy="197" rx="5.2" ry="1.9" fill="#c6963a" />
        </g>
      </g>

      <g
        style={{
          ...jt(80, 136),
          animation: "horseLegUpper 2s ease-in-out -1.5s infinite",
        }}
      >
        <path
          d="M74 134 Q76 152 77 170 L86 170 Q86 152 87 135 Z"
          fill="url(#ghodi-shade)"
          stroke="#baa287"
          strokeWidth="0.9"
        />
        <g
          style={{
            ...jt(81, 170),
            animation: "horseFrontLower 2s ease-in-out -1.5s infinite",
          }}
        >
          <path
            d="M77 169 L75 201 L82 201 L85 169 Z"
            fill="url(#ghodi-shade)"
            stroke="#baa287"
            strokeWidth="0.9"
          />
          <path d="M73 200 L83 200 L83 207 L71 207 Z" fill="#684d3d" />
          <ellipse cx="79" cy="197" rx="4.8" ry="1.9" fill="#c6963a" />
        </g>
      </g>

      {/* ================================================================
          HORSE TORSO, TAIL, NECK, HEAD, EARS & GROOM
         ================================================================ */}
      <g style={{ ...jt(122, 130), animation: "horseBodyWalk 1s ease-in-out infinite" }}>
        {/* Flowing Swishing White Tail */}
        <g style={{ ...jt(180, 108), animation: "horseTailSwish 1.85s ease-in-out infinite" }}>
          <path
            d="M179 109 Q204 114 208 144 Q212 168 201 180 Q192 167 192 146 Q190 126 175 115 Z"
            fill="url(#ghodi-coat)"
            stroke="#c9b49b"
            strokeWidth="0.9"
          />
          <path d="M182 114 Q197 132 199 164" fill="none" stroke="#e5d7c5" strokeWidth="1.3" />
        </g>

        {/* Sculpted White Mare Body */}
        <path
          d="M65 116 Q72 99 98 100 L160 99 Q181 100 182 120 Q182 141 162 145 Q125 148 88 145 Q65 142 65 116 Z"
          fill="url(#ghodi-coat)"
          stroke="#c7b299"
          strokeWidth="1"
        />

        {/* Coral-Pink & Gold Zari Jhool (Royal Saddle Cloth) */}
        <path
          d="M92 99 Q124 106 160 99 Q173 116 168 144 Q130 150 88 141 Q86 120 92 99 Z"
          fill="url(#groom-rani-silk)"
          stroke="#fae095"
          strokeWidth="1.6"
        />
        <path
          d="M97 108 L158 108 M93 135 Q128 141 164 135"
          fill="none"
          stroke="url(#groom-gold-zari)"
          strokeWidth="1.3"
          strokeDasharray="3.5 2.5"
        />
        {[97, 109, 121, 133, 145, 157].map((x) => (
          <circle key={x} cx={x} cy="141" r="2.2" fill="#fae095" />
        ))}

        {/* Chest Breastplate with Gold Bells */}
        <path
          d="M66 116 Q80 124 96 119"
          fill="none"
          stroke="#a31542"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <circle cx="74" cy="121" r="2.3" fill="#fae095" />
        <circle cx="85" cy="123" r="2.3" fill="#fae095" />

        {/* Independent Arched Neck */}
        <g style={{ ...jt(78, 115), animation: "horseNeckBob 2s ease-in-out infinite" }}>
          {/* Flowing Mane with Gold Ribbons */}
          <path
            d="M80 103 Q72 84 63 66 Q59 54 53 49 Q64 55 70 70 Q79 87 88 101 Z"
            fill="#fffdf8"
            stroke="#cfc0aa"
            strokeWidth="0.9"
          />
          {/* Crimson & Gold Netted Neck Covering (Rajasthani Miniature Jhool Caparison) */}
          <path
            d="M64 117 Q57 93 48 63 Q45 53 51 49 Q63 53 76 78 Q89 97 95 105 Z"
            fill="url(#ghodi-coat)"
            stroke="#c7b299"
            strokeWidth="1"
          />
          <path
            d="M51 54 Q63 58 76 78 Q83 90 88 99 Q75 99 67 86 Q57 70 51 54 Z"
            fill="url(#groom-crimson-silk)"
            fillOpacity="0.88"
            stroke="#fae095"
            strokeWidth="1"
          />
          <path
            d="M54 58 L69 78 M60 59 L77 84 M57 72 L73 66 M65 84 L81 78"
            fill="none"
            stroke="#fae095"
            strokeOpacity="0.72"
            strokeWidth="0.9"
          />
          {/* Marigold & Rose Garland */}
          <path
            d="M55 72 Q67 93 83 105"
            fill="none"
            stroke="#e59a28"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="1 5"
          />
          <path
            d="M58 76 Q70 96 85 107"
            fill="none"
            stroke="#d81e5b"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeDasharray="1 6"
          />

          {/* Independent Head & Ear Motion */}
          <g style={{ ...jt(49, 55), animation: "horseHeadNod 2s ease-in-out -0.25s infinite" }}>
            {/* Independent Twitching Ears */}
            <g style={{ ...jt(47, 48), animation: "horseEarFlick 4.2s ease-in-out infinite" }}>
              <path d="M46 49 L44 35 L52 44 Z" fill="#faf3e8" stroke="#c7b299" strokeWidth="0.9" />
              <path d="M52 49 L53 37 L57 47 Z" fill="#ede1cf" stroke="#c7b299" strokeWidth="0.8" />
            </g>

            {/* Sculpted Head Profile Facing LEFT */}
            <path
              d="M54 50 Q44 43 35 52 L19 71 Q15 78 21 83 Q28 86 37 79 L53 68 Q59 61 54 50 Z"
              fill="url(#ghodi-coat)"
              stroke="#c7b299"
              strokeWidth="1"
            />
            {/* Royal Plumed Kalgi */}
            <path
              d="M42 45 Q32 25 46 20 Q49 30 45 44 Z"
              fill="#d81e5b"
              stroke="#fae095"
              strokeWidth="1"
            />
            <circle cx="42" cy="46" r="3" fill="#fae095" />

            {/* Bridle, Reins & Expressive Eye */}
            <path
              d="M42 51 L27 75 M38 58 L48 64 M24 77 Q58 95 101 80"
              fill="none"
              stroke="#a31542"
              strokeWidth="1.5"
            />
            <ellipse cx="37.5" cy="59" rx="2.1" ry="1.5" fill="#2c0b16" />
            <circle cx="37" cy="58.4" r="0.55" fill="#ffffff" />
          </g>
        </g>

        {/* ================================================================
            GROOM JUGAL — PROMINENT, GRACEFUL & INDEPENDENTLY ARTICULATED
           ================================================================ */}
        <g style={{ ...jt(124, 102), animation: "groomSaddleSway 1s ease-in-out infinite" }}>
          {/* Groom Seated Leg & Upturned Gold Mojari */}
          <path
            d="M117 97 Q106 109 105 128 L115 129 Q118 114 128 102 Z"
            fill="url(#groom-ivory-silk)"
            stroke="#c6b092"
            strokeWidth="0.9"
          />
          <path
            d="M103 127 Q95 131 97 134 L116 133 L115 127 Z"
            fill="#9e143f"
            stroke="#fae095"
            strokeWidth="0.9"
          />

          {/* Flowing Crimson Velvet Stole Behind Shoulder */}
          <g style={{ ...jt(130, 66), animation: "stoleFlow 2.6s ease-in-out infinite" }}>
            <path
              d="M132 65 Q145 86 144 114 L134 112 Q134 88 125 68 Z"
              fill="url(#groom-crimson-silk)"
              stroke="#fae095"
              strokeWidth="0.9"
            />
          </g>

          {/* Curved Ceremonial Silver Talwar Sword Over Shoulder */}
          <path
            d="M126 83 Q142 64 152 44 Q146 66 131 86 Z"
            fill="#eef2f6"
            stroke="#9da7b4"
            strokeWidth="0.85"
          />
          <path d="M124 85 L129 81" stroke="#fae095" strokeWidth="2.4" strokeLinecap="round" />

          {/* Sculpted Pearl-Ivory Gold-Dotted Brocade Sherwani with Emerald Sash */}
          <path
            d="M112 60 Q125 56 138 62 L143 110 Q124 115 107 106 Z"
            fill="url(#groom-ivory-silk)"
            stroke="#fae095"
            strokeWidth="1.2"
          />
          {[
            [118, 76],
            [130, 74],
            [115, 90],
            [128, 88],
            [136, 98],
            [121, 102],
          ].map(([dx, dy], i) => (
            <circle key={i} cx={dx} cy={dy} r="1.2" fill="#c6963a" />
          ))}
          {/* Gold Zari Collar & Vertical Placket */}
          <path
            d="M114 62 Q122 76 116 104"
            fill="none"
            stroke="url(#groom-gold-zari)"
            strokeWidth="2"
          />
          {/* Royal Teal-Green Sash Draped Across Shoulder */}
          <path
            d="M114 62 Q123 82 112 106 L105 104 Q113 82 108 64 Z"
            fill="url(#groom-emerald-silk)"
            stroke="#fae095"
            strokeWidth="0.9"
          />
          {/* Pearl & Emerald Kantha Mala */}
          <path
            d="M115 64 Q124 79 131 65"
            fill="none"
            stroke="#fff7e6"
            strokeWidth="2.4"
            strokeDasharray="1.5 2"
          />
          <circle cx="123" cy="75" r="2.2" fill="#176a52" stroke="#fae095" strokeWidth="0.7" />

          {/* Far Left Arm Holding Tasseled Reins */}
          <path
            d="M114 67 Q104 75 99 81"
            fill="none"
            stroke="#f7eedf"
            strokeWidth="6.8"
            strokeLinecap="round"
          />
          <ShapedHand x={98} y={81} rotate={-25} fill="#e3a77b" />

          {/* Near Right Arm: 2-Joint Greeting / Talwar Hilt Gesture */}
          <g style={{ ...jt(130, 67), animation: "groomHandGreet 2.8s ease-in-out infinite" }}>
            <path
              d="M130 67 L123 82"
              fill="none"
              stroke="#fffcf6"
              strokeWidth="7.2"
              strokeLinecap="round"
            />
            <g style={{ ...jt(123, 82), animation: "groomForearmWave 2.8s ease-in-out infinite" }}>
              <path
                d="M123 82 L108 69"
                fill="none"
                stroke="#fffcf6"
                strokeWidth="6.2"
                strokeLinecap="round"
              />
              <ShapedHand x={107} y={67} rotate={-35} fill="#e3a77b" />
              {/* Sacred Pink Lotus Flower in Groom's Right Hand */}
              <g transform="translate(104, 57)">
                <line x1="2" y1="9" x2="2" y2="3" stroke="#227a56" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M2 5 C-3 2 -3 -4 2 -5 C7 -4 7 2 2 5 Z" fill="#e95884" stroke="#fae095" strokeWidth="0.6" />
                <path d="M2 5 C-5 4 -6 -1 -1 -2 M2 5 C9 4 10 -1 5 -2" fill="#f58dad" stroke="#fae095" strokeWidth="0.5" />
              </g>
            </g>
          </g>

          {/* Groom Head, Expressive Smile, Safa & Swaying Pearl Sehra */}
          <g style={{ ...jt(124, 57), animation: "groomHeadSmile 3.6s ease-in-out infinite" }}>
            <ExpressiveFaceLeft
              cx={122}
              cy={47}
              skinId="groom-skin"
              beard="full-beard"
              laughing={false}
            />

            {/* Royal Antique-Gold Zari Pagdi Turban */}
            <path
              d="M111 42 Q112 26 127 27 Q137 30 135 44 Q124 45 111 42 Z"
              fill="url(#groom-gold-zari)"
              stroke="#784f12"
              strokeWidth="1.15"
            />
            <path
              d="M113 38 Q124 33 134 40"
              fill="none"
              stroke="url(#groom-gold-zari)"
              strokeWidth="2.2"
            />
            {/* Safa Tail */}
            <path
              d="M133 42 Q142 52 139 68"
              fill="none"
              stroke="#9e143f"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            {/* Sarpech & Feather Kalgi */}
            <path
              d="M118 31 Q113 14 125 14 Q126 24 120 31 Z"
              fill="#fff9ec"
              stroke="#c6963a"
              strokeWidth="0.9"
            />
            <circle cx="118" cy="32" r="2.8" fill="#fae095" />

            {/* Swaying Pearl & Gold Sehra Strands */}
            <g style={{ ...jt(113, 41), animation: "sehraSway 2.2s ease-in-out infinite" }}>
              {[0, 3.2, 6.4].map((offset) => (
                <line
                  key={offset}
                  x1={112 + offset}
                  y1={41}
                  x2={110 + offset}
                  y2={57}
                  stroke="#fffaf0"
                  strokeWidth="1.2"
                  strokeDasharray="1.5 2.2"
                />
              ))}
            </g>
          </g>
        </g>
      </g>

      {/* ================================================================
          NEAR-SIDE LEGS (4-Beat Offsets: Back-Right 0s, Front-Right -0.5s)
         ================================================================ */}
      <g
        style={{
          ...jt(169, 136),
          animation: "horseLegUpper 2s ease-in-out 0s infinite",
        }}
      >
        <path
          d="M160 134 Q172 151 174 170 L163 171 Q159 154 152 138 Z"
          fill="url(#ghodi-coat)"
          stroke="#c7b299"
          strokeWidth="0.9"
        />
        <g
          style={{
            ...jt(168, 170),
            animation: "horseHindLower 2s ease-in-out 0s infinite",
          }}
        >
          <path
            d="M163 169 L166 202 L173 202 L173 170 Z"
            fill="url(#ghodi-coat)"
            stroke="#c7b299"
            strokeWidth="0.9"
          />
          <path d="M163 201 L174 201 L174 208 L161 208 Z" fill="#5c4031" />
          <ellipse cx="169" cy="198" rx="5.2" ry="1.9" fill="#fae095" />
        </g>
      </g>

      <g
        style={{
          ...jt(85, 136),
          animation: "horseLegUpper 2s ease-in-out -0.5s infinite",
        }}
      >
        <path
          d="M79 134 Q81 152 82 170 L91 170 Q91 152 92 135 Z"
          fill="url(#ghodi-coat)"
          stroke="#c7b299"
          strokeWidth="0.9"
        />
        <g
          style={{
            ...jt(86, 170),
            animation: "horseFrontLower 2s ease-in-out -0.5s infinite",
          }}
        >
          <path
            d="M82 169 L80 202 L87 202 L90 169 Z"
            fill="url(#ghodi-coat)"
            stroke="#c7b299"
            strokeWidth="0.9"
          />
          <path d="M78 201 L88 201 L88 208 L76 208 Z" fill="#5c4031" />
          <ellipse cx="84" cy="198" rx="4.8" ry="1.9" fill="#fae095" />
        </g>
      </g>
    </svg>
  );
}
