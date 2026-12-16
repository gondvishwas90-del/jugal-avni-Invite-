"use client";

import React, { useEffect, useRef, useState } from "react";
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

  const headingWords = config.heading.split(" ");

  return (
    <section
      id="royal-festivities"
      ref={sectionRef}
      aria-label={config.heading}
      className={`rf-root relative isolate w-full overflow-x-clip bg-[#fbf1e4] text-[#39150f] ${
        !inView ? "rf-paused" : ""
      }`}
    >
      {/* Sticky Backdrop + Mandalas + Frame + Petals (stays pinned inside this section) */}
      <RoyalFestivitiesBg assetBase={config.assetBase} pageProgress={smoothMandala} />

      {/* Main Content Container (overflow-hidden prevents transformed car track from adding phantom scrollHeight) */}
      <div className="relative z-10 overflow-hidden px-4 pb-36 pt-16 md:px-6 md:pb-48 md:pt-28">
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

        {/* Scroll-Driven Vertical Timeline */}
        <div ref={timelineRef} className="relative mx-auto max-w-6xl">
          {/* Track Line + Scroll-Drawn Gold Fill */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-5 w-px -translate-x-1/2 bg-[#dea645]/30 md:left-1/2"
          >
            <motion.div
              className="rf-bg-gold-grad h-full w-[3px] origin-top rounded-full"
              style={{ x: -1, scaleY: lineScaleY }}
            />
          </div>

          {/* Scroll-Travelling Yellow Vintage Car */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-5 z-10 w-0 md:left-1/2"
            style={{ y: carY }}
          >
            <div className="absolute left-0 top-0 w-9 -translate-x-1/2 -translate-y-[12%] md:w-24">
              <img
                src={`${config.assetBase}/timeline-car.webp`}
                alt=""
                className="rf-sway block h-auto w-full select-none md:drop-shadow-[0_10px_8px_rgba(60,30,0,0.35)]"
                style={{
                  ["--rf-time" as string]: "2.4s",
                  ["--rf-tilt" as string]: "1.5deg",
                  ["--rf-by" as string]: "-2px",
                }}
                draggable={false}
              />
            </div>
          </motion.div>

          {/* Event Scroll Rows */}
          <ul className="space-y-7 md:space-y-16">
            {config.events.map((event, idx) => {
              const isCardLeft = idx % 2 === 0;
              return (
                <li
                  key={event.id}
                  className="relative grid grid-cols-[2.5rem_1fr] items-center gap-2 md:grid-cols-[1fr_5rem_1fr] md:gap-8"
                >
                  {/* Timeline Dot */}
                  <motion.div
                    aria-hidden="true"
                    initial={reduced ? undefined : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ type: "spring", stiffness: 140, damping: 14 }}
                    className="col-start-1 row-start-1 h-3 w-3 justify-self-center rounded-full bg-[#dea645] ring-4 ring-[#ffe4b3] md:col-start-2"
                  />

                  {/* Velvet Scroll Column */}
                  <motion.div
                    initial={
                      reduced
                        ? undefined
                        : { opacity: 0, x: isCardLeft ? -40 : 40, y: 28 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.02 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`col-start-2 row-start-1 ${
                      isCardLeft ? "md:col-start-1" : "md:col-start-3"
                    }`}
                  >
                    <VelvetScrollCard event={event} assetBase={config.assetBase} />
                  </motion.div>

                  {/* Opposite-Side Large Script Date (Desktop) */}
                  <motion.div
                    initial={
                      reduced
                        ? undefined
                        : { opacity: 0, x: isCardLeft ? 30 : -30, y: 28 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.02 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`row-start-1 hidden md:block ${
                      isCardLeft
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
