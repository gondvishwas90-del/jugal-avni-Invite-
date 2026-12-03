import { cn } from "@/lib/utils";

/**
 * Intricate Rajasthani Mandala watermark SVG for subtle royal depth.
 */
export function MandalaPattern({
  className,
  reverse = false,
}: {
  className?: string;
  reverse?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      className={cn(
        "pointer-events-none select-none text-[#c6963a]",
        reverse ? "animate-mandala-reverse" : "animate-mandala-slow",
        className
      )}
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.9">
        <circle cx="160" cy="160" r="148" strokeDasharray="4 4" />
        <circle cx="160" cy="160" r="128" />
        <circle cx="160" cy="160" r="98" strokeDasharray="2 5" />
        <circle cx="160" cy="160" r="68" />
        <circle cx="160" cy="160" r="34" />
        {Array.from({ length: 16 }).map((_, idx) => {
          const angle = idx * 22.5;
          return (
            <g key={idx} transform={`rotate(${angle} 160 160)`}>
              <path d="M160 12 Q176 44 160 66 Q144 44 160 12 Z" fill="currentColor" fillOpacity="0.06" />
              <path d="M160 62 Q170 86 160 108 Q150 86 160 62 Z" />
              <circle cx="160" cy="24" r="2" fill="currentColor" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

const PETAL_POSITIONS = [
  { left: "8%", duration: "13s", delay: "0s", size: 12 },
  { left: "22%", duration: "16s", delay: "2.5s", size: 10 },
  { left: "39%", duration: "14s", delay: "5s", size: 14 },
  { left: "58%", duration: "17s", delay: "1.2s", size: 11 },
  { left: "76%", duration: "15s", delay: "3.8s", size: 13 },
  { left: "91%", duration: "18s", delay: "6s", size: 10 },
];

export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PETAL_POSITIONS.map((petal, idx) => (
        <span
          key={idx}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.35,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
          }}
          className={cn(
            "animate-petal-drift absolute -top-8 rounded-full opacity-0 blur-[0.2px]",
            idx % 2 === 0
              ? "bg-gradient-to-br from-[#f6a5c0] to-[#d81e5b]/70"
              : "bg-gradient-to-br from-[#f8d77a] to-[#e59a28]/70"
          )}
        />
      ))}
    </div>
  );
}
