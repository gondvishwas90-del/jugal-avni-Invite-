"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildRajasthaniCourtyard, createEngagementRing } from "./courtyardScene";
import { evaluateEngagementScene } from "./engagementChoreography";
import { createRiggedCharacter } from "./humanRig";
import { createEngagementPBRMaterials } from "./pbrTextures";
import type { EngagementSceneHandles } from "./types";

interface EngagementCanvas3DProps {
  /** Shared mutable timeline time ref in [0, 16] driven by GSAP */
  timeRef: React.MutableRefObject<number>;
  /** Incremented whenever GSAP ticks or snaps (e.g. Replay or reduced motion) */
  dirtyTickRef: React.MutableRefObject<number>;
  className?: string;
}

export function EngagementCanvas3D({
  timeRef,
  dirtyTickRef,
  className,
}: EngagementCanvas3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      const fallback = document.createElement("div");
      fallback.className =
        "flex h-full w-full items-center justify-center bg-gradient-to-b from-[#fffdf8] via-[#faf0df] to-[#f2dcb9] p-6 text-center text-sm text-[#653543]";
      fallback.textContent =
        "Jugal and Avni exchange engagement rings in the Rajasthani courtyard at Shiv Vilas Resort.";
      host.appendChild(fallback);
      return () => {
        if (fallback.parentNode === host) host.removeChild(fallback);
      };
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.08, 45);

    const materials = createEngagementPBRMaterials(renderer);
    const courtyard = buildRajasthaniCourtyard(scene, materials);

    // Build continuous skinned 3D characters
    const jugal = createRiggedCharacter({ role: "jugal", materials });
    const avni = createRiggedCharacter({ role: "avni", materials });

    // Three family members on the rear sandstone step with clear silhouette separation
    const famLeft = createRiggedCharacter({ role: "family-elder-man", materials });
    famLeft.rootGroup.position.set(-0.98, 0.12, -1.62);
    famLeft.rootGroup.rotation.y = 0.22;

    const famCenter = createRiggedCharacter({ role: "family-woman", materials });
    famCenter.rootGroup.position.set(0.0, 0.12, -1.78);
    famCenter.rootGroup.rotation.y = 0.0;

    const famRight = createRiggedCharacter({ role: "family-elder-woman", materials });
    famRight.rootGroup.position.set(0.98, 0.12, -1.62);
    famRight.rootGroup.rotation.y = -0.22;

    scene.add(
      jugal.rootGroup,
      avni.rootGroup,
      famLeft.rootGroup,
      famCenter.rootGroup,
      famRight.rootGroup
    );

    // Two separate rings sized specifically to each receiving ring finger
    const avniRing = createEngagementRing(0.0068 * 0.92, true, materials);
    const jugalRing = createEngagementRing(0.0074, false, materials);

    const handles: EngagementSceneHandles = {
      scene,
      camera,
      jugal,
      avni,
      family: [famLeft, famCenter, famRight],
      avniRing,
      jugalRing,
      petals: courtyard.petals,
      flames: courtyard.flames,
      motes: courtyard.motes,
      dispose: () => {
        jugal.skinnedMesh.geometry.dispose();
        avni.skinnedMesh.geometry.dispose();
        famLeft.skinnedMesh.geometry.dispose();
        famCenter.skinnedMesh.geometry.dispose();
        famRight.skinnedMesh.geometry.dispose();
        avniRing.traverse((obj) => {
          if (obj instanceof THREE.Mesh) obj.geometry.dispose();
        });
        jugalRing.traverse((obj) => {
          if (obj instanceof THREE.Mesh) obj.geometry.dispose();
        });
        courtyard.dispose();
        materials.dispose();
      },
    };

    let width = Math.max(host.clientWidth, 320);
    let height = Math.max(host.clientHeight, 320);
    let isMobile = width < 640 || width / height < 0.85;

    const syncSize = () => {
      width = Math.max(host.clientWidth, 320);
      height = Math.max(host.clientHeight, 320);
      isMobile = width < 640 || width / height < 0.85;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      dirtyTickRef.current += 1;
    };

    syncSize();
    const resizeObs = new ResizeObserver(syncSize);
    resizeObs.observe(host);

    let isVisible = true;
    const visObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) dirtyTickRef.current += 1;
      },
      { threshold: 0.02 }
    );
    visObs.observe(host);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateAmbientAtmosphere = (elapsedSec: number) => {
      for (const f of handles.flames) {
        const flicker =
          1 +
          Math.sin(elapsedSec * 7.5 + f.phase) * 0.14 +
          Math.cos(elapsedSec * 12.2 + f.phase * 1.7) * 0.08;
        f.mesh.scale.set(1, f.baseScaleY * flicker, 1);
      }
      for (const m of handles.motes) {
        const yOffset = (elapsedSec * m.speedY + m.phase) % 2.1;
        const y = 0.55 + ((m.baseY - 0.55 + yOffset) % 2.1);
        const x = m.baseX + Math.sin(elapsedSec * 0.85 + m.phase) * m.driftAmp;
        m.mesh.position.set(x, y, m.baseZ);
      }
    };

    // Render initial frame immediately
    evaluateEngagementScene(handles, timeRef.current, isMobile);
    renderer.render(scene, camera);

    let lastRenderedTick = -1;
    let lastAmbientTime = 0;
    let rafId = 0;

    const loop = (nowMs: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (!isVisible) return;

      const timelineDirty = dirtyTickRef.current !== lastRenderedTick;
      const ambientIntervalDue = !prefersReducedMotion && nowMs - lastAmbientTime >= 32;

      if (timelineDirty) {
        lastRenderedTick = dirtyTickRef.current;
        evaluateEngagementScene(handles, timeRef.current, isMobile);
      }

      if (timelineDirty || ambientIntervalDue) {
        if (ambientIntervalDue) {
          lastAmbientTime = nowMs;
          updateAmbientAtmosphere(nowMs * 0.001);
        }
        renderer.render(scene, camera);
      }
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      visObs.disconnect();
      handles.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [dirtyTickRef, timeRef]);

  return <div ref={hostRef} className={className} />;
}
