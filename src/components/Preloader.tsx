"use client";

import { useEffect, useState } from "react";
import Clock from "@/components/Clock";

const TICK_PHRASES = [
  "Time is ticking...",
  "Arming the trail...",
  "Time is ticking...",
];

export default function Preloader() {
  const [phase, setPhase] = useState<"active" | "fading" | "done">("active");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [secondsTick, setSecondsTick] = useState(3);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      return;
    }

    const tickInterval = setInterval(() => {
      setPhraseIdx((p) => (p + 1) % TICK_PHRASES.length);
      setSecondsTick((s) => (s > 0 ? s - 1 : 0));
    }, 340);

    const fadeTimer = setTimeout(() => setPhase("fading"), 920);
    const doneTimer = setTimeout(() => setPhase("done"), 1380);

    return () => {
      clearInterval(tickInterval);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-live="polite"
      aria-label="Loading Project Alpha"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04030A] px-6 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "fading" ? "pointer-events-none scale-[1.02] opacity-0" : "opacity-100"
      }`}
    >
      {/* Cosmic Galaxy Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(164,77,255,0.45) 0%, rgba(238,46,152,0.22) 45%, transparent 72%)",
          filter: "blur(75px)",
        }}
      />

      <div className="relative flex flex-col items-center text-center">
        <img
          src="/logo.png"
          alt="PROJECT ALPHA"
          className="h-9 w-auto object-contain drop-shadow-[0_0_24px_rgba(164,77,255,0.65)] sm:h-11"
        />

        <div className="mt-7 flex items-center gap-3 rounded-full border border-[#A44DFF]/35 bg-[#0D091D]/90 px-5 py-2.5 shadow-[0_0_32px_rgba(164,77,255,0.2)]">
          <Clock size={24} duration={950} color="#3AE8FF" />
          <span className="galaxy-gradient-text text-[15px] font-medium tracking-[0.04em]">
            {TICK_PHRASES[phraseIdx]}
          </span>
          <span className="tabular-nums text-[13px] text-[#FFB65C]">
            00:0{secondsTick}
          </span>
        </div>
      </div>
    </div>
  );
}
