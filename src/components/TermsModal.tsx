"use client";

import { useEffect } from "react";

interface TermsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function TermsModal({ open, onClose }: TermsModalProps) {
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
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04030A]/85 p-5 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#A44DFF]/35 bg-[#090616] p-7 shadow-[0_32px_90px_rgba(0,0,0,0.88)] md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="terms-modal-title"
            className="text-[22px] font-medium tracking-[-0.01em] text-[#E8E6F4] uppercase"
          >
            Event Terms &amp; Fair Play
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terms dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#A44DFF]/30 bg-[#141024] text-[#C4BED6] hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="mt-5 space-y-3 text-[14px] leading-[1.55] text-[#C4BED6]">
          <p>
            <strong className="text-[#E8E6F4]">Coming Soon Notice:</strong> All event dates, campus zones, and rules remain provisional until official announcement by the IEEE EMBS Student Branch Chapter of IIT.
          </p>
          <p>
            <strong className="text-[#E8E6F4]">In-App Scanning &amp; Fair Play:</strong> Checkpoints decode exclusively inside the official Project Alpha web app. Timestamps are logged server-side, duplicate scans are ignored, and tampering with QR stands leads to disqualification.
          </p>
          <p>
            <strong className="text-[#E8E6F4]">Consent &amp; Safety:</strong> Participant registration and media usage operate strictly under IIT-approved consent guidelines with trained committee supervision on site.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-[#A44DFF]/40 bg-[#141024] px-5 text-[14px] font-medium text-[#E8E6F4] hover:border-[#3AE8FF]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
