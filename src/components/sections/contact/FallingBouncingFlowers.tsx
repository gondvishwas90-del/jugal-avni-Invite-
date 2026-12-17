"use client";

import React, { useEffect, useRef, useState } from "react";
import "./contact-florals.css";

interface FlowerDropSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  dx: string;
  rot: string;
  front?: boolean;
}

const FLOWER_DROPS: FlowerDropSpec[] = [
  { left: "4%", size: 42, duration: "7.2s", delay: "-1.2s", dx: "26px", rot: "145deg", front: true },
  { left: "11%", size: 34, duration: "8.4s", delay: "-4.8s", dx: "-18px", rot: "-130deg" },
  { left: "21%", size: 38, duration: "7.8s", delay: "-2.5s", dx: "22px", rot: "160deg" },
  { left: "34%", size: 32, duration: "8.8s", delay: "-6.1s", dx: "-24px", rot: "-155deg" },
  { left: "48%", size: 36, duration: "7.5s", delay: "-0.7s", dx: "20px", rot: "135deg" },
  { left: "62%", size: 34, duration: "8.2s", delay: "-3.6s", dx: "-22px", rot: "-145deg" },
  { left: "75%", size: 40, duration: "7.6s", delay: "-5.3s", dx: "24px", rot: "170deg" },
  { left: "86%", size: 36, duration: "8.1s", delay: "-1.9s", dx: "-20px", rot: "-165deg", front: true },
  { left: "93%", size: 44, duration: "7.4s", delay: "-4.1s", dx: "-26px", rot: "150deg", front: true },
  { left: "16%", size: 30, duration: "9.0s", delay: "-7.2s", dx: "16px", rot: "-120deg" },
];

export function FallingBouncingFlowers() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "150px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden [container-type:size] select-none ${
        !inView ? "cf-paused" : ""
      }`}
    >
      {FLOWER_DROPS.map((flower, idx) => (
        <img
          key={idx}
          src="/images/contact/flower-drop.png"
          alt=""
          width={flower.size}
          height={flower.size}
          draggable={false}
          className={`cf-flower absolute top-6 drop-shadow-[0_6px_10px_rgba(92,16,40,0.22)] ${
            flower.front ? "z-20" : "z-[5] opacity-90"
          }`}
          style={
            {
              left: flower.left,
              width: `${flower.size}px`,
              height: `${flower.size}px`,
              "--cf-dur": flower.duration,
              "--cf-delay": flower.delay,
              "--cf-dx": flower.dx,
              "--cf-rot": flower.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
