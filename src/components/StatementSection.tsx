"use client";

import { useEffect, useRef, useState } from "react";

const STATEMENT_TEXT =
  "A campus-wide QR mystery is taking shape. Clues hidden in plain sight, riddles built to test speed and curiosity, and an adventure across IIT launching soon.";

const HIGHLIGHT_INDEXES = new Set([1, 2, 16, 17, 25, 26]);

export default function StatementSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const words = STATEMENT_TEXT.split(" ");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      if (rect.top > 0) {
        rafId = requestAnimationFrame(() => setScrollProgress(0));
        return;
      }

      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      rafId = requestAnimationFrame(() => setScrollProgress(progress));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="statement"
      ref={containerRef}
      className="relative h-[165vh] w-full bg-[#04030A] md:h-[195vh]"
      aria-label="Project Alpha Overview"
    >
      <div className="sticky top-0 left-0 flex h-dvh w-full items-center justify-center overflow-hidden px-6 sm:px-12 md:px-20">
        {/* Galaxy Aurora Blurred Orbs matching Hero Space-Warp Colors */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
          <div
            className="absolute -top-32 left-[12%] h-[540px] w-[540px] rounded-full bg-[#7B35FF]/24"
            style={{ filter: "blur(110px)" }}
          />
          <div
            className="absolute top-1/3 -right-24 h-[580px] w-[580px] rounded-full bg-[#EE2E98]/20"
            style={{ filter: "blur(120px)" }}
          />
          <div
            className="absolute -bottom-32 left-1/3 h-[500px] w-[500px] rounded-full bg-[#3AE8FF]/14"
            style={{ filter: "blur(110px)" }}
          />
          <div
            className="absolute right-1/4 bottom-8 h-[340px] w-[340px] rounded-full bg-[#FFB65C]/12"
            style={{ filter: "blur(100px)" }}
          />
        </div>

        {/* Centered Word-by-Word Scrubbed Reveal */}
        <div className="relative z-10 mx-auto max-w-[960px] text-center">
          <p className="text-[26px] leading-[1.3] font-medium tracking-[-0.02em] text-[#E8E6F4] sm:text-[34px] md:text-[42px] lg:text-[48px]">
            {words.map((word, index) => {
              let opacity = reducedMotion ? 1 : 0.16;
              const targetProgress = index / words.length;

              if (!reducedMotion && scrollProgress >= targetProgress) {
                const local = Math.min(
                  1,
                  Math.max(0, (scrollProgress - targetProgress) * (words.length / 2.2))
                );
                opacity = 0.16 + 0.84 * local;
              }

              const isGalaxyHighlight = HIGHLIGHT_INDEXES.has(index);

              return (
                <span
                  key={`${word}-${index}`}
                  className={`inline-block mx-[0.15em] transition-opacity duration-150 ${
                    isGalaxyHighlight && opacity > 0.65 ? "galaxy-gradient-text" : ""
                  }`}
                  style={{ opacity }}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
