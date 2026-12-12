"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";

const StatementSection = dynamic(() => import("@/components/StatementSection"));
const TrailMapSection = dynamic(() => import("@/components/TrailMapSection"));
const Gallery3DSection = dynamic(() => import("@/components/Gallery3DSection"));
const AboutAndTeamSection = dynamic(() => import("@/components/AboutAndTeamSection"));
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const RegisterModal = dynamic(() => import("@/components/RegisterModal"), { ssr: false });
const VolunteerModal = dynamic(() => import("@/components/VolunteerModal"), { ssr: false });
const TermsModal = dynamic(() => import("@/components/TermsModal"), { ssr: false });

export default function LandingPage() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [volunteerOpen, setVolunteerOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-[#04030A] text-[#E8E6F4]">
      <Preloader />
      <Navbar
        onOpenRegister={() => setRegisterOpen(true)}
        onOpenVolunteer={() => setVolunteerOpen(true)}
      />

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

      {registerOpen && (
        <RegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
      )}
      {volunteerOpen && (
        <VolunteerModal open={volunteerOpen} onClose={() => setVolunteerOpen(false)} />
      )}
      {termsOpen && <TermsModal open={termsOpen} onClose={() => setTermsOpen(false)} />}
    </div>
  );
}
