import { cn } from "@/lib/utils";

export function RoyalDivider({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const strokeColor = light ? "#e8cb83" : "#c6963a";
  const accentColor = light ? "#f9d6df" : "#9b1641";

  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <div
        className={cn(
          "h-[1px] w-14 sm:w-24",
          light
            ? "bg-gradient-to-r from-transparent to-[#e8cb83]/80"
            : "bg-gradient-to-r from-transparent to-[#c6963a]/80"
        )}
      />
      <svg viewBox="0 0 64 28" className="h-6 w-14 shrink-0">
        <path
          d="M32 3 C36 9 39 14 32 24 C25 14 28 9 32 3 Z"
          fill={accentColor}
          fillOpacity="0.25"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <path
          d="M32 21 C24 19 18 14 15 9 C22 10 28 14 32 21 Z"
          fill={strokeColor}
          fillOpacity="0.22"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <path
          d="M32 21 C40 19 46 14 49 9 C42 10 36 14 32 21 Z"
          fill={strokeColor}
          fillOpacity="0.22"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <circle cx="8" cy="14" r="2" fill={strokeColor} />
        <circle cx="56" cy="14" r="2" fill={strokeColor} />
      </svg>
      <div
        className={cn(
          "h-[1px] w-14 sm:w-24",
          light
            ? "bg-gradient-to-l from-transparent to-[#e8cb83]/80"
            : "bg-gradient-to-l from-transparent to-[#c6963a]/80"
        )}
      />
    </div>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "font-[family-name:var(--font-display-royal)] text-xs tracking-[0.28em] uppercase sm:text-sm",
            light ? "text-[#f2d694]" : "text-[#9b1641]"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          eyebrow ? "mt-2.5" : "",
          "text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl",
          light ? "text-[#fdf9f3]" : "text-[#360918]"
        )}
      >
        {title}
      </h2>
      <RoyalDivider className="mt-4" light={light} />
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed sm:text-base",
            light ? "text-[#f8e7dc]/90" : "text-[#6c3946]"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
