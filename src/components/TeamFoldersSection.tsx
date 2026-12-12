"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedWords from "@/components/AnimatedText";
import {
  FrostedFolderLookbook,
  type FolderSheet,
} from "@/components/ui/frosted-folder-lookbook";

// Project EXCO Dossier (6 executive members: Chairperson, IEEE Secretary + Oversight, 2 Project Chairs, Co-Secretary, Treasurer)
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
    image: "/team/vinoshi.webp",
    alt: "Vinoshi Gunawardhana, Co-Secretary of IEEE EMBS IIT",
    code: "EXCO 05",
    title: "Vinoshi Gunawardhana",
    detail: "Co-Secretary",
  },
  {
    image: "/team/erani.webp",
    alt: "Erani Chamathsara, Treasurer of IEEE EMBS IIT",
    code: "EXCO 06",
    title: "Erani Chamathsara",
    detail: "Treasurer",
  },
];

// Vice Chairs & Core Committee Dossier (6 sheets: 2 Vice Chairs of Logistics + Core Committee Leads)
const VICE_CHAIRS_SHEETS: FolderSheet[] = [
  {
    image: "/team/pulsitha.webp",
    alt: "Pulsitha Thisan, Vice Chair of Logistics",
    code: "VICE 01",
    title: "Pulsitha Thisan",
    detail: "Vice Chair of Logistics",
  },
  {
    image: "/team/sahan.webp",
    alt: "Sahan Sampath Senadheera, Vice Chair of Logistics",
    code: "VICE 02",
    title: "Sahan Sampath Senadheera",
    detail: "Vice Chair of Logistics",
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
    alt: "Outreach and Delegate Lead",
    code: "COM 02",
    title: "Outreach & Delegates",
    detail: "Partnerships & Team Onboarding",
  },
  {
    image: "/team/slot-treasurer.webp",
    alt: "PR, Editorial and Media Lead",
    code: "COM 03",
    title: "PR & Visuals Lead",
    detail: "Editorial, Reels & Campaign",
  },
  {
    image: "/team/slot-vice-chair.webp",
    alt: "Design and Route Architect Lead",
    code: "COM 04",
    title: "Design & Route Lead",
    detail: "Clues, Riddles & Brand Systems",
  },
];

export default function TeamFoldersSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [excoOpen, setExcoOpen] = useState(false);
  const [viceOpen, setViceOpen] = useState(false);
  const hasAutoOpenedRef = useRef(false);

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
        <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-[#C4BED6]">
          Project EXCO leadership alongside the Vice Chairs of Logistics and Core Committee orchestrating Project Alpha across IIT. Click outside the cards or use Close Book to fold either dossier.
        </p>
      </div>

      {/* Side-by-side bigger cosmic books with smaller fanned cards + Close Book button */}
      <div className="mx-auto mt-8 grid w-full max-w-[1640px] grid-cols-1 gap-4 px-2 sm:px-6 lg:grid-cols-2 lg:gap-6">
        <FrostedFolderLookbook
          title="EXCO"
          subtitle="Project EXCO & Chairs"
          line="IEEE EMBS of IIT · 2027"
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
          height="clamp(660px, 86svh, 820px)"
        />

        <FrostedFolderLookbook
          title="VICE CHAIRS"
          subtitle="Logistics & Committee"
          line="Project Alpha · Operations"
          footer="Operations Leads"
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
          height="clamp(660px, 86svh, 820px)"
        />
      </div>
    </section>
  );
}
