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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/85 p-5 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#E1E5E5]/15 bg-[#0D1013] p-7 shadow-[0_32px_90px_rgba(0,0,0,0.85)] md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="register-modal-title"
              className="text-[28px] font-medium leading-[1.08] tracking-[-0.008em] text-[#E1E5E5] uppercase"
            >
              Claim Your Team Pass
            </h2>
            <p className="mt-3 text-[16px] leading-[1.45] text-[#C0C4C6]">
              Register your squad on the official Project Alpha portal to receive your unique GP Square check-in QR pass.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E1E5E5]/15 bg-[#1C2227] text-[#C0C4C6] transition-colors duration-200 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-3 border-t border-b border-[#E1E5E5]/10 py-5 text-[14px] text-[#C0C4C6]">
          <div className="flex items-center justify-between">
            <span className="text-[#838A8F]">Registration Portal</span>
            <span className="text-[#E1E5E5]">projectalpha.embs.iit.lk</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#838A8F]">Check-In &amp; Finish</span>
            <span className="text-[#E1E5E5]">GP Square Main Booth</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#838A8F]">Routes</span>
            <span className="text-[#E1E5E5]">GP Square &amp; Spencer Building (10+ Stops)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#838A8F]">Scoring Format</span>
            <span className="text-[#E1E5E5]">Points Minus Elapsed Minutes</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <a
            href="https://projectalpha.embs.iit.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[52px] items-center justify-center rounded-full bg-[#E1E5E5] px-6 text-[16px] font-medium text-[#080808] transition-colors duration-200 hover:bg-white"
          >
            Open Registration Portal
          </a>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-[14px] font-medium text-[#838A8F] transition-colors duration-200 hover:text-[#E1E5E5]"
          >
            Back to Page
          </button>
        </div>
      </div>
    </div>
  );
}
