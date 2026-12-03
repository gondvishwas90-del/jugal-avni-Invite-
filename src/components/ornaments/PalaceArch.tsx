import { cn } from "@/lib/utils";

interface PalaceArchFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  tone?: "ivory" | "crimson";
}

/**
 * Reusable Rajasthani cusped Jharokha / Mehrab palace arch container.
 */
export function PalaceArchFrame({
  children,
  className,
  innerClassName,
  tone = "ivory",
}: PalaceArchFrameProps) {
  const isCrimson = tone === "crimson";

  return (
    <div
      className={cn(
        "relative rounded-t-[999px] rounded-b-2xl p-[3px] shadow-[0_20px_50px_-18px_rgba(54,9,24,0.3)]",
        "bg-gradient-to-b from-[#e8cb83] via-[#c6963a] to-[#8e641b]",
        className
      )}
    >
      <div
        className={cn(
          "relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[13px] border",
          isCrimson
            ? "border-[#e8cb83]/45 bg-gradient-to-b from-[#7f1030] via-[#5d0a23] to-[#3c0616] text-[#fdf9f3]"
            : "border-[#c6963a]/40 bg-gradient-to-b from-[#fffcf7] to-[#f7ecdc] text-[#360918]",
          innerClassName
        )}
      >
        {/* Inner scalloped palace arch filigree */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 90"
          className="pointer-events-none absolute top-0 left-0 w-full opacity-60"
          preserveAspectRatio="none"
        >
          <path
            d="M0 90 L0 64 Q24 58 36 42 Q52 24 72 28 Q94 12 120 4 Q146 12 168 28 Q188 24 204 42 Q216 58 240 64 L240 90"
            fill="none"
            stroke={isCrimson ? "#e8cb83" : "#c6963a"}
            strokeWidth="1.4"
          />
          <circle cx="120" cy="14" r="3.2" fill={isCrimson ? "#e8cb83" : "#c6963a"} />
        </svg>

        {children}
      </div>
    </div>
  );
}

/**
 * Corner floral & paisley filigree accent for invitation cards and plaques.
 */
export function RoyalCornerOrnament({
  className,
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      className={cn("pointer-events-none h-12 w-12 text-[#c6963a]", className)}
      style={{
        transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
      }}
    >
      <path
        d="M6 74 L6 16 Q6 6 16 6 L74 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M14 66 L14 22 Q14 14 22 14 L66 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <path
        d="M16 16 C26 16 32 22 32 30 C24 30 16 24 16 16 Z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
    </svg>
  );
}
