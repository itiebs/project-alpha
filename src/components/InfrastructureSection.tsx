"use client";

import { useEffect, useRef } from "react";
import EarthGlobeCanvas from "@/components/EarthGlobeCanvas";
import PhoneScanShowcase from "@/components/PhoneScanShowcase";

interface InfrastructureSectionProps {
  onOpenRegister: () => void;
}

export default function InfrastructureSection({ onOpenRegister }: InfrastructureSectionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const beamProgressRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Map scroll through the Earth stage to 0..1 for the descending white signal beam
      const raw = (vh * 0.65 - rect.top) / Math.max(rect.height * 0.75, 1);
      beamProgressRef.current = Math.max(0, Math.min(1, raw));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="infrastructure"
      className="relative w-full bg-[#080808]"
      aria-label="Infrastructure and Gameplay"
    >
      {/* Part A: Earth at Night Stage + Floating Glass Chips + Descending Beam */}
      <div
        ref={stageRef}
        className="relative flex min-h-[108vh] w-full flex-col items-center justify-start overflow-hidden px-5 pt-28 pb-[42vh] text-center md:px-8 md:pt-36"
      >
        <div className="relative z-20 mx-auto max-w-[880px]">
          <h2 className="display-headline">
            INFRASTRUCTURE
            <br />
            FOR HOW YOU MOVE
          </h2>
          <p className="body-copy mx-auto mt-6 max-w-[54ch]">
            Across GP Square and the Spencer Building, Project Alpha gives teams a quieter, server-locked way to race across parallel campus routes.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#E1E5E5] px-6 text-[16px] font-medium text-[#080808] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white"
            >
              Register Now
            </button>
          </div>
        </div>

        {/* Floating Glass Status Chips around the Globe */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[16vh] z-20 mx-auto hidden max-w-[1160px] md:block"
        >
          <div className="glass-chip chip-drift-slow absolute -top-24 left-[8%] inline-flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#E1E5E5]">
            <span className="inline-block h-2 w-2 rounded-full border border-[#E1E5E5]/80" />
            <span>GP Square Check-In</span>
          </div>
          <div className="glass-chip chip-drift-delayed absolute -top-40 right-[10%] inline-flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#E1E5E5]">
            <span className="inline-block h-2 w-2 rounded-full border border-[#E1E5E5]/80" />
            <span>Checkpoint Verified</span>
          </div>
          <div className="glass-chip chip-drift-slow absolute -top-6 right-[22%] inline-flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#E1E5E5]">
            <span className="inline-block h-2 w-2 rounded-full border border-[#E1E5E5]/80" />
            <span>Server Timer Active</span>
          </div>
        </div>

        {/* Mobile Glass Chips row (cleanly stacked above Earth horizon) */}
        <div className="relative z-20 mt-8 flex flex-wrap justify-center gap-2.5 md:hidden">
          {["GP Square Check-In", "Checkpoint Verified", "Server Timer Active"].map((label) => (
            <span
              key={label}
              className="glass-chip inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-[#E1E5E5]"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full border border-[#E1E5E5]/80" />
              <span>{label}</span>
            </span>
          ))}
        </div>

        <EarthGlobeCanvas beamProgressRef={beamProgressRef} />
      </div>

      {/* Part B: Animated Phone QR Scanner & 6-Step Gameplay */}
      <PhoneScanShowcase />
    </section>
  );
}
