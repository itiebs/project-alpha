"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedWords from "@/components/AnimatedText";
import {
  FrostedFolderLookbook,
  type FolderSheet,
} from "@/components/ui/frosted-folder-lookbook";

// Project EXCO Dossier (7 cards: Chairperson, Secretary + Oversight, 2 Project Chairs, 2 Secretaries, Treasurer)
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
    alt: "Amodh Gunawardana, IEEE EMBS Secretary and Project Oversight",
    code: "EXCO 02",
    title: "Amodh Gunawardana",
    detail: "IEEE Secretary & Project Oversight",
  },
  {
    image: "/team/naduni.webp",
    alt: "Naduni Samarawickrama, Project Chair of Project Alpha",
    code: "EXCO 03",
    title: "Naduni Samarawickrama",
    detail: "Project Chair · Project Alpha",
  },
  {
    image: "/team/nethum.webp",
    alt: "Nethum Liyanage, Project Chair of Project Alpha",
    code: "EXCO 04",
    title: "Nethum Liyanage",
    detail: "Project Chair · Project Alpha",
  },
  {
    image: "/team/slot-asst-sec.webp",
    alt: "Secretary I, IEEE EMBS Project Alpha",
    code: "EXCO 05",
    title: "Secretary I",
    detail: "Secretariat · IEEE EMBS IIT",
  },
  {
    image: "/team/slot-vice-chair.webp",
    alt: "Secretary II, IEEE EMBS Project Alpha",
    code: "EXCO 06",
    title: "Secretary II",
    detail: "Secretariat · Project Alpha",
  },
  {
    image: "/team/slot-treasurer.webp",
    alt: "Treasurer, IEEE EMBS of IIT",
    code: "EXCO 07",
    title: "Treasurer",
    detail: "Finance & Treasury · IEEE EMBS IIT",
  },
];

// Vice Chairs & Core Committee Dossier (6 cards: Vice Chair + Core Operations Leads)
const VICE_CHAIRS_SHEETS: FolderSheet[] = [
  {
    image: "/team/slot-vice-chair.webp",
    alt: "Vice Chairperson, IEEE EMBS of IIT",
    code: "VICE 01",
    title: "Vice Chairperson",
    detail: "IEEE EMBS Student Branch · IIT",
  },
  {
    image: "/team/slot-oc.webp",
    alt: "Technical and QR Systems Lead",
    code: "COM 01",
    title: "Technical & QR Lead",
    detail: "Scanner, Scoring & Web Systems",
  },
  {
    image: "/team/slot-asst-sec.webp",
    alt: "Logistics and Operations Lead",
    code: "COM 02",
    title: "Logistics Lead",
    detail: "GP Square & Spencer Ops",
  },
  {
    image: "/team/slot-treasurer.webp",
    alt: "Outreach and Delegate Lead",
    code: "COM 03",
    title: "Outreach & Delegates",
    detail: "Partnerships & Team Onboarding",
  },
  {
    image: "/team/slot-oc.webp",
    alt: "PR, Editorial and Media Lead",
    code: "COM 04",
    title: "PR & Visuals Lead",
    detail: "Editorial, Reels & Campaign",
  },
  {
    image: "/team/slot-vice-chair.webp",
    alt: "Design and Route Architect Lead",
    code: "COM 05",
    title: "Design & Route Lead",
    detail: "Clues, Riddles & Brand Systems",
  },
];

export default function TeamFoldersSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [excoOpen, setExcoOpen] = useState(false);
  const [viceOpen, setViceOpen] = useState(false);
  const hasAutoOpenedRef = useRef(false);

  // Automatically pop both side-by-side folders open as soon as #team scrolls into view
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
        <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#C4BED6]">
          Project EXCO governance alongside the Vice Chairs and Core Committee leads orchestrating Project Alpha across IIT.
        </p>
      </div>

      {/* Side-by-side open frosted dossiers directly in dark space (no binding box, no tab, no open button) */}
      <div className="mx-auto mt-10 grid w-full max-w-[1640px] grid-cols-1 gap-4 px-2 sm:px-6 lg:grid-cols-2 lg:gap-6">
        <FrostedFolderLookbook
          title="EXCO"
          subtitle="Project EXCO & Chairs"
          line="IEEE EMBS of IIT · 2027"
          footer="7 Executive Leads"
          wordmark="EMBS"
          sheets={EXCO_SHEETS}
          openLabel=""
          closeLabel=""
          showTab={false}
          tint="#A44DFF"
          paper="#F4F1FA"
          background="transparent"
          open={excoOpen}
          onOpenChange={setExcoOpen}
          height="clamp(660px, 84svh, 820px)"
        />

        <FrostedFolderLookbook
          title="VICE CHAIRS"
          subtitle="Vice Chairs & Committee"
          line="Project Alpha · Operations"
          footer="Committee Leads"
          wordmark="ALPHA"
          sheets={VICE_CHAIRS_SHEETS}
          openLabel=""
          closeLabel=""
          showTab={false}
          tint="#3AE8FF"
          paper="#F4F1FA"
          background="transparent"
          open={viceOpen}
          onOpenChange={setViceOpen}
          height="clamp(660px, 84svh, 820px)"
        />
      </div>
    </section>
  );
}
