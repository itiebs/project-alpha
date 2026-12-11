"use client";

import { useEffect, useRef, useState } from "react";

interface Gallery3DSectionProps {
  onOpenRegister: () => void;
}

interface GalleryPhoto {
  src: string;
  alt: string;
  x: number; // % from center
  y: number; // % from center
  zBase: number; // initial z offset (negative = deeper)
  width: number;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: "/gallery/01.jpg", alt: "GP Square concrete atrium at night", x: -38, y: -26, zBase: -480, width: 220 },
  { src: "/gallery/02.jpg", alt: "Smartphone scanning metallic checkpoint QR", x: 37, y: -28, zBase: -420, width: 230 },
  { src: "/gallery/03.jpg", alt: "University library corridor in low gallery light", x: -42, y: 8, zBase: -320, width: 240 },
  { src: "/gallery/04.jpg", alt: "Biomedical engineering optical hardware on dark marble", x: 40, y: 12, zBase: -360, width: 225 },
  { src: "/gallery/05.jpg", alt: "Dark tiered lecture hall seating", x: -34, y: 31, zBase: -540, width: 215 },
  { src: "/gallery/06.jpg", alt: "Night campus walkway shadows", x: 35, y: 32, zBase: -510, width: 215 },
  { src: "/gallery/02.jpg", alt: "In-app QR scan detail", x: -24, y: -34, zBase: -680, width: 185 },
  { src: "/gallery/04.jpg", alt: "EMBS sensor detail", x: 24, y: -33, zBase: -640, width: 185 },
  { src: "/gallery/06.jpg", alt: "Parallel route campus path", x: -26, y: 26, zBase: -720, width: 190 },
  { src: "/gallery/01.jpg", alt: "Atrium plaza checkpoint zone", x: 25, y: 25, zBase: -690, width: 190 },
];

export default function Gallery3DSection({ onOpenRegister }: Gallery3DSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const p = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      setProgress(p);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const effectiveP = reducedMotion ? 0.15 : progress;
  // Sweep smoothly from -22 deg to +158 deg, keeping slight tilt and accelerating smoothly past 90 deg
  const cardAngle = -22 + effectiveP * 180;
  const sheenPos = 20 + effectiveP * 60;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative min-h-[145vh] w-full bg-[#08080A]"
      aria-label="3D Checkpoint Gallery"
    >
      <div className="sticky top-0 flex h-dvh w-full items-center justify-center overflow-hidden pt-16 sm:pt-20">
        {/* Overhead gallery spotlight ambient radial */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 48% at 50% 42%, rgba(225, 229, 229, 0.08) 0%, rgba(8, 8, 10, 0) 72%)",
          }}
        />

        {/* Mobile subtle gallery backdrop grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-2 gap-3 p-4 opacity-25 md:hidden"
        >
          {GALLERY_PHOTOS.slice(0, 4).map((photo, idx) => (
            <div key={`mob-${idx}`} className="overflow-hidden rounded-[4px] border border-[#E1E5E5]/10">
              <img
                src={photo.src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover brightness-[0.65] grayscale"
              />
            </div>
          ))}
        </div>

        {/* 3D Floating Moody Monochrome Photo Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
          style={{ perspective: "1000px", perspectiveOrigin: "50% 50%" }}
        >
          {GALLERY_PHOTOS.map((photo, idx) => {
            const z = photo.zBase + effectiveP * 440;
            const opacity = Math.max(0.08, Math.min(0.62, 0.56 - Math.abs(z + 180) / 920));
            return (
              <div
                key={`${photo.src}-${idx}`}
                className="absolute overflow-hidden rounded-[4px] border border-[#E1E5E5]/12 bg-[#0D1013] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                style={{
                  width: `${photo.width}px`,
                  aspectRatio: "3 / 2",
                  transform: `translate3d(${photo.x}vw, ${photo.y}vh, ${z.toFixed(1)}px)`,
                  opacity,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-[0.72] contrast-[1.08] grayscale"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "radial-gradient(circle at 50% 45%, transparent 35%, rgba(8,8,10,0.68) 100%)",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Center Spinning Brushed-Silver Metal Pass + Headline */}
        <div className="relative z-20 mx-auto flex max-w-[920px] flex-col items-center px-5 text-center md:px-8">
          {/* 3D Brushed-Silver Team Pass */}
          <div style={{ perspective: "1100px" }} className="mb-7 sm:mb-10">
            <div
              className="relative h-[176px] w-[280px] sm:h-[222px] sm:w-[352px]"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${cardAngle.toFixed(2)}deg) rotateX(8deg) rotateZ(-2deg)`,
              }}
            >
              {/* Front Face: Brushed Silver Pass */}
              <div
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/45 p-6 text-left shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
                style={{
                  backfaceVisibility: "hidden",
                  background: `linear-gradient(125deg, #8B9297 0%, #D9DEE0 ${sheenPos - 14}%, #FFFFFF ${sheenPos}%, #B8BFC3 ${sheenPos + 16}%, #767D82 100%)`,
                }}
              >
                {/* Micro brushed steel horizontal grain overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(255,255,255,0.22) 0px, rgba(0,0,0,0.18) 1px, transparent 2px)",
                  }}
                />

                {/* Top row: Engraved Emblem + Wordmark + Contactless Arcs */}
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <svg width="26" height="26" viewBox="0 0 36 36" fill="none">
                      <circle cx="18" cy="18" r="16" stroke="#181C20" strokeWidth="1.2" />
                      <path d="M11.5 24L18 10L24.5 24H21.4L18 16.4L14.6 24H11.5Z" fill="#181C20" />
                    </svg>
                    <span className="font-wordmark text-[17px] tracking-[0.06em] text-[#14171A]">
                      PROJECT ALPHA
                    </span>
                  </div>

                  {/* Minimalist geometric contactless mark */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1C2227" strokeWidth="1.6">
                    <path d="M8.5 16.5C10.5 14 10.5 10 8.5 7.5" strokeLinecap="round" />
                    <path d="M12 18.5C15 15 15 9 12 5.5" strokeLinecap="round" />
                    <path d="M15.5 20.5C19.5 16 19.5 8 15.5 3.5" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Middle: Brushed Metallic Chip + Engraved Pass Label */}
                <div className="relative flex items-center justify-between">
                  <div className="h-9 w-12 rounded-[6px] border border-[#1C2227]/35 bg-gradient-to-br from-[#F4F6F7] via-[#B4BCC0] to-[#7D858B] p-1.5">
                    <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-0.5 opacity-45">
                      <span className="border border-[#1C2227]" />
                      <span className="border border-[#1C2227]" />
                      <span className="border border-[#1C2227]" />
                      <span className="border border-[#1C2227]" />
                      <span className="border border-[#1C2227]" />
                      <span className="border border-[#1C2227]" />
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] tracking-[0.12em] text-[#20272C]/75 uppercase">
                      Official Team Pass
                    </div>
                    <div className="tabular-nums text-[13px] font-medium tracking-[0.06em] text-[#111518]">
                      GP SQUARE · SPENCER
                    </div>
                  </div>
                </div>

                {/* Bottom edge */}
                <div className="relative flex items-center justify-between text-[11px] tracking-[0.08em] text-[#1C2227]/80 uppercase">
                  <span>IEEE EMBS IIT</span>
                  <span className="tabular-nums">10+ CHECKPOINTS</span>
                </div>
              </div>

              {/* Back Face: Matte Obsidian Verification Back (visible as it turns ~180 deg) */}
              <div
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#E1E5E5]/25 p-6 text-left shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  background: `linear-gradient(125deg, #0D1013 0%, #20272C ${sheenPos}%, #090B0D 100%)`,
                }}
              >
                <div className="h-9 w-full -mx-6 bg-[#040406] px-6" />
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[12px] tracking-[0.06em] text-[#838A8F] uppercase">
                      Server-Locked Verification
                    </div>
                    <div className="mt-1 text-[15px] text-[#E1E5E5]">
                      projectalpha.embs.iit.lk
                    </div>
                  </div>
                  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" className="text-[#E1E5E5]/85">
                    <rect x="2" y="2" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="15" y="2" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="2" y="15" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M11 4H13V8H11V4ZM10 11H15V14H10V11ZM16 14H21V21H16V14Z" fill="currentColor" />
                  </svg>
                </div>
                <div className="text-[12px] text-[#838A8F]">
                  In-App Scanner Only · Points Minus Minutes
                </div>
              </div>
            </div>
          </div>

          <h2 className="sub-display-headline max-w-[780px]">
            THE PASS IS ONLY THE BEGINNING
          </h2>
          <p className="body-copy mt-4 max-w-[54ch]">
            Ten physical checkpoints, HTML-comment digital twists, and a live finish back at GP Square.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#E1E5E5] px-6 text-[16px] font-medium text-[#080808] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white"
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
