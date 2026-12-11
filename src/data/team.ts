export type MemberTier = "EXCO" | "Committee";

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  tier: MemberTier;
  src?: string;
}

export const TEAM_ROSTER: TeamMember[] = [
  // 7 EXCO Members
  {
    id: "exco-1",
    name: "Nemika Aluthgedara",
    position: "Chairperson · IEEE EMBS of IIT",
    tier: "EXCO",
    src: "/team/nemika.webp",
  },
  {
    id: "exco-2",
    name: "Naduni Samarawickrama",
    position: "Project Co-Chairperson · Project Alpha",
    tier: "EXCO",
    src: "/team/naduni.webp",
  },
  {
    id: "exco-3",
    name: "Nethum Liyanage",
    position: "Project Co-Chairperson · Project Alpha",
    tier: "EXCO",
    src: "/team/nethum.webp",
  },
  {
    id: "exco-4",
    name: "Amodh Gunawardana",
    position: "Secretary · IEEE EMBS IIT · Project Oversight",
    tier: "EXCO",
    src: "/team/amodh.webp",
  },
  {
    id: "exco-5",
    name: "Vice Chairperson",
    position: "Executive Committee · IEEE EMBS IIT",
    tier: "EXCO",
  },
  {
    id: "exco-6",
    name: "Treasurer",
    position: "Executive Committee · IEEE EMBS IIT",
    tier: "EXCO",
  },
  {
    id: "exco-7",
    name: "Assistant Secretary",
    position: "Executive Committee · IEEE EMBS IIT",
    tier: "EXCO",
  },

  // 8 Normal Committee Members
  {
    id: "com-1",
    name: "Logistics Lead",
    position: "Committee · Event Operations",
    tier: "Committee",
  },
  {
    id: "com-2",
    name: "Technical Lead",
    position: "Committee · QR & Web Systems",
    tier: "Committee",
  },
  {
    id: "com-3",
    name: "Outreach Lead",
    position: "Committee · Industry & Partnerships",
    tier: "Committee",
  },
  {
    id: "com-4",
    name: "Delegate Lead",
    position: "Committee · Team Onboarding",
    tier: "Committee",
  },
  {
    id: "com-5",
    name: "PR & Editorial Lead",
    position: "Committee · Communications",
    tier: "Committee",
  },
  {
    id: "com-6",
    name: "Visuals Lead",
    position: "Committee · Media & Reels",
    tier: "Committee",
  },
  {
    id: "com-7",
    name: "Design Lead",
    position: "Committee · Brand & Print",
    tier: "Committee",
  },
  {
    id: "com-8",
    name: "Route Architect",
    position: "Committee · Clue & Riddle Design",
    tier: "Committee",
  },
];
