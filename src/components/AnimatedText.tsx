"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedWordsProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  as?: "h2" | "h3" | "p";
}

export default function AnimatedWords({
  text,
  highlightWords = [],
  className = "",
  as: Tag = "h2",
}: AnimatedWordsProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  const highlights = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9']/g, "").toLowerCase();
        const isHighlight = highlights.has(clean);
        return (
          <span
            key={`${word}-${idx}`}
            className={`inline-block mr-[0.26em] last:mr-0 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              visible ? "translate-y-0 opacity-100 blur-0" : "translate-y-6 opacity-0 blur-[4px]"
            } ${isHighlight ? "galaxy-gradient-text" : ""}`}
            style={{
              transitionDelay: `${Math.min(idx * 45, 420)}ms`,
            }}
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}
