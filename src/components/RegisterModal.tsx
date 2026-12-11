"use client";

import { useEffect } from "react";

interface RegisterModalProps {
  open: boolean;
  onClose: () => void;
}

export default function RegisterModal({ open, onClose }: RegisterModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04030A]/85 p-5 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#A44DFF]/35 bg-[#090616] p-7 shadow-[0_32px_90px_rgba(0,0,0,0.88),0_0_50px_rgba(164,77,255,0.2)] md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <img src="/logo.png" alt="PROJECT ALPHA" className="h-7 w-auto object-contain" />
            <h2
              id="register-modal-title"
              className="mt-4 text-[26px] font-medium leading-[1.1] tracking-[-0.01em] text-[#E8E6F4] uppercase"
            >
              Registration Opening Soon
            </h2>
            <p className="mt-3 text-[16px] leading-[1.45] text-[#C4BED6]">
              Participant squad passes, campus checkpoints, and official dates are currently being finalized by IEEE EMBS of IIT.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#A44DFF]/30 bg-[#141024] text-[#C4BED6] transition-colors duration-200 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-3 border-t border-b border-[#A44DFF]/20 py-5 text-[14px] text-[#C4BED6]">
          <div className="flex items-center justify-between">
            <span className="text-[#8E88A6]">Official Portal</span>
            <a
              href="https://projectalpha.embsiit.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3AE8FF] hover:underline"
            >
              projectalpha.embsiit.lk
            </a>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#8E88A6]">Participant Status</span>
            <span className="text-[#E8E6F4]">Coming Soon</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#8E88A6]">Format</span>
            <span className="text-[#E8E6F4]">Campus-Wide QR Scavenger Hunt</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#8E88A6]">Organized By</span>
            <span className="text-[#E8E6F4]">IEEE EMBS Student Branch · IIT</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#8E88A6]">Volunteer Crew</span>
            <span className="text-[#FFB65C]">Applications Available</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <a
            href="https://forms.gle/7yfy8e5ZPUtCRv7y8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-[#E8E6F4] via-[#FFFFFF] to-[#DCD3FF] px-6 text-[15px] font-medium text-[#04030A] transition-transform duration-200 hover:scale-[1.02]"
          >
            Join Volunteer Crew
          </a>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-[14px] font-medium text-[#8E88A6] transition-colors duration-200 hover:text-[#E8E6F4]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
