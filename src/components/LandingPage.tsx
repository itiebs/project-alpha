"use client";

import { useState } from "react";
import AboutAndTeamSection from "@/components/AboutAndTeamSection";
import Footer from "@/components/Footer";
import Gallery3DSection from "@/components/Gallery3DSection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import RegisterModal from "@/components/RegisterModal";
import StatementSection from "@/components/StatementSection";
import TermsModal from "@/components/TermsModal";
import TrailMapSection from "@/components/TrailMapSection";

export default function LandingPage() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-[#04030A] text-[#E8E6F4]">
      <Navbar onOpenRegister={() => setRegisterOpen(true)} />

      <main>
        <HeroSection />
        <StatementSection />
        <TrailMapSection onOpenRegister={() => setRegisterOpen(true)} />
        <Gallery3DSection onOpenRegister={() => setRegisterOpen(true)} />
        <AboutAndTeamSection onOpenRegister={() => setRegisterOpen(true)} />
      </main>

      <Footer
        onOpenRegister={() => setRegisterOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />

      <RegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
      <TermsModal open={termsOpen} onClose={() => setTermsOpen(false)} />
    </div>
  );
}
