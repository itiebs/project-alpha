"use client";

import AnimatedWords from "@/components/AnimatedText";

interface AboutAndTeamSectionProps {
  onOpenRegister: () => void;
}

const LEADERS = [
  {
    name: "Nemika Aluthgedara",
    role: "Chairperson, IEEE EMBS of IIT",
    email: "nemika.20250174@iit.ac.lk",
  },
  {
    name: "Naduni Samarawickrama",
    role: "Project Co-Chairperson, Project Alpha",
    email: "naduni.20250538@iit.ac.lk",
  },
  {
    name: "Nethum Liyanage",
    role: "Project Co-Chairperson, Project Alpha",
    email: "nethum.20250172@iit.ac.lk",
  },
];

const CREW_DIVISIONS = [
  { name: "Logistics Team", scope: "Event setup, coordination, and smooth execution." },
  { name: "Industry Outreach Team", scope: "Company communication and partnerships." },
  { name: "Delegate Handling Team", scope: "Participant engagement and onboarding." },
  { name: "PR & Secretarial Team", scope: "Content writing and communications." },
  { name: "Publicity & Visuals Team", scope: "Video editing and event promotion." },
  { name: "Design Team", scope: "Posters, graphics, and creative assets." },
  { name: "Web & Technical Team", scope: "QR systems, platform, and technical support." },
];

export default function AboutAndTeamSection({ onOpenRegister }: AboutAndTeamSectionProps) {
  return (
    <div className="relative w-full overflow-hidden bg-[#04030A]">
      {/* Cosmic Aurora Glow between EMBS & Team */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-32 h-[520px] w-[520px] rounded-full bg-[#A44DFF]/15"
        style={{ filter: "blur(120px)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 -left-32 h-[480px] w-[480px] rounded-full bg-[#EE2E98]/12"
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

      {/* The Organizing Team */}
      <section
        id="team"
        className="relative z-10 mx-auto max-w-[1280px] border-t border-[#A44DFF]/20 px-5 py-24 md:px-8 md:py-28"
        aria-label="The Team"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <AnimatedWords
            as="h2"
            text="THE ORGANIZING TEAM"
            highlightWords={["ORGANIZING", "TEAM"]}
            className="sub-display-headline"
          />
          <p className="small-copy max-w-[46ch]">
            Led by the Project Alpha committee at IEEE EMBS Student Branch Chapter of IIT.
          </p>
        </div>

        {/* Chairpersons & Co-Chairpersons */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#A44DFF]/20 border-t border-b border-[#A44DFF]/20 md:grid-cols-3 md:divide-x md:divide-y-0">
          {LEADERS.map((person) => (
            <div key={person.email} className="py-7 md:px-7 md:first:pl-0 md:last:pr-0">
              <div className="text-[14px] text-[#3AE8FF]">{person.role}</div>
              <div className="mt-1.5 text-[18px] font-medium text-[#E8E6F4]">{person.name}</div>
              <a
                href={`mailto:${person.email}`}
                className="mt-2 inline-block text-[14px] text-[#C4BED6] transition-colors duration-200 hover:text-[#EE2E98]"
              >
                {person.email}
              </a>
            </div>
          ))}
        </div>

        {/* Volunteer Crew Divisions */}
        <div className="mt-14">
          <h3 className="text-[18px] font-medium text-[#E8E6F4]">Volunteer Crew Divisions</h3>
          <div className="mt-6 grid grid-cols-1 divide-y divide-[#A44DFF]/15 border-t border-b border-[#A44DFF]/15 sm:grid-cols-2 lg:grid-cols-3">
            {CREW_DIVISIONS.map((unit) => (
              <div key={unit.name} className="py-5 sm:pr-6">
                <div className="text-[16px] font-medium text-[#E8E6F4]">{unit.name}</div>
                <p className="mt-1 text-[14px] text-[#8E88A6]">{unit.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
