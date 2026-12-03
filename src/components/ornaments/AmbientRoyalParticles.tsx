import { cn } from "@/lib/utils";

const PETALS = [
  { left: "7%", size: 16, duration: "13s", delay: "0s", tone: "crimson", rot: -18 },
  { left: "16%", size: 13, duration: "16.5s", delay: "3.2s", tone: "blush", rot: 22 },
  { left: "27%", size: 18, duration: "14.5s", delay: "1.4s", tone: "rose", rot: -28 },
  { left: "41%", size: 12, duration: "17.5s", delay: "4.8s", tone: "crimson", rot: 14 },
  { left: "59%", size: 15, duration: "15s", delay: "2.1s", tone: "blush", rot: -12 },
  { left: "72%", size: 17, duration: "14s", delay: "5.4s", tone: "rose", rot: 26 },
  { left: "84%", size: 14, duration: "16s", delay: "0.9s", tone: "crimson", rot: -22 },
  { left: "93%", size: 15, duration: "18s", delay: "3.8s", tone: "blush", rot: 16 },
] as const;

const GOLDEN_MOTES = [
  { left: "14%", bottom: "14%", size: 4, delay: "0s", duration: "5.2s" },
  { left: "23%", bottom: "26%", size: 3, delay: "1.3s", duration: "6.4s" },
  { left: "34%", bottom: "18%", size: 5, delay: "2.6s", duration: "5.8s" },
  { left: "48%", bottom: "12%", size: 3.5, delay: "0.8s", duration: "6.8s" },
  { left: "64%", bottom: "22%", size: 4.5, delay: "1.9s", duration: "5.5s" },
  { left: "76%", bottom: "16%", size: 3, delay: "3.1s", duration: "6.1s" },
  { left: "86%", bottom: "24%", size: 4, delay: "0.4s", duration: "5.9s" },
] as const;

const TONE_FILL: Record<(typeof PETALS)[number]["tone"], [string, string]> = {
  crimson: ["#b41948", "#750d2c"],
  rose: ["#df336c", "#9e1440"],
  blush: ["#f5b6cb", "#d65d86"],
};

/**
 * Handcrafted SVG rose petals drifting gently through the palace courtyard.
 */
export function RosePetalCascade({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {PETALS.map((petal, idx) => {
        const [lightFill, darkFill] = TONE_FILL[petal.tone];
        return (
          <svg
            key={idx}
            viewBox="0 0 24 28"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.18,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
            }}
            className="animate-petal-drift absolute -top-10 opacity-0 drop-shadow-[0_2px_4px_rgba(40,4,16,0.3)]"
          >
            <defs>
              <linearGradient id={`petal-tone-${idx}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={lightFill} />
                <stop offset="100%" stopColor={darkFill} />
              </linearGradient>
            </defs>
            <path
              d="M12 2 C19 4 22 12 19 20 C16 25 9 26 5 21 C1 15 4 5 12 2 Z"
              fill={`url(#petal-tone-${idx})`}
              transform={`rotate(${petal.rot} 12 14)`}
            />
          </svg>
        );
      })}
    </div>
  );
}

/**
 * Subtle glowing golden diya motes rising softly in the courtyard dusk.
 */
export function GoldenEmberMotes({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {GOLDEN_MOTES.map((mote, idx) => (
        <span
          key={idx}
          style={{
            left: mote.left,
            bottom: mote.bottom,
            width: mote.size,
            height: mote.size,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
          className="animate-royal-float absolute rounded-full bg-[#ffe294] opacity-65 shadow-[0_0_12px_3px_rgba(242,214,148,0.55)]"
        />
      ))}
    </div>
  );
}
