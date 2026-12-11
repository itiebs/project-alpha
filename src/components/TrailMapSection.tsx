"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedWords from "@/components/AnimatedText";

interface TrailMapSectionProps {
  onOpenRegister: () => void;
}

interface TrailNode {
  id: string;
  x: number;
  y: number;
  threshold: number;
  label: string;
}

const NODES: TrailNode[] = [
  { id: "01", x: 110, y: 310, threshold: 0.08, label: "START SIGNAL" },
  { id: "02", x: 255, y: 205, threshold: 0.24, label: "CLUE 02" },
  { id: "03", x: 430, y: 270, threshold: 0.42, label: "IN-APP DECODE" },
  { id: "04", x: 585, y: 135, threshold: 0.60, label: "RIDDLE GATE" },
  { id: "05", x: 765, y: 235, threshold: 0.78, label: "CIPHER NODE" },
  { id: "06", x: 910, y: 120, threshold: 0.92, label: "FINAL SCAN" },
];

const ROUTE_PATH =
  "M 110 310 C 165 270, 195 215, 255 205 C 325 194, 360 285, 430 270 C 505 254, 515 148, 585 135 C 655 122, 695 250, 765 235 C 835 220, 860 150, 910 120";

const PATH_LENGTH = 1120;

export default function TrailMapSection({ onOpenRegister }: TrailMapSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [pathLen, setPathLen] = useState(PATH_LENGTH);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (pathRef.current) {
      setPathLen(pathRef.current.getTotalLength());
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // Start lighting up as section enters, reach 100% near bottom of section
        const raw = (vh * 0.72 - rect.top) / Math.max(el.offsetHeight * 0.75, 1);
        setProgress(Math.max(0, Math.min(1, raw)));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const effectiveP = reducedMotion ? 1 : progress;
  const dashOffset = pathLen * (1 - effectiveP);

  return (
    <section
      id="infrastructure"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#060410] px-5 py-24 md:px-8 md:py-32"
      aria-label="Infrastructure and Glowing Trail Map"
    >
      {/* Cosmic Galaxy Ambient Gradient Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-12 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full opacity-35"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(164,77,255,0.42) 0%, rgba(238,46,152,0.24) 45%, rgba(58,232,255,0.10) 75%, transparent 100%)",
            filter: "blur(95px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1220px]">
        {/* Headline & Coming Soon Intro */}
        <div className="mx-auto max-w-[880px] text-center">
          <AnimatedWords
            as="h2"
            text="INFRASTRUCTURE FOR HOW YOU MOVE"
            highlightWords={["INFRASTRUCTURE", "MOVE"]}
            className="display-headline"
          />
          <AnimatedWords
            as="p"
            text="A mystery route across campus, unannounced stops, and in-app QR decoding built for teams who think fast. Dates and venues launching soon."
            highlightWords={["mystery", "launching", "soon."]}
            className="body-copy mx-auto mt-6 max-w-[56ch]"
          />
          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#E8E6F4] via-[#FFFFFF] to-[#DCD3FF] px-7 text-[16px] font-medium text-[#04030A] shadow-[0_0_32px_rgba(164,77,255,0.35)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:shadow-[0_0_44px_rgba(238,46,152,0.48)]"
            >
              Register Now
            </button>
          </div>
        </div>

        {/* Stylized Abstract Random Trail Map with Scroll-Lit Glowing Path */}
        <div className="relative mt-14 overflow-hidden rounded-2xl border border-[#A44DFF]/25 bg-[#090616]/90 p-4 shadow-[0_32px_90px_rgba(0,0,0,0.75)] md:mt-16 md:p-8">
          {/* Subtle top-right & bottom-left glass status chips */}
          <div className="pointer-events-none mb-4 flex flex-wrap items-center justify-between gap-2.5 md:mb-0">
            <div className="glass-chip chip-drift-slow inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-[#E8E6F4]">
              <span className="h-2 w-2 rounded-full bg-[#3AE8FF] shadow-[0_0_10px_#3AE8FF]" />
              <span>Route Encrypted · Coming Soon</span>
            </div>
            <div className="glass-chip chip-drift-delayed inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-[#E8E6F4]">
              <span className="h-2 w-2 rounded-full bg-[#EE2E98] shadow-[0_0_10px_#EE2E98]" />
              <span className="tabular-nums">
                Trail Signal {Math.round(effectiveP * 100)}%
              </span>
            </div>
          </div>

          <div className="relative mt-2 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Random Abstract Tactical Map SVG */}
            <div className="lg:col-span-9">
              <svg
                viewBox="0 0 1000 400"
                className="block h-auto w-full overflow-visible"
                role="img"
                aria-label="Abstract tactical campus scavenger hunt trail map"
              >
                <defs>
                  <linearGradient id="trailGalaxyGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3AE8FF" />
                    <stop offset="35%" stopColor="#A44DFF" />
                    <stop offset="70%" stopColor="#EE2E98" />
                    <stop offset="100%" stopColor="#FFB65C" />
                  </linearGradient>
                  <filter id="trailGlow" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="7" result="blur1" />
                    <feGaussianBlur stdDeviation="16" result="blur2" />
                    <feMerge>
                      <feMergeNode in="blur2" />
                      <feMergeNode in="blur1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(164, 77, 255, 0.12)"
                      strokeWidth="0.75"
                    />
                  </pattern>
                </defs>

                {/* Abstract Sector Grid & Topographic Contours (zero real building names) */}
                <rect x="0" y="0" width="1000" height="400" rx="12" fill="url(#mapGrid)" />

                <g stroke="rgba(225,229,229,0.08)" fill="none" strokeWidth="1">
                  <path d="M 40 350 Q 260 290, 480 340 T 940 270" />
                  <path d="M 30 160 Q 240 90, 500 180 T 960 95" />
                  <path d="M 180 40 C 260 140, 320 260, 290 375" strokeDasharray="4 6" />
                  <path d="M 660 35 C 620 160, 740 240, 700 375" strokeDasharray="4 6" />
                  <circle cx="430" cy="220" r="145" strokeDasharray="3 7" />
                  <circle cx="585" cy="180" r="95" strokeDasharray="2 5" />
                </g>

                {/* Secondary Decoy Branches */}
                <g stroke="rgba(164, 77, 255, 0.22)" fill="none" strokeWidth="1.5" strokeDasharray="5 5">
                  <path d="M 255 205 L 180 95" />
                  <path d="M 430 270 L 490 350" />
                  <path d="M 765 235 L 875 315" />
                </g>

                {/* Dim Base Trail Path */}
                <path
                  d={ROUTE_PATH}
                  fill="none"
                  stroke="rgba(232, 230, 244, 0.16)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Scroll-Lit Glowing Galaxy Trail Path */}
                <path
                  ref={pathRef}
                  d={ROUTE_PATH}
                  fill="none"
                  stroke="url(#trailGalaxyGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  filter="url(#trailGlow)"
                  strokeDasharray={pathLen}
                  strokeDashoffset={dashOffset}
                />

                {/* Checkpoint Waypoint Nodes */}
                {NODES.map((node) => {
                  const lit = effectiveP >= node.threshold;
                  return (
                    <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                      {lit && (
                        <circle
                          r="18"
                          fill="none"
                          stroke="url(#trailGalaxyGrad)"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        r={lit ? "8" : "5.5"}
                        fill={lit ? "#FFFFFF" : "#1C1633"}
                        stroke={lit ? "#EE2E98" : "#66607D"}
                        strokeWidth="2.5"
                        filter={lit ? "url(#trailGlow)" : undefined}
                      />
                      <text
                        y="-18"
                        textAnchor="middle"
                        fill={lit ? "#FFFFFF" : "#8E88A6"}
                        fontSize="11"
                        fontWeight="600"
                        letterSpacing="0.08em"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Compact Phone Scanning Preview beside Map */}
            <div className="flex justify-center lg:col-span-3">
              <div className="w-full max-w-[235px] rounded-[30px] border border-[#A44DFF]/35 bg-gradient-to-b from-[#1D1633] via-[#0C0918] to-[#060410] p-2.5 shadow-[0_20px_50px_rgba(4,3,10,0.85)]">
                <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#04030A] p-4 text-center">
                  <div className="mx-auto mb-3 h-3 w-14 rounded-full bg-[#141024]" />
                  <div className="text-[11px] tracking-[0.08em] text-[#3AE8FF] uppercase">
                    In-App Scanner
                  </div>
                  <div className="relative mx-auto my-4 flex h-28 w-28 items-center justify-center rounded-xl border border-[#A44DFF]/35 bg-[#0A0716]">
                    <div
                      aria-hidden="true"
                      className="qr-scan-beam pointer-events-none absolute inset-x-2 top-0 h-0.5 bg-gradient-to-r from-[#3AE8FF] via-[#FFFFFF] to-[#EE2E98] shadow-[0_0_12px_#3AE8FF]"
                    />
                    <svg width="68" height="68" viewBox="0 0 24 24" fill="none" className="text-[#E8E6F4]">
                      <rect x="2" y="2" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="4.5" y="4.5" width="2" height="2" fill="currentColor" />
                      <rect x="15" y="2" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="17.5" y="4.5" width="2" height="2" fill="currentColor" />
                      <rect x="2" y="15" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="4.5" y="17.5" width="2" height="2" fill="currentColor" />
                      <path
                        d="M11 3H13V7H11V3ZM11 9H15V11H11V9ZM3 11H7V13H3V11ZM9 11H11V15H9V11ZM13 13H17V15H13V13ZM19 11H22V14H19V11ZM12 17H15V22H12V17ZM17 16H22V19H17V16Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <p className="text-[12px] text-[#C4BED6]">
                    Locations &amp; timing unlocking soon
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Galaxy Kinetic Marquee Band */}
      <div className="relative mt-20 overflow-hidden border-t border-b border-[#A44DFF]/20 py-4">
        <div className="galaxy-marquee-track flex w-max items-center gap-10 whitespace-nowrap text-[14px] tracking-[0.14em] text-[#C4BED6] uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10">
              <span>Project Alpha</span>
              <span className="text-[#3AE8FF]">✦</span>
              <span>Coming Soon</span>
              <span className="text-[#EE2E98]">✦</span>
              <span>Campus QR Mystery</span>
              <span className="text-[#FFB65C]">✦</span>
              <span>IEEE EMBS IIT</span>
              <span className="text-[#A44DFF]">✦</span>
              <span>Riddles &amp; Tech Challenges</span>
              <span className="text-[#3AE8FF]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
