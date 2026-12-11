"use client";

import { useEffect, useRef } from "react";
import type { HeroInteractionState } from "@/types/hero";

interface ProjectAlphaLogoProps {
  interactionRef: React.MutableRefObject<HeroInteractionState>;
}

export default function ProjectAlphaLogo({ interactionRef }: ProjectAlphaLogoProps) {
  const stop1Ref = useRef<SVGStopElement | null>(null);
  const stop2Ref = useRef<SVGStopElement | null>(null);
  const stop3Ref = useRef<SVGStopElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateSheen = () => {
      const center = 50 + interactionRef.current.x * 26;
      if (stop1Ref.current) stop1Ref.current.setAttribute("offset", `${(center - 14).toFixed(1)}%`);
      if (stop2Ref.current) stop2Ref.current.setAttribute("offset", `${center.toFixed(1)}%`);
      if (stop3Ref.current) stop3Ref.current.setAttribute("offset", `${(center + 14).toFixed(1)}%`);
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
        // Positioned so PROJECT + bar sit above the helmet (~14.4vh top)
        // while the bottom portion of ALPHA tucks behind the astronaut's head (z-25)
        top: "clamp(28px, 6.2vh, 72px)",
        width: "min(76vw, 760px)",
        zIndex: 10,
      }}
    >
      <div className="logo-glow-wrap w-full">
        <svg viewBox="0 0 1000 260" xmlns="http://www.w3.org/2000/svg" className="block h-auto w-full overflow-visible">
          <defs>
            <linearGradient id="alphaDividerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="14%" stopColor="#E8D8FF" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="86%" stopColor="#FFE4C4" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="alphaSheenGrad" x1="0%" y1="0%" x2="100%" y2="25%">
              <stop offset="0%" stopColor="#F1ECFA" />
              <stop ref={stop1Ref} offset="36%" stopColor="#FFFFFF" />
              <stop ref={stop2Ref} offset="50%" stopColor="#FFF7FD" />
              <stop ref={stop3Ref} offset="64%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#ECE6F6" />
            </linearGradient>

            {/* Intense multi-layer cosmic glow for PROJECT ALPHA */}
            <filter id="logoCosmicGlow" x="-35%" y="-60%" width="170%" height="220%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="innerBlur" />
              <feFlood floodColor="#FFFFFF" floodOpacity="0.68" result="whiteFlood" />
              <feComposite in="whiteFlood" in2="innerBlur" operator="in" result="innerGlow" />

              <feGaussianBlur in="SourceAlpha" stdDeviation="12" result="midBlur" />
              <feFlood floodColor="#A44DFF" floodOpacity="0.78" result="violetFlood" />
              <feComposite in="violetFlood" in2="midBlur" operator="in" result="midGlow" />

              <feGaussianBlur in="SourceAlpha" stdDeviation="26" result="outerBlur" />
              <feFlood floodColor="#EE2E98" floodOpacity="0.58" result="magentaFlood" />
              <feComposite in="magentaFlood" in2="outerBlur" operator="in" result="outerGlow" />

              <feMerge>
                <feMergeNode in="outerGlow" />
                <feMergeNode in="midGlow" />
                <feMergeNode in="innerGlow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="alphaBarGlow" x="-25%" y="-300%" width="150%" height="700%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#logoCosmicGlow)">
            {/* Widely-tracked sleek uppercase PROJECT */}
            <text
              x="500"
              y="54"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
              fontWeight="300"
              fontSize="27"
              letterSpacing="32"
              opacity="0.98"
            >
              PROJECT
            </text>

            {/* Tapered glowing horizontal metallic light bar */}
            <rect
              x="108"
              y="75"
              width="784"
              height="2.8"
              rx="1.4"
              fill="url(#alphaDividerGrad)"
              filter="url(#alphaBarGlow)"
            />

            {/* Massive geometric futuristic ALPHA */}
            <g fill="url(#alphaSheenGrad)" transform="translate(0, 14)">
              <path d="M 94 210 L 173 92 L 207 92 L 286 210 L 245 210 L 190 125 L 146 190 L 222 190 L 235 210 Z" />
              <path d="M 306 92 L 336 92 L 336 184 L 426 184 L 426 210 L 306 210 Z" />
              <path d="M 448 92 L 542 92 C 574 92 592 108 592 133 C 592 158 574 174 542 174 L 478 174 L 478 210 L 448 210 Z M 478 117 L 478 149 L 538 149 C 554 149 562 143 562 133 C 562 123 554 117 538 117 Z" />
              <path d="M 614 92 L 644 92 L 644 139 L 724 139 L 724 92 L 754 92 L 754 210 L 724 210 L 724 164 L 644 164 L 644 210 L 614 210 Z" />
              <path d="M 774 210 L 853 92 L 887 92 L 966 210 L 925 210 L 870 125 L 826 190 L 902 190 L 915 210 Z" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
