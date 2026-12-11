"use client";

import { useEffect, useState } from "react";

interface NavbarProps {
  onOpenRegister: () => void;
}

const NAV_LINKS = [
  { label: "About Project", href: "#infrastructure" },
  { label: "Gameplay", href: "#gameplay" },
  { label: "About EMBS", href: "#embs" },
  { label: "The Team", href: "#team" },
];

export default function Navbar({ onOpenRegister }: NavbarProps) {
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
          ? "border-b border-[#E1E5E5]/10 bg-[#08080A]/86 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#08080A]/78 via-[#08080A]/36 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-20 sm:px-6 md:px-8">
        {/* Left: Engraved Round Emblem + Serif Wordmark */}
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-2 text-[#E1E5E5] no-underline sm:gap-3"
          aria-label="Project Alpha Home"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 sm:h-[34px] sm:w-[34px]"
          >
            <circle cx="18" cy="18" r="16.5" stroke="#E1E5E5" strokeOpacity="0.72" strokeWidth="1" />
            <circle cx="18" cy="18" r="12.5" stroke="#C0C4C6" strokeOpacity="0.5" strokeWidth="0.75" />
            <path d="M11.5 24L18 10L24.5 24H21.4L18 16.4L14.6 24H11.5Z" fill="#E1E5E5" />
            <rect x="14.5" y="20.5" width="7" height="1.2" fill="#080808" />
          </svg>
          <span className="font-wordmark text-[17px] tracking-[0.04em] text-[#E1E5E5] sm:text-[21px] md:text-[23px]">
            PROJECT ALPHA
          </span>
        </a>

        {/* Center: Compact single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap text-[14px] font-medium tracking-[0.01em] transition-colors duration-200 hover:text-white ${
                idx === 0 ? "text-[#FFFFFF]" : "text-[#C0C4C6]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Register Now dark pill + Mobile toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenRegister}
            className="inline-flex h-9 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#E1E5E5]/20 bg-[#1C2227]/95 px-3.5 text-[13px] font-medium text-[#E1E5E5] transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#E1E5E5]/45 hover:bg-[#20272C] sm:h-11 sm:px-5 sm:text-[14px] md:h-12 md:px-6 md:text-[15px]"
          >
            Register Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E1E5E5]/20 bg-[#1C2227]/90 text-[#E1E5E5] sm:h-11 sm:w-11 md:hidden"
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
        <div className="border-t border-[#E1E5E5]/10 bg-[#08080A]/96 px-6 py-5 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-[16px] font-medium text-[#DFE3E3] transition-colors duration-200 hover:text-white"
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
