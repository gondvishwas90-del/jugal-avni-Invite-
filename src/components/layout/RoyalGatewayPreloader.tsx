"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useWeddingMusic } from "./MusicProvider";
import "./royal-gateway.css";

const P = {
  swingAt: 0.06,
  swing: 1.05,
  pushAt: 0.16,
  push: 1.12,
  fadeAt: 0.72,
  fade: 0.55,
  done: 1.32,
};

const STAGE_ASPECT = 1.7768331562167907;
const ASSET_BASE = "/images/royal-gateway";

function MiniVelvetScrollName({
  name,
  left,
  top = "57.2%",
  width = "6.9%",
  height = "11.2%",
  opening,
  reduced,
}: {
  name: string;
  left: string;
  top?: string;
  width?: string;
  height?: string;
  opening: boolean;
  reduced: boolean | null;
}) {
  const unrollTransition = reduced
    ? { duration: 0.25 }
    : { duration: 1.15, delay: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <AnimatePresence>
      {!opening && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 [container-type:inline-size]"
          style={{
            left,
            top,
            width,
            height,
          }}
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{
            duration: opening ? 0.18 : 0.45,
            delay: opening ? 0 : 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Layer 1: Crimson Velvet Body Unrolling Smoothly From Top Rod */}
          <motion.div
            className="absolute inset-x-0"
            style={{ top: "17%", height: "63.6%" }}
            initial={
              reduced
                ? { clipPath: "inset(0px 0px 0% 0px)" }
                : { clipPath: "inset(0px 0px 100% 0px)" }
            }
            animate={{ clipPath: "inset(0px 0px 0% 0px)" }}
            transition={unrollTransition}
          >
            <img
              src={`${ASSET_BASE}/mini-scroll-body.webp`}
              alt=""
              draggable={false}
              className="h-full w-full object-fill select-none drop-shadow-[0_6px_14px_rgba(12,4,2,0.55)]"
            />
          </motion.div>

          {/* Layer 2: Couple Name Appearing on Opened Velvet Canvas */}
          <motion.div
            className="absolute inset-x-0 z-10 flex items-center justify-center px-[18%] text-center"
            style={{ top: "17%", height: "63.6%" }}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -4, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              reduced
                ? { duration: 0.2 }
                : { duration: 0.55, delay: 0.72, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <p className="font-calligraphy text-[26cqw] leading-none text-white [text-shadow:0_2px_4px_rgba(40,4,10,0.85),0_4px_12px_rgba(24,2,6,0.75)]">
              {name}
            </p>
          </motion.div>

          {/* Layer 3: Upper Carved Golden Rod, Crown Embroidery & Mini Silk Tassels */}
          <img
            src={`${ASSET_BASE}/mini-scroll-top.webp`}
            alt=""
            draggable={false}
            style={{ top: "-3%", height: "64.7%" }}
            className="pointer-events-none absolute inset-x-0 z-20 w-full object-fill select-none drop-shadow-[0_6px_14px_rgba(12,4,2,0.55)]"
          />

          {/* Layer 4: Lower Golden Rod & Lotus Finial Unrolling in Lockstep */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 z-30"
            style={{ top: "64.3%", height: "37.7%" }}
            initial={reduced ? { y: "0%", rotate: 0 } : { y: "-140%", rotate: -1 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={unrollTransition}
          >
            <img
              src={`${ASSET_BASE}/mini-scroll-bottom.webp`}
              alt=""
              draggable={false}
              className="h-full w-full object-fill select-none drop-shadow-[0_8px_16px_rgba(12,4,2,0.6)]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function RoyalGatewayPreloader() {
  const reduced = useReducedMotion();
  const { startMusic } = useWeddingMusic();
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);

  // Lock page scroll while preloader gate is active and ensure top position on open
  useEffect(() => {
    if (opened) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [opened]);

  useEffect(() => {
    if (!opening) return;
    const delayMs = reduced ? 280 : P.done * 1000;
    const timer = window.setTimeout(() => {
      setOpened(true);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [opening, reduced]);

  const handleOpen = () => {
    if (opening || opened) return;
    void startMusic();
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
          animate={{ opacity: opening ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={
            opening
              ? {
                  delay: reduced ? 0 : P.fadeAt,
                  duration: reduced ? 0.25 : P.fade,
                  ease: [0.22, 1, 0.36, 1],
                }
              : { duration: 0.3 }
          }
          className="rgw-root fixed inset-0 z-[200] h-dvh w-screen overflow-hidden bg-transparent"
        >
          {/* Aspect-Locked 3D Stage (With Transparent Doorway Cutout Revealing Hero Behind) */}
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
            initial={{ scale: 1.03, opacity: 1 }}
            animate={
              opening
                ? reduced
                  ? { scale: 1, opacity: 1 }
                  : { scale: [1, 1.06, 3.8], opacity: 1 }
                : { scale: 1, opacity: 1 }
            }
            transition={
              opening
                ? {
                    scale: {
                      duration: P.pushAt + P.push,
                      times: [0, P.pushAt / (P.pushAt + P.push), 1],
                      ease: ["easeOut", [0.65, 0, 0.25, 1]],
                    },
                    opacity: { duration: 0.2 },
                  }
                : {
                    scale: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                  }
            }
          >
            {/* Archway & 5 Peacocks with Transparent Center Doorway Opening */}
            <img
              src={`${ASSET_BASE}/peacock-arch-cutout.webp`}
              alt="Palace gate"
              className="absolute inset-0 h-full w-full will-change-transform select-none"
              style={{ transform: "translateZ(0)" }}
              draggable={false}
            />

            {/* Subtle Translucent Golden Rim Glow Around Open Archway (No Opaque White Blur) */}
            <div
              className="pointer-events-none absolute"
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
                  "radial-gradient(ellipse at 50% 55%, transparent 58%, rgba(222, 166, 69, 0.28) 100%)",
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
                  ? { rotateY: 88, opacity: 0.7 }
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
                delay: opening ? (reduced ? 0 : P.swingAt) : 0,
                duration: opening ? (reduced ? 0.22 : P.swing) : 0,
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
                  ? { rotateY: -88, opacity: 0.7 }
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
                delay: opening ? (reduced ? 0 : P.swingAt) : 0,
                duration: opening ? (reduced ? 0.22 : P.swing) : 0,
                ease: [0.65, 0, 0.35, 1],
              }}
              draggable={false}
            />

            {/* "THE WEDDING OF" Descending Smoothly From Above the Peacock Crown onto Upper Door */}
            <AnimatePresence>
              {!opening && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-20 flex items-center justify-center text-center [container-type:inline-size]"
                  style={{
                    left: "42.3%",
                    width: "15.6%",
                  }}
                  initial={
                    reduced
                      ? { opacity: 1, top: "51.5%" }
                      : { opacity: 0, top: "10%", scale: 1.08 }
                  }
                  animate={{ opacity: 1, top: "51.5%", scale: 1 }}
                  exit={{ opacity: 0, scale: 1.06 }}
                  transition={
                    opening
                      ? { duration: 0.18 }
                      : {
                          duration: 1.35,
                          delay: 0.15,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                >
                  <p className="rgw-font-display px-[2cqw] py-[1cqw] text-[6.4cqw] font-semibold tracking-[0.24em] text-white drop-shadow-[0_2px_8px_rgba(12,4,2,0.98)]">
                    THE WEDDING OF
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Marked Upper Wooden Door Boxes: Auto-Unrolling Mini Crimson Velvet Scrolls ("Jugal" & "Avni") */}
            <MiniVelvetScrollName
              name="Jugal"
              left="42.55%"
              top="57.2%"
              width="6.9%"
              height="11.2%"
              opening={opening}
              reduced={reduced}
            />
            <MiniVelvetScrollName
              name="Avni"
              left="50.75%"
              top="57.2%"
              width="6.9%"
              height="11.2%"
              opening={opening}
              reduced={reduced}
            />

            {/* Doorway Center Tap-to-Open Cue */}
            <AnimatePresence>
              {!opening && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-10 flex flex-col items-center justify-center text-center [container-type:inline-size]"
                  style={{
                    left: "42.3%",
                    top: "71.5%",
                    width: "15.6%",
                    height: "19%",
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.06 }}
                  transition={{
                    duration: opening ? 0.2 : 0.6,
                    delay: opening ? 0 : 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {/* Tap to Open Cue */}
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="relative flex h-10 w-10 items-center justify-center sm:h-11 sm:w-11">
                      <span
                        className="rgw-ring absolute inset-0 rounded-full border border-[#dea645]"
                        style={
                          {
                            "--rgw-time": "1.8s",
                            "--rgw-delay": "0s",
                            "--rgw-from": "1",
                            "--rgw-scale": "2.05",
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
                            "--rgw-scale": "2.05",
                          } as React.CSSProperties
                        }
                      />
                      <span
                        className="rgw-bg-gold-grad rgw-shadow-royal rgw-breathe flex h-10 w-10 items-center justify-center rounded-full text-[#39150f] sm:h-11 sm:w-11"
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
                          className="h-4.5 w-4.5 sm:h-5 sm:w-5"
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
                    <span className="rgw-font-display whitespace-nowrap rounded-full border border-[#e8cb83]/45 bg-[#120604]/75 px-3 py-1 text-[0.58rem] tracking-[0.26em] text-[#fbedd1] shadow-sm">
                      TAP TO OPEN
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Gold Light Sparkle Along Door Seam as Doors Part */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute w-[0.4%] rounded-full bg-[#fae5aa] blur-[2px]"
              style={{
                left: "49.92%",
                top: "46.759%",
                height: "44.846%",
                transformOrigin: "center center",
              }}
              initial={{ opacity: 0, scaleY: 0 }}
              animate={
                opening
                  ? { opacity: [0, 0.85, 0], scaleY: [0, 1, 1] }
                  : { opacity: 0, scaleY: 0 }
              }
              transition={{
                duration: 0.45,
                times: [0, 0.35, 1],
                ease: "easeOut",
              }}
            />
          </motion.div>

          {/* Floating Gold Dust Particles (Hidden on Opening so Hero Stays Crystal Clear) */}
          {!opening && (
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
          )}

          {/* Subtle Radial Vignette Overlay (Fades Out as Doors Open) */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 48%, rgba(17, 2, 0, 0.65))",
            }}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: opening ? 0 : 0.5 }}
            transition={{ duration: 0.45 }}
          />

          {/* Full-Screen Clickable Hit Target */}
          <button
            type="button"
            aria-label="Open the palace gates"
            data-open-invitation="true"
            onClick={handleOpen}
            className="absolute inset-0 h-full w-full cursor-pointer"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
