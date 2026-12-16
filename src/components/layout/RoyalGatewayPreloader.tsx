"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./royal-gateway.css";

const P = {
  swingAt: 0.9,
  swing: 2.6,
  pushAt: 1.5,
  push: 3,
  floodAt: 3.3,
  done: 4.6,
};

const STAGE_ASPECT = 1.7768331562167907;
const ASSET_BASE = "/images/royal-gateway";

export function RoyalGatewayPreloader() {
  const reduced = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);

  // Lock page scroll while preloader gate is active
  useEffect(() => {
    if (opened) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [opened]);

  useEffect(() => {
    if (!opening) return;
    const delayMs = reduced ? 350 : P.done * 1000;
    const timer = window.setTimeout(() => {
      setOpened(true);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [opening, reduced]);

  const handleOpen = () => {
    if (opening || opened) return;
    setOpening(true);
  };

  return (
    <AnimatePresence>
      {!opened && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Royal Wedding Invitation Gateway"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.35 : 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="rgw-root fixed inset-0 z-[200] h-dvh w-screen overflow-hidden bg-[#080e2c]"
        >
          {/* Aspect-Locked 3D Stage */}
          <motion.div
            className="absolute left-1/2 top-1/2 will-change-transform"
            style={{
              width: `max(100vw, calc(100dvh * ${STAGE_ASPECT}))`,
              aspectRatio: `${STAGE_ASPECT} / 1`,
              x: "-50%",
              y: "-50%",
              transformOrigin: "50.12% 69.18%",
              perspective: 1400,
              perspectiveOrigin: "50.12% 69.18%",
            }}
            initial={{ scale: 1.04, opacity: 1 }}
            animate={
              opening
                ? reduced
                  ? { scale: 1, opacity: 1 }
                  : { scale: [1, 1.08, 5.5], opacity: 1 }
                : { scale: 1, opacity: 1 }
            }
            transition={
              opening
                ? {
                    scale: {
                      duration: P.pushAt + P.push,
                      times: [0, P.pushAt / (P.pushAt + P.push), 1],
                      ease: ["easeOut", [0.7, 0, 0.3, 1]],
                    },
                    opacity: { duration: 0.3 },
                  }
                : {
                    scale: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
                  }
            }
          >
            {/* Archway & 5 Peacocks */}
            <img
              src={`${ASSET_BASE}/peacock-hd.webp`}
              alt="Palace gate"
              className="absolute inset-0 h-full w-full will-change-transform select-none"
              style={{ transform: "translateZ(0)" }}
              draggable={false}
            />

            {/* Inner Glow Opening Behind Doors */}
            <div
              className="absolute"
              style={{
                left: "42.105%",
                top: "46.759%",
                height: "44.846%",
                width: "calc(8.014% + 8.014%)",
                maskImage: `url(${ASSET_BASE}/peacock-opening.png)`,
                maskSize: "100% 100%",
                WebkitMaskImage: `url(${ASSET_BASE}/peacock-opening.png)`,
                WebkitMaskSize: "100% 100%",
                background:
                  "radial-gradient(ellipse at 50% 60%, var(--rgw-background) 55%, var(--rgw-gold) 115%)",
              }}
            />

            {/* Left Wooden Door */}
            <motion.img
              src={`${ASSET_BASE}/peacock-left-hd.webp`}
              alt=""
              className="absolute max-w-none select-none"
              initial={{ rotateY: 0, opacity: 1 }}
              animate={
                opening
                  ? { rotateY: 86, opacity: 0.72 }
                  : { rotateY: 0, opacity: 1 }
              }
              style={{
                left: "42.105%",
                width: "8.014%",
                top: "46.759%",
                height: "44.846%",
                transformOrigin: "left center",
                willChange: "transform, opacity",
                backfaceVisibility: "hidden",
              }}
              transition={{
                delay: opening ? P.swingAt : 0,
                duration: opening ? (reduced ? 0.3 : P.swing) : 0,
                ease: [0.65, 0, 0.35, 1],
              }}
              draggable={false}
            />

            {/* Right Wooden Door */}
            <motion.img
              src={`${ASSET_BASE}/peacock-right-hd.webp`}
              alt=""
              className="absolute max-w-none select-none"
              initial={{ rotateY: 0, opacity: 1 }}
              animate={
                opening
                  ? { rotateY: -86, opacity: 0.72 }
                  : { rotateY: 0, opacity: 1 }
              }
              style={{
                left: "50.12%",
                width: "8.014%",
                top: "46.759%",
                height: "44.846%",
                transformOrigin: "right center",
                willChange: "transform, opacity",
                backfaceVisibility: "hidden",
              }}
              transition={{
                delay: opening ? P.swingAt : 0,
                duration: opening ? (reduced ? 0.3 : P.swing) : 0,
                ease: [0.65, 0, 0.35, 1],
              }}
              draggable={false}
            />

            {/* Center "TAP TO OPEN" Cue */}
            <AnimatePresence>
              {!opening && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute flex flex-col items-center gap-2"
                  style={{
                    left: "50.12%",
                    top: "69.18%",
                    transform: "translateX(-50%) translateY(-50%)",
                  }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.6 }}
                  transition={
                    opening
                      ? { duration: 0.5 }
                      : {
                          duration: 0.6,
                          delay: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                >
                  <span className="relative flex h-12 w-12 items-center justify-center">
                    <span
                      className="rgw-ring absolute inset-0 rounded-full border border-[#dea645]"
                      style={
                        {
                          "--rgw-time": "1.8s",
                          "--rgw-delay": "0s",
                          "--rgw-from": "1",
                          "--rgw-scale": "2.1",
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="rgw-ring absolute inset-0 rounded-full border border-[#dea645]"
                      style={
                        {
                          "--rgw-time": "1.8s",
                          "--rgw-delay": "0.9s",
                          "--rgw-from": "1",
                          "--rgw-scale": "2.1",
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="rgw-bg-gold-grad rgw-shadow-royal rgw-breathe flex h-12 w-12 items-center justify-center rounded-full text-[#39150f]"
                      style={
                        {
                          "--rgw-time": "1.8s",
                          "--rgw-scale": "0.9",
                        } as React.CSSProperties
                      }
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path d="M22 14a8 8 0 0 1-8 8" />
                        <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                        <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
                        <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
                        <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                      </svg>
                    </span>
                  </span>
                  <span className="rgw-font-display rounded-full bg-[#080e2c]/60 px-3 py-1 text-[0.6rem] tracking-[0.3em] text-[#fbedd1]">
                    TAP TO OPEN
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Center Door Seam Light Crack */}
            <motion.div
              aria-hidden="true"
              className="absolute w-[0.5%] rounded-full bg-white blur-[2px]"
              style={{
                left: "50.12%",
                top: "46.759%",
                height: "44.846%",
                transform: "translateX(-50%)",
                transformOrigin: "center center",
              }}
              initial={{ opacity: 0, scaleY: 0 }}
              animate={
                opening
                  ? { opacity: [0, 1, 1, 0], scaleY: [0, 1, 1, 1] }
                  : { opacity: 0, scaleY: 0 }
              }
              transition={{
                duration: P.swingAt + 0.9,
                times: [0, 0.45, 0.8, 1],
                ease: "easeOut",
              }}
            />
          </motion.div>

          {/* Floating Gold Dust Particles (16 spans) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className={`rgw-dust absolute bottom-0 h-1.5 w-1.5 rounded-full bg-[#dea645] ${
                  i >= 8 ? "hidden md:block" : ""
                }`}
                style={
                  {
                    left: `${(53 * i + 7) % 100}%`,
                    "--rgw-time": `${7 + (i % 5) * 1.6}s`,
                    "--rgw-delay": `${0.55 * i}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          {/* Radial Vignette Overlay */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 45%, rgba(17, 2, 0, 0.75))",
            }}
            initial={{ opacity: 0.55 }}
            animate={{ opacity: opening ? 1 : 0.55 }}
            transition={{ duration: 0.9 }}
          />

          {/* Cream Flood Transition Overlay */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-[#fdf9f3]"
            initial={{ opacity: 0 }}
            animate={{ opacity: opening ? 1 : 0 }}
            transition={{
              delay: opening ? (reduced ? 0 : P.floodAt) : 0,
              duration: opening ? (reduced ? 0.3 : 1.2) : 0.2,
              ease: "easeIn",
            }}
          />

          {/* Full-Screen Clickable Hit Target */}
          <button
            type="button"
            aria-label="Open the palace gates"
            data-open-invitation="true"
            onClick={handleOpen}
            className="absolute inset-0 h-full w-full cursor-pointer"
          />

          {/* Bottom Couple Title Overlay */}
          <AnimatePresence>
            {!opening && (
              <motion.div
                className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-[#080e2c]/85 via-[#080e2c]/45 to-transparent px-6 pb-10 pt-28 text-center text-[#fbedd1]"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.2,
                      delayChildren: 0.2,
                    },
                  },
                  exit: {
                    opacity: 0,
                    y: 40,
                    transition: { duration: 0.6 },
                  },
                }}
              >
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="rgw-font-display text-xs tracking-[0.4em] text-[#dea645]"
                >
                  THE WEDDING OF
                </motion.p>
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="rgw-font-script text-5xl drop-shadow-lg md:text-6xl"
                >
                  Jugal &amp; Avni
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
