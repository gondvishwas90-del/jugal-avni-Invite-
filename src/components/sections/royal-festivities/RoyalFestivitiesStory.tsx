"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import "./royal-festivities.css";
import {
  ROYAL_FESTIVITIES_DATA,
  type RoyalFestivitiesConfig,
} from "./royalFestivitiesData";
import RoyalFestivitiesBg from "./RoyalFestivitiesBg";
import VelvetScrollCard from "./VelvetScrollCard";

interface RoyalFestivitiesStoryProps {
  config?: RoyalFestivitiesConfig;
}

interface MobileRouteSample {
  xPct: number;
  yPct: number;
  angleDeg: number;
}

/**
 * Generates an alternating S-curve route down the mobile timeline:
 * - Event 0 (right-side card): track on left lane (11%)
 * - Event 1 (left-side card): smooth S-curve crossing to right lane (89%)
 * - Event 2 (right-side card): smooth S-curve crossing back to left lane (11%)
 */
function buildMobileRoutePath(count: number): {
  svgPath: string;
  sampleAt: (t: number) => MobileRouteSample;
} {
  if (count <= 1) {
    return {
      svgPath: "M 11 0 L 11 1000",
      sampleAt: (t) => ({ xPct: 11, yPct: t * 100, angleDeg: 0 }),
    };
  }

  const segSpan = 1000 / count;
  const xFor = (idx: number) => (idx % 2 === 0 ? 11 : 89);

  // Build SVG cubic Bezier path in 0..100 x 0..1000 viewBox
  const parts: string[] = [`M ${xFor(0)} 0`];
  for (let i = 0; i < count; i++) {
    const xCur = xFor(i);
    const yStraightEnd = i * segSpan + segSpan * 0.62;
    parts.push(`L ${xCur} ${yStraightEnd.toFixed(1)}`);

    if (i < count - 1) {
      const xNext = xFor(i + 1);
      const yNextStart = (i + 1) * segSpan + segSpan * 0.28;
      const yMid = (yStraightEnd + yNextStart) * 0.5;
      parts.push(
        `C ${xCur} ${yMid.toFixed(1)}, ${xNext} ${yMid.toFixed(1)}, ${xNext} ${yNextStart.toFixed(1)}`
      );
    } else {
      parts.push(`L ${xCur} 1000`);
    }
  }

  // Smooth sample evaluator in normalized t in [0..1]
  const sampleAt = (rawT: number): MobileRouteSample => {
    const t = Math.min(1, Math.max(0, rawT));
    const u = t * count;
    const i = Math.min(count - 1, Math.floor(u));
    const local = u - i; // 0..1 within row i

    const yPct = t * 100;
    const xCur = xFor(i);

    if (i >= count - 1 || local <= 0.62) {
      // Straight vertical lane segment alongside card i (except smooth entry from previous row)
      if (i > 0 && local < 0.28) {
        const xPrev = xFor(i - 1);
        const s = (local + 0.38) / 0.66; // mapped across 0.62(prev)..0.28(cur)
        const smooth = s * s * (3 - 2 * s);
        const ds = (6 * s * (1 - s)) / (0.66 * (100 / count));
        const dx = (xCur - xPrev) * ds;
        // Convert from % aspect (~390px wide vs ~1500px tall -> 1% Y ~= 3.8 * 1% X)
        const angleDeg = -Math.atan2(dx, 3.6) * (180 / Math.PI);
        return {
          xPct: xPrev + (xCur - xPrev) * smooth,
          yPct,
          angleDeg,
        };
      }
      return { xPct: xCur, yPct, angleDeg: 0 };
    }

    // Crossing out of row i (local in 0.62..1.0) into row i+1 (0..0.28)
    const xNext = xFor(i + 1);
    const s = (local - 0.62) / 0.66;
    const smooth = s * s * (3 - 2 * s);
    const ds = (6 * s * (1 - s)) / (0.66 * (100 / count));
    const dx = (xNext - xCur) * ds;
    const angleDeg = -Math.atan2(dx, 3.6) * (180 / Math.PI);
    return {
      xPct: xCur + (xNext - xCur) * smooth,
      yPct,
      angleDeg,
    };
  };

  return { svgPath: parts.join(" "), sampleAt };
}

export default function RoyalFestivitiesStory({
  config = ROYAL_FESTIVITIES_DATA,
}: RoyalFestivitiesStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Page/Section scroll progress for rotating corner mandalas
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothMandala = useSpring(sectionProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001,
  });

  // Timeline vertical fill & car movement
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });
  const smoothTimeline = useSpring(timelineProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const carY = useTransform(smoothTimeline, (v) =>
    reduced ? "0%" : `${Math.min(1, Math.max(0, v)) * 100}%`
  );
  const lineScaleY = useTransform(smoothTimeline, (v) =>
    reduced ? 1 : Math.min(1, Math.max(0, v))
  );

  // Mobile S-curve track + heading-aligned car coordinates
  const mobileRoute = useMemo(
    () => buildMobileRoutePath(config.events.length),
    [config.events.length]
  );

  const mobileCarLeft = useTransform(smoothTimeline, (v) =>
    reduced ? "11%" : `${mobileRoute.sampleAt(v).xPct.toFixed(2)}%`
  );
  const mobileCarTop = useTransform(smoothTimeline, (v) =>
    reduced ? "2%" : `${mobileRoute.sampleAt(v).yPct.toFixed(2)}%`
  );
  const mobileCarRotate = useTransform(smoothTimeline, (v) =>
    reduced ? 0 : mobileRoute.sampleAt(v).angleDeg
  );

  const headingWords = config.heading.split(" ");

  return (
    <section
      id="celebrations"
      ref={sectionRef}
      aria-label={config.heading}
      className={`rf-root relative isolate w-full overflow-x-clip bg-[#fbf1e4] text-[#39150f] ${
        !inView ? "rf-paused" : ""
      }`}
    >
      {/* Sticky Backdrop + Mandalas + Frame + Petals (stays pinned inside this section) */}
      <RoyalFestivitiesBg assetBase={config.assetBase} pageProgress={smoothMandala} />

      {/* Main Content Container (overflow-hidden prevents transformed car track from adding phantom scrollHeight) */}
      <div className="relative z-10 overflow-hidden px-3 pb-36 pt-16 sm:px-4 md:px-6 md:pb-48 md:pt-28">
        {/* Heading Block */}
        <header className="mb-8 text-center md:mb-14">
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rf-font-script text-3xl text-[#b16f23] md:text-4xl lg:text-5xl"
          >
            {config.kicker}
          </motion.p>

          <motion.h2
            initial={reduced ? undefined : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.09, delayChildren: 0.15 },
              },
            }}
            className="rf-font-display mt-2 text-3xl uppercase text-[#9e141e] md:text-5xl lg:text-6xl"
          >
            {headingWords.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                variants={{
                  hidden: { opacity: 0, y: 36, rotate: 4 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="mr-[0.26em] inline-block last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>

          {/* Animated Ornamental Divider */}
          <div
            aria-hidden="true"
            className="mt-4 flex items-center justify-center gap-3 text-[#dea645]"
          >
            <motion.span
              initial={reduced ? undefined : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-16 origin-right bg-[#dea645]"
            />
            <span
              className="rf-spin inline-block text-xl"
              style={{ ["--rf-time" as string]: "16s" }}
            >
              ❖
            </span>
            <motion.span
              initial={reduced ? undefined : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-16 origin-left bg-[#dea645]"
            />
          </div>
        </header>

        {/* Scroll-Driven Timeline (Alternating Left/Right S-Route on Mobile + Alternating Center Track on Desktop) */}
        <div ref={timelineRef} className="relative mx-auto max-w-6xl">
          {/* Desktop Center Straight Track */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#dea645]/30 md:block"
          >
            <motion.div
              className="rf-bg-gold-grad h-full w-[3px] origin-top rounded-full"
              style={{ x: -1, scaleY: lineScaleY }}
            />
          </div>

          {/* Mobile Winding Alternating S-Curve Gold Road */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full md:hidden"
            fill="none"
          >
            <path
              d={mobileRoute.svgPath}
              stroke="#dea645"
              strokeOpacity="0.28"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d={mobileRoute.svgPath}
              stroke="#c6862a"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: lineScaleY }}
            />
          </svg>

          {/* Desktop Center Yellow Vintage Car */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-0 md:block"
            style={{ y: carY }}
          >
            <div className="absolute left-0 top-0 w-24 -translate-x-1/2 -translate-y-[12%]">
              <img
                src={`${config.assetBase}/timeline-car.webp`}
                alt=""
                className="rf-sway block h-auto w-full select-none drop-shadow-[0_10px_8px_rgba(60,30,0,0.35)]"
                style={{
                  ["--rf-time" as string]: "2.4s",
                  ["--rf-tilt" as string]: "1.5deg",
                  ["--rf-by" as string]: "-2px",
                }}
                draggable={false}
              />
            </div>
          </motion.div>

          {/* Mobile Winding-Route Yellow Vintage Car (Steers & Banks Along Alternating Cards) */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 w-10 -translate-x-1/2 -translate-y-1/2 md:hidden"
            style={{
              left: mobileCarLeft,
              top: mobileCarTop,
              rotate: mobileCarRotate,
            }}
          >
            <img
              src={`${config.assetBase}/timeline-car.webp`}
              alt=""
              className="block h-auto w-full select-none drop-shadow-[0_6px_6px_rgba(60,30,0,0.35)]"
              draggable={false}
            />
          </motion.div>

          {/* Event Scroll Rows (Alternating Left/Right on Mobile & Desktop) */}
          <ul className="space-y-14 md:space-y-16">
            {config.events.map((event, idx) => {
              const isCardLeftDesktop = idx % 2 === 0;
              // On mobile, Event 1 starts right while car enters on left lane; Event 2 moves left while car crosses to right lane, etc.
              const isCardRightMobile = idx % 2 === 0;

              return (
                <li
                  key={event.id}
                  className="relative grid grid-cols-1 items-center gap-2 md:grid-cols-[1fr_5rem_1fr] md:gap-8"
                >
                  {/* Desktop Center Timeline Dot */}
                  <motion.div
                    aria-hidden="true"
                    initial={reduced ? undefined : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ type: "spring", stiffness: 140, damping: 14 }}
                    className="col-start-2 row-start-1 hidden h-3 w-3 justify-self-center rounded-full bg-[#dea645] ring-4 ring-[#ffe4b3] md:block"
                  />

                  {/* Velvet Scroll Column */}
                  <motion.div
                    initial={
                      reduced
                        ? undefined
                        : { opacity: 0, x: isCardLeftDesktop ? -34 : 34, y: 24 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.02 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-[78%] max-w-[18.5rem] md:w-full md:max-w-none ${
                      isCardRightMobile ? "ml-auto mr-0" : "mr-auto ml-0"
                    } md:mx-0 ${
                      isCardLeftDesktop ? "md:col-start-1" : "md:col-start-3"
                    } md:row-start-1`}
                  >
                    <VelvetScrollCard event={event} assetBase={config.assetBase} />
                  </motion.div>

                  {/* Opposite-Side Large Script Date (Desktop) */}
                  <motion.div
                    initial={
                      reduced
                        ? undefined
                        : { opacity: 0, x: isCardLeftDesktop ? 30 : -30, y: 28 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.02 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`row-start-1 hidden md:block ${
                      isCardLeftDesktop
                        ? "md:col-start-3 md:text-left"
                        : "md:col-start-1 md:text-right"
                    }`}
                  >
                    <p className="rf-font-script text-5xl text-[#b16f23] lg:text-6xl">
                      {event.date}
                    </p>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
