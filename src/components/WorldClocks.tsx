"use client";

import { useEffect, useState } from "react";

interface ClockZone {
  label: string;
  timeZone: string;
}

const ZONES: ClockZone[] = [
  { label: "IST", timeZone: "Asia/Colombo" },
  { label: "CEST", timeZone: "Europe/Berlin" },
  { label: "GST", timeZone: "Asia/Dubai" },
  { label: "GMT+8", timeZone: "Asia/Singapore" },
  { label: "AEST", timeZone: "Australia/Sydney" },
];

function formatZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

export default function WorldClocks({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`tabular-nums flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] tracking-[0.02em] text-[#838A8F] ${className}`}
      aria-label="Live world clocks"
    >
      {ZONES.map((z, idx) => (
        <span key={z.label} className="inline-flex items-center gap-1.5 whitespace-nowrap">
          {idx > 0 && <span className="text-[#666F76]">·</span>}
          <span className="text-[#C0C4C6]">{now ? formatZone(now, z.timeZone) : "--:--:-- --"}</span>
          <span>{z.label}</span>
        </span>
      ))}
    </div>
  );
}
