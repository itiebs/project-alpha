"use client";

import { useEffect, useRef } from "react";
import type { HeroInteractionState } from "@/types/hero";

interface AstronautSequenceCanvasProps {
  interactionRef: React.MutableRefObject<HeroInteractionState>;
  isVisibleRef: React.MutableRefObject<boolean>;
}

const FRAME_COUNT = 24;
const MAX_FRAME_INDEX = FRAME_COUNT - 1;
const MAX_STEP_PER_SEC = 34; // Prevents abrupt skipping on fast mouse flicks

const pad2 = (n: number) => n.toString().padStart(2, "0");

export default function AstronautSequenceCanvas({ interactionRef, isVisibleRef }: AstronautSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const leftFrames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    const rightFrames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    const leftReady: boolean[] = new Array(FRAME_COUNT).fill(false);
    const rightReady: boolean[] = new Array(FRAME_COUNT).fill(false);

    let cancelled = false;

    const loadFrame = (side: "left" | "right", idx: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.src = `/${side}/${pad2(idx)}.webp`;
        const store = () => {
          if (cancelled) return;
          if (side === "left") {
            leftFrames[idx] = img;
            leftReady[idx] = true;
          } else {
            rightFrames[idx] = img;
            rightReady[idx] = true;
          }
        };
        img.onload = async () => {
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
            // Fallback to onload result
          }
          store();
          resolve();
        };
        img.onerror = () => resolve();
      });
    };

    // Priority load: center frames first, then progressive batches outward
    (async () => {
      await Promise.all([loadFrame("left", 0), loadFrame("right", 0)]);
      const batchSize = 6;
      for (let start = 1; start < FRAME_COUNT; start += batchSize) {
        if (cancelled) return;
        const tasks: Promise<void>[] = [];
        for (let i = start; i < Math.min(FRAME_COUNT, start + batchSize); i++) {
          tasks.push(loadFrame("left", i));
          tasks.push(loadFrame("right", i));
        }
        await Promise.all(tasks);
      }
    })();

    const pickNearestReady = (
      frames: (HTMLImageElement | null)[],
      ready: boolean[],
      targetIdx: number
    ): HTMLImageElement | null => {
      if (ready[targetIdx] && frames[targetIdx]) return frames[targetIdx];
      for (let d = 1; d < FRAME_COUNT; d++) {
        if (targetIdx - d >= 0 && ready[targetIdx - d] && frames[targetIdx - d]) {
          return frames[targetIdx - d];
        }
        if (targetIdx + d < FRAME_COUNT && ready[targetIdx + d] && frames[targetIdx + d]) {
          return frames[targetIdx + d];
        }
      }
      return null;
    };

    let cw = window.innerWidth;
    let ch = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      cw = window.innerWidth;
      ch = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Signed look position: -23 (far left) .. 0 (center) .. +23 (far right)
    let currentLook = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let renderedOnce = false;

    const render = (now: number) => {
      if (!isVisibleRef.current && renderedOnce) {
        lastTime = now;
        rafId = requestAnimationFrame(render);
        return;
      }
      renderedOnce = true;

      const dt = Math.min(Math.max((now - lastTime) * 0.001, 0.001), 0.05);
      lastTime = now;

      const targetNorm = prefersReduced ? 0 : Math.max(-1, Math.min(1, interactionRef.current.tx));
      const targetLook = targetNorm * MAX_FRAME_INDEX;

      // Exponential smoothing + max speed clamp so rapid sweeps stay fluid
      const desired = currentLook + (targetLook - currentLook) * (1 - Math.exp(-10 * dt));
      const maxDelta = MAX_STEP_PER_SEC * dt;
      const delta = desired - currentLook;
      if (Math.abs(delta) > maxDelta) {
        currentLook += Math.sign(delta) * maxDelta;
      } else {
        currentLook = desired;
      }

      const idx = Math.min(MAX_FRAME_INDEX, Math.round(Math.abs(currentLook)));
      const isLeft = currentLook < 0;
      let frameImg = isLeft
        ? pickNearestReady(leftFrames, leftReady, idx)
        : pickNearestReady(rightFrames, rightReady, idx);

      // Cross-side fallback if initial center frame on one side is still decoding
      if (!frameImg) {
        frameImg = isLeft
          ? pickNearestReady(rightFrames, rightReady, 0)
          : pickNearestReady(leftFrames, leftReady, 0);
      }

      ctx.clearRect(0, 0, cw, ch);

      if (frameImg && frameImg.naturalWidth > 0 && frameImg.naturalHeight > 0) {
        const iw = frameImg.naturalWidth;
        const ih = frameImg.naturalHeight;

        // Always fill full viewport width & height (100% cover).
        // Anchor near top (dy = 0) when wider than 16:9 so the helmet never rises into PROJECT,
        // cropping only the excess bottom portion of the spacecraft console.
        const scaleH = ch / ih;
        const scaleW = cw / iw;
        const scale = Math.max(scaleH, scaleW);

        const drawW = iw * scale;
        const drawH = ih * scale;
        const dx = (cw - drawW) * 0.5;
        const dy = 0;

        ctx.drawImage(frameImg, dx, dy, drawW, drawH);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [interactionRef]);

  return (
    <div
      aria-label="Astronaut Interactive Layer"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ zIndex: 25 }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
