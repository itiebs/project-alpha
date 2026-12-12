"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import AnimatedWords from "@/components/AnimatedText";
import {
  FrostedFolderLookbook,
  type FolderSheet,
} from "@/components/ui/frosted-folder-lookbook";

// EXCO Dossier: IEEE EMBS Chapter EXCO (Nemika & Amodh) + Project Alpha Chairs, Co-Secretary & Treasurer
const EXCO_SHEETS: FolderSheet[] = [
  {
    image: "/team/nemika.webp",
    alt: "Nemika Aluthgedara, Chapter Chairperson of IEEE EMBS of IIT",
    code: "IEEE EXCO",
    title: "Nemika Aluthgedara",
    detail: "Chapter Chairperson · IEEE EMBS",
  },
  {
    image: "/team/amodh.webp",
    alt: "Amodh Gunawardana, Secretary and Project Oversight of IEEE EMBS",
    code: "IEEE EXCO",
    title: "Amodh Gunawardana",
    detail: "Secretary & Project Oversight · IEEE EMBS",
  },
  {
    image: "/team/naduni.webp",
    alt: "Naduni Samarawickrama, Project Chair of Project Alpha",
    code: "PROJECT",
    title: "Naduni Samarawickrama",
    detail: "Project Chair · Project Alpha",
  },
  {
    image: "/team/nethum.webp",
    alt: "Nethum Liyanage, Project Chair of Project Alpha",
    code: "PROJECT",
    title: "Nethum Liyanage",
    detail: "Project Chair · Project Alpha",
  },
  {
    image: "/team/vinoshi.webp",
    alt: "Vinoshi Gunawardhana, Project Co-Secretary of Project Alpha",
    code: "PROJECT",
    title: "Vinoshi Gunawardhana",
    detail: "Project Co-Secretary · Project Alpha",
  },
  {
    image: "/team/erani.webp",
    alt: "Erani Chamathsara, Project Treasurer of Project Alpha",
    code: "PROJECT",
    title: "Erani Chamathsara",
    detail: "Project Treasurer · Project Alpha",
  },
];

// Project Vice Chairpersons Dossier
const VICE_CHAIRS_SHEETS: FolderSheet[] = [
  {
    image: "/team/pulsitha.webp",
    alt: "Pulsitha Thisan, Project Vice Chair of Logistics",
    code: "PROJECT",
    title: "Pulsitha Thisan",
    detail: "Project Vice Chair of Logistics",
  },
  {
    image: "/team/sahan.webp",
    alt: "Sahan Sampath Senadheera, Project Vice Chair of Logistics",
    code: "PROJECT",
    title: "Sahan Sampath Senadheera",
    detail: "Project Vice Chair of Logistics",
  },
  {
    image: "/team/slot-oc.webp",
    alt: "Vice Chairperson for Technical, Project Alpha",
    code: "PROJECT",
    title: "Vice Chairperson for Technical",
    detail: "Project Vice Chair for Technical",
  },
];

const ALL_SHEETS = [...EXCO_SHEETS, ...VICE_CHAIRS_SHEETS];

export default function TeamFoldersSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [excoOpen, setExcoOpen] = useState(false);
  const [viceOpen, setViceOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const hasAutoOpenedRef = useRef(false);

  const openViewer = useCallback((index: number) => {
    setActiveIndex(index);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setModalVisible(true);
      });
    });
  }, []);

  const closeViewer = useCallback(() => {
    setModalVisible(false);
    setTimeout(() => {
      setActiveIndex(null);
    }, 260);
  }, []);

  // Automatically pop both side-by-side books open as soon as #team scrolls into view
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      hasAutoOpenedRef.current = true;
      setExcoOpen(true);
      setViceOpen(true);
      return;
    }

    let timerA: ReturnType<typeof setTimeout> | null = null;
    let timerB: ReturnType<typeof setTimeout> | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoOpenedRef.current) {
          hasAutoOpenedRef.current = true;
          timerA = setTimeout(() => setExcoOpen(true), 180);
          timerB = setTimeout(() => setViceOpen(true), 360);
          io.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (timerA) clearTimeout(timerA);
      if (timerB) clearTimeout(timerB);
    };
  }, []);

  // Keyboard navigation inside image spotlight modal
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowRight") setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % ALL_SHEETS.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + ALL_SHEETS.length) % ALL_SHEETS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, closeViewer]);

  const activeSheet = activeIndex !== null ? ALL_SHEETS[activeIndex] : null;

  return (
    <section
      id="team"
      ref={stageRef}
      className="relative z-10 w-full border-t border-[#A44DFF]/20 py-20 md:py-28"
      aria-label="The Organizing Team"
    >
      {/* Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <AnimatedWords
          as="h2"
          text="THE ORGANIZING TEAM"
          highlightWords={["ORGANIZING", "TEAM"]}
          className="sub-display-headline"
        />
        <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#C4BED6]">
          IEEE EMBS chapter oversight alongside Project Alpha&apos;s chairs, secretariat, treasury, and vice chairpersons. Click any portrait to inspect it up close, or click outside to fold the book.
        </p>
      </div>

      {/* Side-by-side cosmic dossiers */}
      <div className="mx-auto mt-8 grid w-full max-w-[1640px] grid-cols-1 gap-4 px-2 sm:px-6 lg:grid-cols-2 lg:gap-6">
        <FrostedFolderLookbook
          title="EXCO"
          subtitle="EMBS EXCO & Project Leads"
          line="IEEE EMBS of IIT · Project Alpha"
          footer="Executive Board"
          wordmark="EMBS"
          sheets={EXCO_SHEETS}
          openLabel="Open Book"
          closeLabel="Close Book"
          showTab={false}
          tint="#A44DFF"
          paper="#F4F1FA"
          background="transparent"
          open={excoOpen}
          onOpenChange={setExcoOpen}
          onSelectSheet={(_, idx) => openViewer(idx)}
          height="clamp(660px, 86svh, 820px)"
        />

        <FrostedFolderLookbook
          title="VICE CHAIRS"
          subtitle="Project Vice Chairpersons"
          line="Project Alpha · 2027"
          footer="Project Leadership"
          wordmark="ALPHA"
          sheets={VICE_CHAIRS_SHEETS}
          openLabel="Open Book"
          closeLabel="Close Book"
          showTab={false}
          tint="#3AE8FF"
          paper="#F4F1FA"
          background="transparent"
          open={viceOpen}
          onOpenChange={setViceOpen}
          onSelectSheet={(_, idx) => openViewer(EXCO_SHEETS.length + idx)}
          height="clamp(660px, 86svh, 820px)"
        />
      </div>

      {/* Animated Portrait Spotlight Lightbox when clicking a card */}
      {activeSheet && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSheet.title} portrait preview`}
          onClick={closeViewer}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#04030A]/85 p-4 backdrop-blur-lg transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-6 ${
            modalVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#A44DFF]/35 bg-[#090616] p-4 shadow-[0_32px_100px_rgba(0,0,0,0.9),0_0_60px_rgba(164,77,255,0.22)] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-5 ${
              modalVisible ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-90 opacity-0"
            }`}
          >
            {/* Close & Counter Row */}
            <div className="mb-3 flex items-center justify-between">
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase ${
                  activeSheet.code === "IEEE EXCO"
                    ? "border border-[#EE2E98]/40 bg-[#EE2E98]/15 text-[#FFB65C]"
                    : "border border-[#3AE8FF]/35 bg-[#3AE8FF]/12 text-[#3AE8FF]"
                }`}
              >
                {activeSheet.code ?? "PROJECT"}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[12px] tabular-nums text-[#8E88A6]">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(ALL_SHEETS.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={closeViewer}
                  aria-label="Close portrait view"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#A44DFF]/30 bg-[#141024] text-[#C4BED6] transition-colors hover:border-[#EE2E98]/60 hover:text-white"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Full Crisp Portrait */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#04030A]">
              <img
                src={activeSheet.image}
                alt={activeSheet.alt ?? activeSheet.title}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#04030A]/85 via-[#04030A]/25 to-transparent"
              />
            </div>

            {/* Name + Position + Prev/Next Controls */}
            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.01em] text-white sm:text-[22px]">
                  {activeSheet.title}
                </h3>
                {activeSheet.detail && (
                  <p className="mt-1 text-[14px] text-[#C4BED6]">{activeSheet.detail}</p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous member"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? 0 : (prev - 1 + ALL_SHEETS.length) % ALL_SHEETS.length
                    )
                  }
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#A44DFF]/30 bg-[#140E29] text-[15px] text-[#E8E6F4] transition-colors hover:border-[#3AE8FF] hover:text-white"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  aria-label="Next member"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % ALL_SHEETS.length))
                  }
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#A44DFF]/30 bg-[#140E29] text-[15px] text-[#E8E6F4] transition-colors hover:border-[#3AE8FF] hover:text-white"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
