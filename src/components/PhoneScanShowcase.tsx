"use client";

import { useEffect, useState } from "react";

interface GameplayStep {
  num: string;
  title: string;
  detail: string;
  screenMode: "pass" | "checkin" | "scan" | "riddle" | "hint" | "finish";
  hudTag: string;
  statusLine: string;
}

const STEPS: GameplayStep[] = [
  {
    num: "01",
    title: "Register & Claim Your Team Pass",
    detail:
      "Squads register on projectalpha.embs.iit.lk and receive a unique encrypted team QR pass prior to game day.",
    screenMode: "pass",
    hudTag: "TEAM PASS · ROUTE PENDING",
    statusLine: "Pass ID #ALPHA-014 issued to squad",
  },
  {
    num: "02",
    title: "Check In at GP Square",
    detail:
      "Scan your registration QR at the GP Square main booth to check in and receive your campus map and parallel route assignment.",
    screenMode: "checkin",
    hudTag: "GP SQUARE BOOTH · CHECKED IN",
    statusLine: "Parallel Route A assigned · Map unlocked",
  },
  {
    num: "03",
    title: "Start the Server Clock",
    detail:
      "Open the built-in Project Alpha QR scanner and decode your first laminated checkpoint. Server timestamps start only on scan #1.",
    screenMode: "scan",
    hudTag: "IN-APP SCANNER · RAW LINKS BLOCKED",
    statusLine: "Server timer started · 00:00:01 elapsed",
  },
  {
    num: "04",
    title: "Scan, Solve & Navigate",
    detail:
      "Each stop unlocks a Computer Science, IEEE EMBS health-tech, or sponsor question paired with a riddle pointing to your next stop.",
    screenMode: "riddle",
    hudTag: "CHECKPOINT 04 / 10 · SPENCER BLDG",
    statusLine: "+10 pts base · +5 EMBS health-tech bonus",
  },
  {
    num: "05",
    title: "Unlock Hints & Digital Twists",
    detail:
      "Spot digital puzzles hidden inside HTML source comments or follow official Project Alpha / IEEE EMBS socials to unlock optional hints.",
    screenMode: "hint",
    hudTag: "HINT VAULT · DIGITAL CLUE",
    statusLine: "Check <!-- source clues --> & EMBS socials",
  },
  {
    num: "06",
    title: "Finish & Rank at GP Square",
    detail:
      "Scan the final GP Square checkpoint to stop the server clock and compute Points Minus Elapsed Minutes on the live leaderboard.",
    screenMode: "finish",
    hudTag: "FINISH VERIFIED · RANK UPDATED",
    statusLine: "110 pts − 42 min = 68 final score",
  },
];

export default function PhoneScanShowcase() {
  const [activeIdx, setActiveIdx] = useState(2);
  const [autoAdvance, setAutoAdvance] = useState(true);

  useEffect(() => {
    if (!autoAdvance) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STEPS.length);
    }, 4200);
    return () => clearInterval(id);
  }, [autoAdvance]);

  const current = STEPS[activeIdx];

  return (
    <div id="gameplay" className="mx-auto max-w-[1280px] px-5 pt-24 pb-28 md:px-8 md:pt-32 md:pb-36">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: Interactive Brushed-Titanium Smartphone QR Scanner Animation */}
        <div className="flex justify-center lg:col-span-5">
          <div className="relative w-full max-w-[330px] rounded-[42px] border border-[#E1E5E5]/20 bg-gradient-to-b from-[#20272C] via-[#101417] to-[#090B0D] p-[11px] shadow-[0_38px_90px_rgba(0,0,0,0.88)]">
            {/* Inner Titanium Screen Bezel */}
            <div className="relative overflow-hidden rounded-[32px] border border-[#E1E5E5]/10 bg-[#08080A] px-5 pt-5 pb-6">
              {/* Dynamic Island / Speaker */}
              <div className="mx-auto mb-5 flex h-5 w-24 items-center justify-center rounded-full bg-[#040405] ring-1 ring-white/10">
                <span className="h-1.5 w-1.5 rounded-full bg-[#666F76]" />
              </div>

              {/* Screen Top Status */}
              <div className="flex items-center justify-between text-[12px] text-[#838A8F]">
                <span className="tracking-[0.04em] text-[#E1E5E5]">ALPHA SCANNER</span>
                <span className="tabular-nums text-[#C0C4C6]">
                  {current.screenMode === "pass"
                    ? "READY"
                    : current.screenMode === "finish"
                    ? "42:18 STOP"
                    : "14:26 LIVE"}
                </span>
              </div>

              {/* Dynamic Screen Viewport */}
              <div className="relative mt-4 flex h-[290px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#E1E5E5]/12 bg-[#0D1114] p-5">
                {/* Corner Reticle Brackets */}
                <span className="absolute top-3 left-3 h-4 w-4 border-t border-l border-[#E1E5E5]/60" />
                <span className="absolute top-3 right-3 h-4 w-4 border-t border-r border-[#E1E5E5]/60" />
                <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#E1E5E5]/60" />
                <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#E1E5E5]/60" />

                {/* Sweeping Scanner Laser Line when in scan/checkin/riddle mode */}
                {(current.screenMode === "scan" ||
                  current.screenMode === "checkin" ||
                  current.screenMode === "riddle") && (
                  <div
                    aria-hidden="true"
                    className="qr-scan-beam pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#E1E5E5] to-transparent shadow-[0_0_16px_rgba(225,229,229,0.9)]"
                  />
                )}

                {current.screenMode === "pass" || current.screenMode === "checkin" || current.screenMode === "scan" ? (
                  <div className="flex flex-col items-center text-center">
                    {/* Geometric SVG QR Matrix */}
                    <svg
                      width="132"
                      height="132"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-[#E1E5E5]"
                    >
                      <rect x="2" y="2" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="4.5" y="4.5" width="2" height="2" fill="currentColor" />
                      <rect x="15" y="2" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="17.5" y="4.5" width="2" height="2" fill="currentColor" />
                      <rect x="2" y="15" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="4.5" y="17.5" width="2" height="2" fill="currentColor" />
                      <path
                        d="M11 3H13V7H11V3ZM11 9H15V11H11V9ZM3 11H7V13H3V11ZM9 11H11V15H9V11ZM13 13H17V15H13V13ZM19 11H22V14H19V11ZM12 17H15V22H12V17ZM17 16H22V19H17V16ZM18 20H22V22H18V20Z"
                        fill="currentColor"
                      />
                    </svg>
                    <p className="mt-4 text-[13px] text-[#E1E5E5]">{current.hudTag}</p>
                    <p className="mt-1 text-[12px] text-[#838A8F]">{current.statusLine}</p>
                  </div>
                ) : current.screenMode === "riddle" ? (
                  <div className="w-full space-y-3 text-left">
                    <div className="text-[12px] tracking-[0.03em] text-[#838A8F]">
                      EMBS HEALTH-TECH PROMPT
                    </div>
                    <p className="text-[15px] leading-[1.38] text-[#E1E5E5]">
                      Which signal filter isolates 50 Hz mains interference from an ECG waveform without distorting the QRS complex?
                    </p>
                    <div className="border-t border-[#E1E5E5]/10 pt-3 text-[13px] text-[#C0C4C6]">
                      Next Clue: Proceed to the quiet archive above Spencer Hall.
                    </div>
                  </div>
                ) : current.screenMode === "hint" ? (
                  <div className="w-full space-y-3 text-left">
                    <div className="text-[12px] tracking-[0.03em] text-[#838A8F]">
                      DIGITAL TWIST &amp; HINT UNLOCK
                    </div>
                    <p className="font-mono text-[13px] leading-[1.45] text-[#E1E5E5]">
                      {"<!-- clue_05: spencer-level-3-west -->"}
                    </p>
                    <p className="text-[13px] text-[#C0C4C6]">
                      Inspect page markup or follow @ieee.embs.iit for bonus clue keys.
                    </p>
                  </div>
                ) : (
                  <div className="w-full space-y-3 text-center">
                    <div className="text-[12px] tracking-[0.03em] text-[#838A8F]">
                      GP SQUARE FINISH LOGGED
                    </div>
                    <div className="tabular-nums text-[44px] leading-none font-medium text-[#E1E5E5]">
                      68 PTS
                    </div>
                    <p className="tabular-nums text-[13px] text-[#C0C4C6]">
                      110 Base + Bonus − 42 Min Elapsed
                    </p>
                  </div>
                )}
              </div>

              {/* Interactive Step Controls inside Phone */}
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="text-[12px] text-[#838A8F]">
                  Step {current.num} / 06
                </span>
                <div className="flex items-center gap-1.5">
                  {STEPS.map((s, idx) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => {
                        setAutoAdvance(false);
                        setActiveIdx(idx);
                      }}
                      aria-label={`View step ${s.num}: ${s.title}`}
                      className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-200 ${
                        idx === activeIdx ? "w-5 bg-[#E1E5E5]" : "w-1.5 bg-[#666F76]/60 hover:bg-[#C0C4C6]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 6-Step Gameplay Sequence (clickable to inspect each phone state) */}
        <div className="lg:col-span-7">
          <h2 className="sub-display-headline">SIX STEPS FROM CHECK-IN TO FINISH</h2>
          <p className="body-copy mt-4 max-w-[60ch]">
            Every checkpoint runs exclusively inside the Project Alpha web app with server-verified timestamps and ordered progression.
          </p>

          <div className="mt-10 divide-y divide-[#E1E5E5]/10 border-t border-b border-[#E1E5E5]/10">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => {
                    setAutoAdvance(false);
                    setActiveIdx(idx);
                  }}
                  className="group flex w-full cursor-pointer items-start gap-5 py-4 text-left transition-colors duration-200"
                >
                  <span
                    className={`tabular-nums pt-0.5 text-[14px] transition-colors duration-200 ${
                      isActive ? "text-[#FFFFFF]" : "text-[#666F76] group-hover:text-[#C0C4C6]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="flex-1">
                    <div
                      className={`text-[18px] leading-[1.3] font-medium transition-colors duration-200 ${
                        isActive ? "text-[#FFFFFF]" : "text-[#C0C4C6] group-hover:text-[#E1E5E5]"
                      }`}
                    >
                      {step.title}
                    </div>
                    <p className="mt-1 text-[14px] leading-[1.45] text-[#838A8F]">
                      {step.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Routes, Points-Minus-Time Scoring & Fair-Play Locks (clean hairline rows, zero card cages) */}
      <div className="mt-24 grid grid-cols-1 gap-12 border-t border-[#E1E5E5]/10 pt-14 md:grid-cols-3 md:gap-10">
        <div>
          <h3 className="text-[18px] font-medium text-[#E1E5E5]">Parallel Campus Routes</h3>
          <p className="mt-3 text-[14px] leading-[1.55] text-[#C0C4C6]">
            Checkpoints span GP Square and the Spencer Building across cafeterias, the library, and lecture halls. Two parallel routes start and finish at GP Square to eliminate bottlenecks.
          </p>
        </div>
        <div>
          <h3 className="text-[18px] font-medium text-[#E1E5E5]">Points-Minus-Time Scoring</h3>
          <p className="mt-3 text-[14px] leading-[1.55] text-[#C0C4C6]">
            Teams earn 10 points per checkpoint across 10+ physical stops plus bonus points for IEEE EMBS health-tech questions, with total minutes elapsed subtracted from the final score.
          </p>
        </div>
        <div>
          <h3 className="text-[18px] font-medium text-[#E1E5E5]">Server Fair-Play Locks</h3>
          <p className="mt-3 text-[14px] leading-[1.55] text-[#C0C4C6]">
            All timestamps live on the server. Raw phone camera links are blocked, duplicate rescans are ignored, ordered mode prevents skipping, and on-site verification questions stop remote sharing.
          </p>
        </div>
      </div>
    </div>
  );
}
