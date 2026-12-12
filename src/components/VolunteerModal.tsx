"use client";

import { useEffect } from "react";

export const VOLUNTEER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScuEvbnyc1jQTeydq2enTgCkqIxJTNX4Gxsz_e2qvYEa0IM4g/viewform";

export const VOLUNTEER_BOOKLET_URL =
  "https://drive.google.com/file/d/1LndmAM2nOWxEpIZlmi4E6zWW3uw7IjmR/view?usp=sharing";

interface VolunteerModalProps {
  open: boolean;
  onClose: () => void;
}

export default function VolunteerModal({ open, onClose }: VolunteerModalProps) {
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
      aria-labelledby="volunteer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04030A]/85 p-5 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#A44DFF]/35 bg-[#090616] p-7 shadow-[0_32px_90px_rgba(0,0,0,0.88),0_0_55px_rgba(164,77,255,0.22)] md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <img src="/logo.png" alt="PROJECT ALPHA" className="h-7 w-auto object-contain" />
            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#3AE8FF]/30 bg-[#0C1428] px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-[#3AE8FF] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3AE8FF] shadow-[0_0_8px_#3AE8FF]" />
              Volunteer Recruitment
            </span>
            <h2
              id="volunteer-modal-title"
              className="mt-3 text-[26px] font-medium leading-[1.1] tracking-[-0.01em] text-[#E8E6F4] uppercase"
            >
              Volunteer For Project Alpha
            </h2>
            <p className="mt-3 text-[15px] leading-[1.5] text-[#C4BED6]">
              Explore the volunteer roles, checkpoints, and responsibilities in the Volunteer Booklet, then submit your application via the form below.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close volunteer dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#A44DFF]/30 bg-[#141024] text-[#C4BED6] transition-colors duration-200 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Two prominent CTA buttons: Form Link & Volunteer Booklet Link */}
        <div className="mt-7 flex flex-col gap-3.5 border-t border-b border-[#A44DFF]/20 py-6">
          <a
            href={VOLUNTEER_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-between rounded-full bg-gradient-to-r from-[#8E3BFF] via-[#D9268C] to-[#0E94B4] px-6 text-[15px] font-medium text-white shadow-[0_0_26px_rgba(238,46,152,0.38)] transition-[transform,filter,box-shadow] duration-200 hover:scale-[1.01] hover:brightness-110"
          >
            <span>Open Volunteer Application Form</span>
            <span aria-hidden="true" className="text-[16px]">
              &rarr;
            </span>
          </a>

          <a
            href={VOLUNTEER_BOOKLET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-between rounded-full border border-[#3AE8FF]/45 bg-[#120D24] px-6 text-[15px] font-medium text-[#E8E6F4] transition-[background-color,border-color,transform] duration-200 hover:scale-[1.01] hover:border-[#3AE8FF] hover:bg-[#191233] hover:text-white"
          >
            <span>Read Volunteer Booklet (PDF)</span>
            <span aria-hidden="true" className="text-[16px] text-[#3AE8FF]">
              &#8599;
            </span>
          </a>
        </div>

        <div className="mt-5 flex items-center justify-between text-[13px] text-[#8E88A6]">
          <span>IEEE EMBS Student Branch · IIT</span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer font-medium text-[#C4BED6] transition-colors duration-200 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
