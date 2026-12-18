"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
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

interface MobileLutPoint {
  x: number;
  y: number;
  angleDeg: number;
}

interface MobileRouteGeo {
  width: number;
  height: number;
  svgPath: string;
}

function sampleRouteLut(
  lut: MobileLutPoint[],
  rawT: number
): MobileLutPoint {
  if (lut.length === 0) return { x: 40, y: 0, angleDeg: 0 };
  const t = Math.min(1, Math.max(0, rawT));
  const scaled = t * (lut.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const a = lut[idx]!;
  const b = lut[Math.min(lut.length - 1, idx + 1)]!;
  return {
    x: a.x + (b.x - a.x) * frac,
    y: a.y + (b.y - a.y) * frac,
    angleDeg: a.angleDeg + (b.angleDeg - a.angleDeg) * frac,
  };
}

function buildPixelMobileRoute(container: HTMLElement): MobileRouteGeo | null {
  const width = container.clientWidth;
  const height = container.clientHeight;
  if (width <= 0 || height <= 0) return null;

  const slots = Array.from(
    container.querySelectorAll<HTMLElement>("[data-mobile-card-slot]")
  );
  if (slots.length === 0) return null;

  const containerRect = container.getBoundingClientRect();
  const boxes = slots.map((slot, idx) => {
    const r = slot.getBoundingClientRect();
    const top = r.top - containerRect.top;
    const bottom = r.bottom - containerRect.top;
    const left = r.left - containerRect.left;
    const right = r.right - containerRect.left;
    // Alternate lane strictly in the empty gutter beside each velvet scroll
    const isRightCard = idx % 2 === 0;
    const laneX = isRightCard
      ? Math.max(22, left * 0.5)
      : Math.min(width - 22, right + (width - right) * 0.5);
    return { top, bottom, laneX };
  });

  const parts: string[] = [`M ${boxes[0]!.laneX.toFixed(1)} 0`];
  for (let i = 0; i < boxes.length; i++) {
    const cur = boxes[i]!;
    if (i < boxes.length - 1) {
      const next = boxes[i + 1]!;
      const gap = Math.max(20, next.top - cur.bottom);
      // Turn strictly inside the empty corridor between bottom & top rollers
      const yCrossStart = cur.bottom + gap * 0.1;
      const yCrossEnd = next.top - gap * 0.1;
      const yMid = (yCrossStart + yCrossEnd) * 0.5;
      parts.push(`L ${cur.laneX.toFixed(1)} ${yCrossStart.toFixed(1)}`);
      parts.push(
        `C ${cur.laneX.toFixed(1)} ${yMid.toFixed(1)}, ${next.laneX.toFixed(1)} ${yMid.toFixed(1)}, ${next.laneX.toFixed(1)} ${yCrossEnd.toFixed(1)}`
      );
    } else {
      parts.push(`L ${cur.laneX.toFixed(1)} ${height.toFixed(1)}`);
    }
  }

  return { width, height, svgPath: parts.join(" ") };
}

export default function RoyalFestivitiesStory({
  config = ROYAL_FESTIVITIES_DATA,
}: RoyalFestivitiesStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const mobileMeasurePathRef = useRef<SVGPathElement>(null);
  const mobileLutRef = useRef<MobileLutPoint[]>([]);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [mobileGeo, setMobileGeo] = useState<MobileRouteGeo | null>(null);

  const mobileCarX = useMotionValue(40);
  const mobileCarY = useMotionValue(0);
  const mobileCarRotate = useMotionValue(0);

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

  // Measure actual mobile card slots so S-curve stays strictly inside gutters & gaps
  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const measure = () => {
      if (window.innerWidth >= 768) return;
      const geo = buildPixelMobileRoute(container);
      if (geo) setMobileGeo(geo);
    };

    const rafId = window.requestAnimationFrame(measure);
    const ro = new ResizeObserver(() => measure());
    ro.observe(container);
    window.addEventListener("resize", measure);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [config.events.length]);

  // Pre-sample 240 exact points & tangent angles directly from rendered SVG path
  useEffect(() => {
    const pathEl = mobileMeasurePathRef.current;
    if (!pathEl || !mobileGeo) return;

    const totalLen = pathEl.getTotalLength();
    if (!Number.isFinite(totalLen) || totalLen <= 0) return;

    const steps = 240;
    const points: MobileLutPoint[] = [];
    for (let k = 0; k <= steps; k++) {
      const dist = (k / steps) * totalLen;
      const p = pathEl.getPointAtLength(dist);
      const pPrev = pathEl.getPointAtLength(Math.max(0, dist - 2));
      const pNext = pathEl.getPointAtLength(Math.min(totalLen, dist + 2));
      const dx = pNext.x - pPrev.x;
      const dy = pNext.y - pPrev.y;
      // Car asset faces straight down (+Y), so heading tangent (dx, dy) rotates by -atan2(dx, dy)
      const angleDeg = -Math.atan2(dx, Math.max(0.001, dy)) * (180 / Math.PI);
      points.push({ x: p.x, y: p.y, angleDeg });
    }
    mobileLutRef.current = points;

    const syncCar = (raw: number) => {
      const sample = sampleRouteLut(mobileLutRef.current, reduced ? 0 : raw);
      mobileCarX.set(sample.x);
      mobileCarY.set(sample.y);
      mobileCarRotate.set(sample.angleDeg);
    };

    syncCar(smoothTimeline.get());
    const unsub = smoothTimeline.on("change", syncCar);
    return () => unsub();
  }, [mobileGeo, reduced, smoothTimeline, mobileCarX, mobileCarY, mobileCarRotate]);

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

          {/* Mobile Exact-Gutter Alternating S-Curve Gold Road */}
          {mobileGeo && (
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${mobileGeo.width} ${mobileGeo.height}`}
              className="pointer-events-none absolute inset-0 z-0 h-full w-full md:hidden"
              fill="none"
            >
              <path
                ref={mobileMeasurePathRef}
                d={mobileGeo.svgPath}
                stroke="#dea645"
                strokeOpacity="0.3"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <motion.path
                d={mobileGeo.svgPath}
                stroke="#c6862a"
                strokeWidth="3.2"
                strokeLinecap="round"
                style={{ pathLength: lineScaleY }}
              />
            </svg>
          )}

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

          {/* Mobile Winding-Route Yellow Vintage Car (Locked Dead-Center On Route Line, Under Card Layer) */}
          {mobileGeo && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-10 md:hidden"
              style={{
                x: mobileCarX,
                y: mobileCarY,
              }}
            >
              <motion.div
                className="w-8 -translate-x-1/2 -translate-y-1/2 will-change-transform"
                style={{ rotate: mobileCarRotate }}
              >
                <img
                  src={`${config.assetBase}/timeline-car.webp`}
                  alt=""
                  className="block h-auto w-full select-none drop-shadow-[0_6px_6px_rgba(60,30,0,0.35)]"
                  draggable={false}
                />
              </motion.div>
            </motion.div>
          )}

          {/* Event Scroll Rows (Alternating Left/Right on Mobile & Desktop, z-20 above road/car) */}
          <ul className="relative z-20 space-y-20 md:space-y-16">
            {config.events.map((event, idx) => {
              const isCardLeftDesktop = idx % 2 === 0;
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

                  {/* Velvet Scroll Column (data-mobile-card-slot anchors un-animated rest position) */}
                  <div
                    data-mobile-card-slot
                    className={`w-[72%] max-w-[17rem] md:w-full md:max-w-none ${
                      isCardRightMobile ? "ml-auto mr-0" : "mr-auto ml-0"
                    } md:mx-0 ${
                      isCardLeftDesktop ? "md:col-start-1" : "md:col-start-3"
                    } md:row-start-1`}
                  >
                    <motion.div
                      initial={
                        reduced
                          ? undefined
                          : { opacity: 0, x: isCardLeftDesktop ? -34 : 34, y: 24 }
                      }
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, amount: 0.02 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <VelvetScrollCard event={event} assetBase={config.assetBase} />
                    </motion.div>
                  </div>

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
