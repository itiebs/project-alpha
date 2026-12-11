"use client";

import WorldClocks from "@/components/WorldClocks";

interface AboutAndTeamSectionProps {
  onOpenRegister: () => void;
}

const COMMITTEE_UNITS = [
  {
    role: "Project Chairs",
    unit: "Chapter Leadership",
    scope: "Event direction, GP Square operations, and leaderboard oversight.",
  },
  {
    role: "Technical & Scanner Lead",
    unit: "Platform Engineering",
    scope: "In-app QR decoder, server-side clock locks, and live scoring engine.",
  },
  {
    role: "Route & Clue Architects",
    unit: "Challenge Design",
    scope: "CS & EMBS health-tech prompts, parallel routes, and HTML-comment puzzles.",
  },
  {
    role: "Checkpoint Marshals",
    unit: "On-Site Operations",
    scope: "GP Square & Spencer Building volunteer supervision and fair-play checks.",
  },
];

export default function AboutAndTeamSection({ onOpenRegister }: AboutAndTeamSectionProps) {
  return (
    <div className="w-full bg-[#080808]">
      {/* About IEEE EMBS IIT */}
      <section
        id="embs"
        className="mx-auto max-w-[1280px] border-t border-[#E1E5E5]/10 px-5 py-24 md:px-8 md:py-32"
        aria-label="About IEEE EMBS IIT"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <img
              src="/logos/ieee-embs-white.png"
              alt="IEEE EMBS Student Branch Chapter of IIT"
              className="h-10 w-auto object-contain opacity-90"
            />
            <h2 className="sub-display-headline mt-7">
              BUILT BY IEEE EMBS IIT
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="body-copy max-w-[62ch]">
              The IEEE Engineering in Medicine and Biology Society (EMBS) Student Branch Chapter at the Informatics Institute of Technology connects computer science, biomedical engineering, and real-world problem solving through technical competitions and campus-wide experiences.
            </p>
            <p className="body-copy max-w-[62ch]">
              Project Alpha brings together fast campus navigation, health-tech and CS trivia, and fair-play digital engineering across GP Square and the Spencer Building.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#E1E5E5] px-6 text-[16px] font-medium text-[#080808] transition-[background-color] duration-200 hover:bg-white"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* The Organizing Team */}
      <section
        id="team"
        className="mx-auto max-w-[1280px] border-t border-[#E1E5E5]/10 px-5 py-24 md:px-8 md:py-28"
        aria-label="The Team"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="sub-display-headline">THE TEAM</h2>
          <p className="small-copy max-w-[46ch]">
            Organized by the Project Alpha committee of IEEE EMBS Student Branch Chapter of IIT.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-[#E1E5E5]/10 border-t border-b border-[#E1E5E5]/10 md:grid-cols-2 md:divide-y-0">
          {COMMITTEE_UNITS.map((member, idx) => (
            <div
              key={member.role}
              className={`py-7 ${
                idx % 2 === 0 ? "md:pr-10" : "md:border-l md:border-[#E1E5E5]/10 md:pl-10"
              } ${idx >= 2 ? "md:border-t md:border-[#E1E5E5]/10" : ""}`}
            >
              <div className="text-[14px] text-[#838A8F]">{member.unit}</div>
              <div className="mt-1.5 text-[18px] font-medium text-[#E1E5E5]">{member.role}</div>
              <p className="mt-2 max-w-[46ch] text-[14px] leading-[1.5] text-[#C0C4C6]">
                {member.scope}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer with Live World Clocks */}
      <footer className="mx-auto max-w-[1280px] border-t border-[#E1E5E5]/10 px-5 py-12 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-wordmark text-[18px] tracking-[0.05em] text-[#E1E5E5]">
              PROJECT ALPHA
            </span>
            <span className="text-[14px] text-[#838A8F]">projectalpha.embs.iit.lk</span>
          </div>

          <WorldClocks />
        </div>
      </footer>
    </div>
  );
}
