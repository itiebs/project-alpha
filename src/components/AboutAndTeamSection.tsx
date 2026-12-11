"use client";

import dynamic from "next/dynamic";
import AnimatedWords from "@/components/AnimatedText";
import { TEAM_ROSTER } from "@/data/team";

const HangingGlassGallery = dynamic(
  () => import("@/components/HangingGlassGallery"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[680px] w-full items-center justify-center bg-[#04030A] text-[14px] text-[#8E88A6]">
        Loading 3D Team Gallery...
      </div>
    ),
  }
);

interface AboutAndTeamSectionProps {
  onOpenRegister: () => void;
}

export default function AboutAndTeamSection({ onOpenRegister }: AboutAndTeamSectionProps) {
  return (
    <div className="relative w-full overflow-hidden bg-[#04030A]">
      {/* Cosmic Aurora Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-32 h-[520px] w-[520px] rounded-full bg-[#A44DFF]/15"
        style={{ filter: "blur(120px)" }}
      />

      {/* About IEEE EMBS IIT */}
      <section
        id="embs"
        className="relative z-10 mx-auto max-w-[1280px] border-t border-[#A44DFF]/20 px-5 py-24 md:px-8 md:py-32"
        aria-label="About IEEE EMBS IIT"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <img
              src="/logos/ieee-embs-white.png"
              alt="IEEE EMBS Student Branch Chapter of IIT"
              loading="lazy"
              className="h-10 w-auto object-contain opacity-95"
            />
            <AnimatedWords
              as="h2"
              text="BUILT BY IEEE EMBS OF IIT"
              highlightWords={["IEEE", "EMBS"]}
              className="sub-display-headline mt-7"
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="body-copy max-w-[62ch]">
              The IEEE Engineering in Medicine and Biology Society (EMBS) at IIT is a student-led chapter established to bridge information technology, engineering, medicine, and biology through workshops, meetups, and interactive competitions.
            </p>
            <p className="body-copy max-w-[62ch]">
              Following initiatives like Paranoia &apos;26, Project Alpha brings biomedical concepts, logical thinking, and QR-code puzzle solving into a campus-wide mystery coming soon.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#E8E6F4] via-[#FFFFFF] to-[#DCD3FF] px-7 text-[16px] font-medium text-[#04030A] shadow-[0_0_26px_rgba(164,77,255,0.3)] transition-[transform,box-shadow] duration-200 hover:scale-[1.02]"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Hanging Glass Team Gallery (7 EXCO + 8 Normal Committee) */}
      <section id="team" className="relative z-10 w-full border-t border-[#A44DFF]/20" aria-label="The Organizing Team">
        <HangingGlassGallery members={TEAM_ROSTER} />
      </section>
    </div>
  );
}
