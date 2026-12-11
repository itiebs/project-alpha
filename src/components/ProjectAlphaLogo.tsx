"use client";

import { useEffect, useRef } from "react";
import type { HeroInteractionState } from "@/types/hero";

interface ProjectAlphaLogoProps {
  interactionRef: React.MutableRefObject<HeroInteractionState>;
}

export default function ProjectAlphaLogo({ interactionRef }: ProjectAlphaLogoProps) {
  const sheenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateSheen = () => {
      if (sheenRef.current) {
        const shift = interactionRef.current.x * 22;
        sheenRef.current.style.transform = `translate3d(${shift.toFixed(1)}%, 0, 0)`;
      }
      rafId = requestAnimationFrame(updateSheen);
    };
    rafId = requestAnimationFrame(updateSheen);
    return () => cancelAnimationFrame(rafId);
  }, [interactionRef]);

  return (
    <div
      aria-label="Project Alpha Logo"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2"
      style={{
        top: "clamp(26px, 6vh, 68px)",
        width: "min(76vw, 760px)",
        zIndex: 10,
      }}
    >
      <div className="logo-glow-wrap relative w-full">
        <img
          src="/logo.png"
          alt="PROJECT ALPHA"
          className="block h-auto w-full select-none object-contain"
          draggable={false}
        />
        {/* Subtle cursor-reactive cosmic shimmer */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35 mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse 35% 75% at 50% 50%, rgba(58,232,255,0.45) 0%, rgba(238,46,152,0.22) 45%, transparent 75%)",
          }}
        />
      </div>
    </div>
  );
}
