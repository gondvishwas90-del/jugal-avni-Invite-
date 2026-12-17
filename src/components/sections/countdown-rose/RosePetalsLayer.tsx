"use client";

import React, { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

interface RosePetalsLayerProps {
  layer: "back" | "front";
}

const PALETTE = [
  "#f9a8c4",
  "#f472a6",
  "#fbcfe1",
  "#ec6f9b",
  "#fda4b8",
  "#f7b7cf",
];

// Deterministic pseudo-random table so SSR/client hydration matches cleanly with zero flicker
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function RosePetalsLayer({ layer }: RosePetalsLayerProps) {
  const reduced = useReducedMotion();

  const items = useMemo(() => {
    const count = layer === "back" ? 8 : 7;
    const salt = layer === "back" ? 1 : 20;
    return Array.from({ length: count }, (_, idx) => {
      const isBlossom = seeded(idx, salt + 1) < 0.3;
      const size = Math.round(
        isBlossom
          ? 15 + seeded(idx, salt + 2) * 9
          : 12 + seeded(idx, salt + 2) * 8
      );
      const duration = 7 + seeded(idx, salt + 3) * 6;
      const delay = -(seeded(idx, salt + 4) * duration);
      return {
        id: `${layer}-${idx}`,
        isBlossom,
        size,
        left: `${Math.round(seeded(idx, salt + 5) * 96)}%`,
        duration: `${duration.toFixed(2)}s`,
        delay: `${delay.toFixed(2)}s`,
        opacity: (0.65 + seeded(idx, salt + 6) * 0.3).toFixed(2),
        color: PALETTE[idx % PALETTE.length],
      };
    });
  }, [layer]);

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-[10px] -left-[16px] -right-[16px] -top-[30px] overflow-hidden [container-type:size] ${
        layer === "back" ? "z-0" : "z-20"
      }`}
    >
      {items.map((p) => (
        <span
          key={p.id}
          className="rcd-petal absolute top-0 block"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            ["--rcd-t" as string]: p.duration,
            ["--rcd-d" as string]: p.delay,
            ["--rcd-o" as string]: p.opacity,
          }}
        >
          {p.isBlossom ? (
            <svg
              viewBox="0 0 24 24"
              className="h-full w-full drop-shadow-[0_2px_4px_rgba(112,26,53,0.12)]"
            >
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="12"
                  cy="6.5"
                  rx="3.6"
                  ry="5.2"
                  fill={p.color}
                  transform={`rotate(${deg} 12 12)`}
                />
              ))}
              <circle cx="12" cy="12" r="2.4" fill="#f6c453" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 20 24"
              className="h-full w-full drop-shadow-[0_2px_4px_rgba(112,26,53,0.12)]"
            >
              <path
                d="M10 1C15 4 19 10 17 16C15 21 12 23 10 23C8 23 5 21 3 16C1 10 5 4 10 1Z"
                fill={p.color}
              />
              <path
                d="M10 5V20"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
