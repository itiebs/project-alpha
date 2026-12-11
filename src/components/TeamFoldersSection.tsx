"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedWords from "@/components/AnimatedText";
import {
  FrostedFolderLookbook,
  type FolderSheet,
} from "@/components/ui/frosted-folder-lookbook";

const EXCO_SHEETS: FolderSheet[] = [
  {
    image: "/team/nemika.webp",
    alt: "Nemika Aluthgedara, Chairperson of IEEE EMBS of IIT",
    code: "EXCO 01",
    title: "Nemika Aluthgedara",
    detail: "Chairperson · IEEE EMBS of IIT",
  },
  {
    image: "/team/amodh.webp",
    alt: "Amodh Gunawardana, Secretary of IEEE EMBS IIT and Project Oversight",
    code: "EXCO 02",
    title: "Amodh Gunawardana",
    detail: "Secretary · Project Oversight",
  },
  {
    image: "/team/slot-vice-chair.webp",
    alt: "Vice Chairperson, IEEE EMBS of IIT",
    code: "EXCO 03",
    title: "Vice Chairperson",
    detail: "Executive Committee · IEEE EMBS IIT",
  },
  {
    image: "/team/slot-treasurer.webp",
    alt: "Treasurer, IEEE EMBS of IIT",
    code: "EXCO 04",
    title: "Treasurer",
    detail: "Executive Committee · IEEE EMBS IIT",
  },
];

const VICE_CHAIRS_SHEETS: FolderSheet[] = [
  {
    image: "/team/naduni.webp",
    alt: "Naduni Samarawickrama, Project Co-Chairperson of Project Alpha",
    code: "CHAIR 01",
    title: "Naduni Samarawickrama",
    detail: "Project Co-Chairperson · Project Alpha",
  },
  {
    image: "/team/nethum.webp",
    alt: "Nethum Liyanage, Project Co-Chairperson of Project Alpha",
    code: "CHAIR 02",
    title: "Nethum Liyanage",
    detail: "Project Co-Chairperson · Project Alpha",
  },
  {
    image: "/team/slot-asst-sec.webp",
    alt: "Assistant Secretary, IEEE EMBS of IIT",
    code: "EXCO 05",
    title: "Assistant Secretary",
    detail: "Executive Committee · IEEE EMBS IIT",
  },
  {
    image: "/team/slot-oc.webp",
    alt: "Project Alpha Organizing Committee",
    code: "CORE · 08",
    title: "Organizing Committee",
    detail: "8 Core Leads · Logistics, Tech & PR",
  },
];

const COMMITTEE_UNITS = [
  "Logistics Lead",
  "Technical & QR Systems",
  "Outreach & Partnerships",
  "Delegate Onboarding",
  "PR & Editorial",
  "Visuals & Media",
  "Design & Print",
  "Route Architect",
];

export default function TeamFoldersSection() {
  const excoStageRef = useRef<HTMLDivElement | null>(null);
  const [excoOpen, setExcoOpen] = useState(false);
  const [viceOpen, setViceOpen] = useState(false);
  const hasAutoOpenedRef = useRef(false);

  // Smoothly pop open the EXCO dossier once when the section scrolls into view
  useEffect(() => {
    const el = excoStageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      hasAutoOpenedRef.current = true;
      setExcoOpen(true);
      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoOpenedRef.current) {
          hasAutoOpenedRef.current = true;
          timer = setTimeout(() => {
            setExcoOpen(true);
          }, 260);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <section
      id="team"
      className="relative z-10 mx-auto max-w-[1320px] border-t border-[#A44DFF]/20 px-4 py-20 sm:px-6 md:px-8 md:py-28"
      aria-label="The Organizing Team"
    >
      {/* Header Row */}
      <div className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#A44DFF]/30 bg-[#120D24]/80 px-3.5 py-1 text-[11px] font-medium tracking-[0.14em] text-[#C4BED6] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EE2E98] shadow-[0_0_8px_#EE2E98]" />
            7 EXCO · 8 Committee Leads
          </span>
          <AnimatedWords
            as="h2"
            text="THE ORGANIZING TEAM"
            highlightWords={["ORGANIZING", "TEAM"]}
            className="sub-display-headline mt-4"
          />
        </div>

        <p className="max-w-[44ch] text-[15px] leading-relaxed text-[#C4BED6]">
          Two frosted mission dossiers house the IEEE EMBS Executive Board and Project Alpha&apos;s Co-Chairs. Click either folder to unclip the cover and inspect the roster.
        </p>
      </div>

      {/* Stacked Cosmic Dossiers (Full width stage prevents cover/sheet clipping when unfolded) */}
      <div className="space-y-8">
        {/* Dossier 01 — EXCO (auto-pops open when scrolled into view) */}
        <div
          ref={excoStageRef}
          className="overflow-hidden rounded-[22px] border border-[#A44DFF]/30 bg-[#070412] shadow-[0_24px_80px_rgba(164,77,255,0.14)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A44DFF]/20 bg-[#0B0718]/90 px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#A44DFF]/20 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.12em] text-[#D8B4FF] uppercase">
                Dossier 01
              </span>
              <span className="text-[14px] font-medium text-[#FFFFFF]">
                Executive Committee (EXCO)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setExcoOpen((prev) => !prev)}
              className="cursor-pointer rounded-full border border-[#A44DFF]/35 bg-[#140E29] px-3.5 py-1 text-[12px] font-medium text-[#E8E6F4] transition-colors hover:border-[#EE2E98]/65 hover:text-white"
            >
              {excoOpen ? "Fold Dossier" : "Pop Open"}
            </button>
          </div>

          <FrostedFolderLookbook
            title="EXCO // 01"
            subtitle="IEEE EMBS Student Branch · IIT"
            line="Executive Committee · 2026 / 27"
            footer="Authorized Governance"
            wordmark="EMBS"
            sheets={EXCO_SHEETS}
            openLabel="Open EXCO Dossier"
            closeLabel="Close EXCO Dossier"
            tint="#A44DFF"
            paper="#F4F1FA"
            background="#04030A"
            open={excoOpen}
            onOpenChange={setExcoOpen}
            height="min(74svh, 580px)"
          />
        </div>

        {/* Dossier 02 — Vice Chairs & Project Co-Chairs */}
        <div className="overflow-hidden rounded-[22px] border border-[#3AE8FF]/25 bg-[#070412] shadow-[0_24px_80px_rgba(58,232,255,0.10)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3AE8FF]/20 bg-[#0B0718]/90 px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#3AE8FF]/18 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.12em] text-[#3AE8FF] uppercase">
                Dossier 02
              </span>
              <span className="text-[14px] font-medium text-[#FFFFFF]">
                Vice Chairs &amp; Project Co-Chairs
              </span>
            </div>
            <button
              type="button"
              onClick={() => setViceOpen((prev) => !prev)}
              className="cursor-pointer rounded-full border border-[#3AE8FF]/35 bg-[#0C1428] px-3.5 py-1 text-[12px] font-medium text-[#E8E6F4] transition-colors hover:border-[#3AE8FF]/70 hover:text-white"
            >
              {viceOpen ? "Fold Dossier" : "Pop Open"}
            </button>
          </div>

          <FrostedFolderLookbook
            title="VICE CHAIRS"
            subtitle="Project Co-Chairs & Leads"
            line="Project Alpha · 2027"
            footer="Committee Dossier · 02"
            wordmark="ALPHA"
            sheets={VICE_CHAIRS_SHEETS}
            openLabel="Open Vice Chairs Dossier"
            closeLabel="Close Vice Chairs Dossier"
            tint="#3AE8FF"
            paper="#F4F1FA"
            background="#04030A"
            open={viceOpen}
            onOpenChange={setViceOpen}
            height="min(74svh, 580px)"
          />
        </div>
      </div>

      {/* 8 Normal Organizing Committee Units Strip */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#A44DFF]/20 bg-[#0B0718]/75 px-5 py-4">
        <span className="text-[12px] font-medium tracking-[0.14em] text-[#C4BED6] uppercase">
          Core Organizing Committee (8)
        </span>
        <div className="flex flex-wrap gap-2">
          {COMMITTEE_UNITS.map((unit) => (
            <span
              key={unit}
              className="rounded-full border border-[#A44DFF]/20 bg-[#140E29]/80 px-3 py-1 text-[12px] text-[#E8E6F4]"
            >
              {unit}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
