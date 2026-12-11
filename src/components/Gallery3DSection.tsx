"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedWords from "@/components/AnimatedText";

interface Gallery3DSectionProps {
  onOpenRegister: () => void;
}

interface GalleryPhoto {
  src: string;
  alt: string;
  x: number;
  y: number;
  zBase: number;
  width: number;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: "/gallery/01.jpg", alt: "Campus atrium at night", x: -38, y: -26, zBase: -480, width: 220 },
  { src: "/gallery/02.jpg", alt: "Smartphone scanning metallic QR checkpoint", x: 37, y: -28, zBase: -420, width: 230 },
  { src: "/gallery/03.jpg", alt: "Quiet library corridor under gallery light", x: -42, y: 8, zBase: -320, width: 240 },
  { src: "/gallery/04.jpg", alt: "Biomedical engineering optical hardware", x: 40, y: 12, zBase: -360, width: 225 },
  { src: "/gallery/05.jpg", alt: "Dark tiered lecture seating", x: -34, y: 31, zBase: -540, width: 215 },
  { src: "/gallery/06.jpg", alt: "Night campus walkway shadows", x: 35, y: 32, zBase: -510, width: 215 },
  { src: "/gallery/02.jpg", alt: "QR verification plaque", x: -24, y: -34, zBase: -680, width: 185 },
  { src: "/gallery/04.jpg", alt: "EMBS precision sensor", x: 24, y: -33, zBase: -640, width: 185 },
  { src: "/gallery/06.jpg", alt: "Night trail silhouette", x: -26, y: 26, zBase: -720, width: 190 },
  { src: "/gallery/01.jpg", alt: "Architectural shadows at night", x: 25, y: 25, zBase: -690, width: 190 },
];

function CardQrSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Project Alpha Pass QR Code"
    >
      <rect x="1" y="1" width="7" height="7" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3.2" y="3.2" width="2.6" height="2.6" fill="currentColor" />
      <rect x="17" y="1" width="7" height="7" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
      <rect x="19.2" y="3.2" width="2.6" height="2.6" fill="currentColor" />
      <rect x="1" y="17" width="7" height="7" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3.2" y="19.2" width="2.6" height="2.6" fill="currentColor" />
      <path
        d="M10 2H12V5H10V2ZM13 2H15V4H13V2ZM10 7H14V9H10V7ZM10 11H12V15H10V11ZM14 10H17V13H14V10ZM19 10H21V14H19V10ZM22 11H24V15H22V11ZM2 10H5V12H2V10ZM6 10H8V14H6V10ZM2 13H5V15H2V13ZM13 15H16V18H13V15ZM10 18H12V23H10V18ZM14 20H17V24H14V20ZM18 16H21V19H18V16ZM22 17H24V21H22V17ZM19 21H24V24H19V21Z"
        fill="currentColor"
      />
    </svg>
  );
}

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
  const cardAngle = -20 + effectiveP * 180;
  const sheenPos = 18 + effectiveP * 64;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative min-h-[145vh] w-full bg-[#04030A]"
      aria-label="3D Checkpoint Gallery"
    >
      <div className="sticky top-0 flex h-dvh w-full items-center justify-center overflow-hidden pt-16 sm:pt-20">
        {/* Cosmic Galaxy Spotlight Ambient Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 54% at 50% 42%, rgba(164, 77, 255, 0.24) 0%, rgba(238, 46, 152, 0.14) 38%, rgba(58, 232, 255, 0.06) 62%, rgba(4, 3, 10, 0) 78%)",
          }}
        />

        {/* Mobile subtle gallery backdrop grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-2 gap-3 p-4 opacity-25 md:hidden"
        >
          {GALLERY_PHOTOS.slice(0, 4).map((photo, idx) => (
            <div key={`mob-${idx}`} className="overflow-hidden rounded-[4px] border border-[#A44DFF]/25">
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
            const opacity = Math.max(0.1, Math.min(0.68, 0.6 - Math.abs(z + 180) / 920));
            return (
              <div
                key={`${photo.src}-${idx}`}
                className="absolute overflow-hidden rounded-[4px] border border-[#A44DFF]/25 bg-[#090616] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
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
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(164,77,255,0.12) 20%, rgba(4,3,10,0.72) 100%)",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Center Spinning Project Alpha Pass (with logo.png + QR Code) + Headline */}
        <div className="relative z-20 mx-auto flex max-w-[920px] flex-col items-center px-5 text-center md:px-8">
          <div style={{ perspective: "1100px" }} className="mb-7 sm:mb-9">
            <div
              className="relative h-[182px] w-[290px] sm:h-[224px] sm:w-[356px]"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${cardAngle.toFixed(2)}deg) rotateX(8deg) rotateZ(-2deg)`,
              }}
            >
              {/* Front Face: Brushed Cosmic Steel Pass with logo.png + QR Code */}
              <div
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#E8D8FF]/45 p-5 text-left shadow-[0_32px_90px_rgba(0,0,0,0.92),0_0_45px_rgba(164,77,255,0.28)] sm:p-6"
                style={{
                  backfaceVisibility: "hidden",
                  background: `linear-gradient(125deg, #100B22 0%, #241942 ${Math.max(10, sheenPos - 18)}%, #4B2B7F ${sheenPos}%, #1A1330 ${Math.min(95, sheenPos + 18)}%, #090614 100%)`,
                }}
              >
                {/* Galaxy Iridescent Micro Brushed Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35 mix-blend-screen"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 60% at 80% 15%, rgba(58,232,255,0.26) 0%, rgba(238,46,152,0.22) 45%, transparent 75%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(255,255,255,0.24) 0px, rgba(0,0,0,0.2) 1px, transparent 2px)",
                  }}
                />

                {/* Top row: Official logo.png + Contactless waves */}
                <div className="relative flex items-center justify-between gap-3">
                  <img
                    src="/logo.png"
                    alt="PROJECT ALPHA"
                    className="h-7 w-auto object-contain drop-shadow-[0_0_10px_rgba(164,77,255,0.65)] sm:h-8"
                  />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8E6F4" strokeWidth="1.6">
                    <path d="M8.5 16.5C10.5 14 10.5 10 8.5 7.5" strokeLinecap="round" />
                    <path d="M12 18.5C15 15 15 9 12 5.5" strokeLinecap="round" />
                    <path d="M15.5 20.5C19.5 16 19.5 8 15.5 3.5" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Middle: Brushed Metallic Chip + Scannable QR Code */}
                <div className="relative flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="h-8 w-11 rounded-[6px] border border-white/30 bg-gradient-to-br from-[#F4F6F7] via-[#B4BCC0] to-[#6E678A] p-1.5 sm:h-9 sm:w-12">
                      <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-0.5 opacity-45">
                        <span className="border border-[#141024]" />
                        <span className="border border-[#141024]" />
                        <span className="border border-[#141024]" />
                        <span className="border border-[#141024]" />
                        <span className="border border-[#141024]" />
                        <span className="border border-[#141024]" />
                      </div>
                    </div>
                    <div className="text-[11px] tracking-[0.12em] text-[#3AE8FF] uppercase">
                      Coming Soon
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/25 bg-[#04030A]/80 p-2 shadow-[0_0_20px_rgba(58,232,255,0.22)]">
                    <CardQrSvg className="h-14 w-14 text-[#E8E6F4] sm:h-16 sm:w-16" />
                  </div>
                </div>

                {/* Bottom edge */}
                <div className="relative flex items-center justify-between text-[11px] tracking-[0.08em] text-[#C4BED6] uppercase">
                  <span>IEEE EMBS IIT</span>
                  <span className="tabular-nums text-[#FFB65C]">PASS #ALPHA-01</span>
                </div>
              </div>

              {/* Back Face: Galaxy Obsidian Verification Back with logo.png + QR Code */}
              <div
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#EE2E98]/40 p-5 text-left shadow-[0_32px_90px_rgba(0,0,0,0.92),0_0_45px_rgba(238,46,152,0.25)] sm:p-6"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  background: `linear-gradient(125deg, #070512 0%, #1F1238 ${sheenPos}%, #090614 100%)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <img
                    src="/logo.png"
                    alt="PROJECT ALPHA"
                    className="h-6 w-auto object-contain opacity-90"
                  />
                  <span className="text-[11px] tracking-[0.1em] text-[#EE2E98] uppercase">
                    Alpha Trail
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] tracking-[0.08em] text-[#8E88A6] uppercase">
                      In-App Verification
                    </div>
                    <div className="mt-1 text-[14px] text-[#E8E6F4]">
                      Dates &amp; Clues Revealing Soon
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#EE2E98]/40 bg-[#04030A] p-2">
                    <CardQrSvg className="h-14 w-14 text-[#FFFFFF]" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#C4BED6]">
                  <span>projectalpha.embs.iit.lk</span>
                  <span className="text-[#3AE8FF]">Scan to Unlock</span>
                </div>
              </div>
            </div>
          </div>

          <AnimatedWords
            as="h2"
            text="THE PASS IS ONLY THE BEGINNING"
            highlightWords={["ONLY", "BEGINNING"]}
            className="sub-display-headline max-w-[780px]"
          />
          <AnimatedWords
            as="p"
            text="Hidden QR checkpoints, cryptographic riddles, and a campus-wide mystery trail launching soon."
            highlightWords={["QR", "launching", "soon."]}
            className="body-copy mt-4 max-w-[56ch]"
          />
          <div className="mt-7">
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#E8E6F4] via-[#FFFFFF] to-[#DCD3FF] px-7 text-[16px] font-medium text-[#04030A] shadow-[0_0_30px_rgba(164,77,255,0.35)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
