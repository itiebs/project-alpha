"use client";

import { useEffect, useState } from "react";

interface NavbarProps {
  onOpenRegister?: () => void;
}

const VOLUNTEER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScuEvbnyc1jQTeydq2enTgCkqIxJTNX4Gxsz_e2qvYEa0IM4g/viewform";

const NAV_LINKS = [
  { label: "About Project", href: "#statement" },
  { label: "Trail Map", href: "#infrastructure" },
  { label: "Team Pass", href: "#gallery" },
  { label: "About EMBS", href: "#embs" },
  { label: "The Team", href: "#team" },
];

export default function Navbar({ onOpenRegister: _onOpenRegister }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "border-b border-[#A44DFF]/20 bg-[#04030A]/82 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#04030A]/80 via-[#04030A]/38 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-20 sm:px-6 md:px-8">
        {/* Left: Official logo.png */}
        <a
          href="#hero"
          className="group flex shrink-0 items-center no-underline"
          aria-label="Project Alpha Home"
        >
          <img
            src="/logo.png"
            alt="PROJECT ALPHA"
            className="h-7 w-auto object-contain drop-shadow-[0_0_12px_rgba(164,77,255,0.55)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 sm:h-8 md:h-9"
          />
        </a>

        {/* Center: Compact single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap text-[14px] font-medium tracking-[0.01em] transition-colors duration-200 hover:text-white ${
                idx === 0 ? "text-[#FFFFFF]" : "text-[#C4BED6]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Volunteer Now cosmic gradient CTA (Register Now hidden until launch) + Mobile toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={VOLUNTEER_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-[#8E3BFF] via-[#D9268C] to-[#0E94B4] px-4 text-[13px] font-medium text-white shadow-[0_0_24px_rgba(238,46,152,0.4)] transition-[transform,filter,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] hover:brightness-110 hover:shadow-[0_0_32px_rgba(58,232,255,0.45)] sm:h-11 sm:px-5 sm:text-[14px] md:px-6"
          >
            Volunteer Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#A44DFF]/30 bg-[#141024]/90 text-[#E8E6F4] sm:h-11 sm:w-11 lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {mobileOpen ? (
                <path d="M6 6L18 18M6 18L18 6" strokeLinecap="round" />
              ) : (
                <path d="M4 7H20M4 12H20M4 17H20" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#A44DFF]/20 bg-[#070512]/96 px-6 py-5 backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-[16px] font-medium text-[#E8E6F4] transition-colors duration-200 hover:text-[#3AE8FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
