"use client";

interface PetalSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
}

const ROSE_PETALS: PetalSpec[] = [
  { left: "12%", size: 9, duration: "7.5s", delay: "-1.2s", color: "#d81e5b" },
  { left: "26%", size: 11, duration: "8.8s", delay: "-4.1s", color: "#e97b9c" },
  { left: "42%", size: 8, duration: "7.9s", delay: "-2.5s", color: "#b81d4d" },
  { left: "58%", size: 10, duration: "9.2s", delay: "-5.3s", color: "#e97b9c" },
  { left: "73%", size: 9, duration: "8.1s", delay: "-0.8s", color: "#d81e5b" },
  { left: "87%", size: 10, duration: "9.0s", delay: "-3.6s", color: "#e59a28" },
];

const MARIGOLD_PETALS: PetalSpec[] = [
  { left: "10%", size: 10, duration: "6.8s", delay: "-0.9s", color: "#f39c12" },
  { left: "24%", size: 11, duration: "7.6s", delay: "-3.2s", color: "#f7b731" },
  { left: "39%", size: 9, duration: "6.9s", delay: "-1.8s", color: "#eb7c16" },
  { left: "54%", size: 11, duration: "8.0s", delay: "-4.6s", color: "#f7b731" },
  { left: "69%", size: 10, duration: "7.2s", delay: "-2.1s", color: "#f39c12" },
  { left: "84%", size: 9, duration: "7.9s", delay: "-5.0s", color: "#eb7c16" },
];

export function ScenePetals({
  theme = "rose",
}: {
  theme?: "rose" | "marigold";
}) {
  const petals = theme === "marigold" ? MARIGOLD_PETALS : ROSE_PETALS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
    >
      {petals.map((petal, idx) => (
        <span
          key={idx}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.25,
            backgroundColor: petal.color,
            animation: `storyPetalFall ${petal.duration} linear ${petal.delay} infinite`,
          }}
          className="absolute -top-4 rounded-[65%_35%_60%_40%] opacity-0"
        />
      ))}
    </div>
  );
}
