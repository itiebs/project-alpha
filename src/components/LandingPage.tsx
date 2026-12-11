"use client";

import { useState } from "react";
import AboutAndTeamSection from "@/components/AboutAndTeamSection";
import Gallery3DSection from "@/components/Gallery3DSection";
import HeroSection from "@/components/HeroSection";
import InfrastructureSection from "@/components/InfrastructureSection";
import Navbar from "@/components/Navbar";
import RegisterModal from "@/components/RegisterModal";

export default function LandingPage() {
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-[#080808] text-[#E1E5E5]">
      <Navbar onOpenRegister={() => setRegisterOpen(true)} />

      <main>
        <HeroSection />
        <InfrastructureSection onOpenRegister={() => setRegisterOpen(true)} />
        <Gallery3DSection onOpenRegister={() => setRegisterOpen(true)} />
        <AboutAndTeamSection onOpenRegister={() => setRegisterOpen(true)} />
      </main>

      <RegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </div>
  );
}
