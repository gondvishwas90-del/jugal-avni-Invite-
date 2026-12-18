"use client";

import React, { useEffect, useRef, useState } from "react";
import "./watercolor-rose.css";

export type RoseCornerPlacement =
  | "bottom-left"
  | "bottom-right"
  | "top-left"
  | "top-right";

const CORNER_MIRROR_CLASS: Record<RoseCornerPlacement, string> = {
  "bottom-left": "",
  "bottom-right": "-scale-x-100",
  "top-left": "-scale-y-100",
  "top-right": "-scale-x-100 -scale-y-100",
};

const CORNER_DELAY_CLASS: Record<RoseCornerPlacement, string> = {
  "bottom-left": "",
  "bottom-right": "wrc-delay-1",
  "top-left": "wrc-delay-2",
  "top-right": "wrc-delay-3",
};

function useInViewPause() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "220px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, inView };
}

interface WatercolorRoseCornerProps {
  corner?: RoseCornerPlacement;
  className?: string;
}

/**
 * Hand-painted botanical watercolor rose L-corner bouquet cutout (zero watermark,
 * de-fringed transparent WebP). Mirroring sits on a center-origin wrapper so all
 * 4 corners align cleanly within their bounding boxes while breathing organically.
 */
export function WatercolorRoseCorner({
  corner = "bottom-left",
  className = "",
}: WatercolorRoseCornerProps) {
  const { ref, inView } = useInViewPause();

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none ${!inView ? "wrc-paused" : ""} ${className}`}
    >
      <div className={`h-full w-full ${CORNER_MIRROR_CLASS[corner]}`}>
        <img
          src="/images/florals/rose-corner.webp"
          alt=""
          width={958}
          height={958}
          draggable={false}
          className={`wrc-corner-anim block h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(18,6,12,0.34)] ${CORNER_DELAY_CLASS[corner]}`}
        />
      </div>
    </div>
  );
}

/**
 * Full-width top / bottom hand-painted watercolor rose garland border
 * seamlessly bridging across ContactSection.
 */
export function WatercolorRoseBorder({
  edge,
  className = "",
}: {
  edge: "top" | "bottom" | "dress-bottom" | "contact-top";
  className?: string;
}) {
  const { ref, inView } = useInViewPause();

  if (edge === "dress-bottom" || edge === "contact-top") {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <img
          src={
            edge === "dress-bottom"
              ? "/images/florals/rose-dress-bottom.webp"
              : "/images/florals/rose-contact-top.webp"
          }
          alt=""
          width={2200}
          height={220}
          draggable={false}
          className="block h-auto w-full min-h-[72px] object-cover object-center sm:min-h-0"
        />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none ${!inView ? "wrc-paused" : ""} ${className}`}
    >
      <div className={`w-full ${edge === "top" ? "-scale-y-100" : ""}`}>
        <img
          src="/images/florals/rose-border.webp"
          alt=""
          width={2200}
          height={303}
          draggable={false}
          className="wrc-border-anim block h-auto w-full drop-shadow-[0_10px_22px_rgba(92,16,40,0.16)]"
        />
      </div>
    </div>
  );
}

/**
 * Isolated real watercolor rose petal / 5-petal blossom sprite
 * used by FallingBouncingFlowers in ContactSection.
 */
export function WatercolorPetalSprite({
  variant,
}: {
  variant: "petal" | "blossom";
}) {
  return (
    <img
      src={
        variant === "blossom"
          ? "/images/florals/rose-blossom.webp"
          : "/images/florals/rose-petal.webp"
      }
      alt=""
      width={variant === "blossom" ? 256 : 192}
      height={variant === "blossom" ? 256 : 192}
      draggable={false}
      className="block h-full w-full object-contain"
    />
  );
}
