"use client";

import * as React from "react";

export interface FooterLink {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface HalftoneFooterProps {
  onOpenRegister: () => void;
  onOpenTerms: () => void;
}

const SANS_STACK =
  '"Inter Tight", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
const BODY_STACK =
  '"Inter Tight", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';

function hwfHex(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim());
  if (!m) return null;
  const h =
    m[1].length === 3
      ? m[1]
          .split("")
          .map((c) => c + c)
          .join("")
      : m[1];
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function hwfRadius(coverage: number, gap: number): number {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
  return Math.sqrt(c) * gap * 0.56;
}

function hwfStep(
  x: number,
  y: number,
  vx: number,
  vy: number,
  hx: number,
  hy: number,
  px: number,
  py: number,
  r: number
): [number, number, number, number] {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001;
    const f = (1 - d / r) * 2.6;
    vx += (dx / d) * f;
    vy += (dy / d) * f;
  }
  vx = (vx + (hx - x) * 0.05) * 0.84;
  vy = (vy + (hy - y) * 0.05) * 0.84;
  return [x + vx, y + vy, vx, vy];
}

function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number): number {
  const d = Math.hypot(x - hx, y - hy);
  return span > 0 ? Math.min(1, d / span) : 0;
}

function hwfFitSize(measured: number, width: number): number {
  return measured > 0 ? (width / measured) * 100 : 0;
}

const HWF_CSS = `
.hwf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--hwf-bg); color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
}
.hwf-root canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none; }
.hwf-top {
  position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.35fr) repeat(3, minmax(0, 1fr));
  gap: 28px; padding: clamp(36px, 4.4vw, 56px) clamp(20px, 3.4vw, 44px) 0;
  font-family: var(--hwf-sans); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; line-height: 1.85;
}
.hwf-brand p { margin: 12px 0 14px; font-size: 13px; letter-spacing: 0.01em; text-transform: none; line-height: 1.5; color: #C4BED6; max-width: 34ch; }
.hwf-col h3 { margin: 0 0 8px; font: inherit; opacity: .52; font-weight: 500; color: #3AE8FF; }
.hwf-col ul { list-style: none; margin: 0; padding: 0; }
.hwf-col a, .hwf-col button, .hwf-up {
  color: inherit; text-decoration: none; opacity: .82; background: none; border: 0; padding: 0;
  font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer; text-align: left;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%; transition: opacity .25s ease, background-size .35s cubic-bezier(.2,.7,.1,1);
}
.hwf-col a:hover, .hwf-col button:hover, .hwf-up:hover { opacity: 1; background-size: 100% 1px; }
.hwf-rule {
  position: relative; z-index: 1; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 16px;
  margin: clamp(22px, 3vw, 34px) clamp(20px, 3.4vw, 44px) 0; padding-top: 14px;
  border-top: 1px solid rgba(164, 77, 255, 0.22);
  font-family: var(--hwf-sans); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: #8E88A6;
}
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 820px) {
  .hwf-root { padding-bottom: 115px; }
  .hwf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 24px; }
  .hwf-brand { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: reduce) {
  .hwf-col a, .hwf-col button, .hwf-up { transition: none; }
}
`;

export default function Footer({ onOpenRegister, onOpenTerms }: HalftoneFooterProps) {
  const wordmark = "project alpha";
  const dotGap = 6;
  const radius = 84;
  const crop = 0.14;
  const grain = 0.45;
  const height = "520px";

  const background = "#05030D";
  const inkHex = "#E8E6F4";
  const warmHex = "#EE2E98";

  const columns: FooterColumn[] = [
    {
      title: "Project Alpha",
      links: [
        { label: "Overview", href: "#statement" },
        { label: "Trail Map", href: "#infrastructure" },
        { label: "Team Pass", href: "#gallery" },
        { label: "Register Interest", onClick: onOpenRegister },
      ],
    },
    {
      title: "Chapter",
      links: [
        { label: "About IEEE EMBS", href: "#embs" },
        { label: "Organizing Team", href: "#team" },
        { label: "Official Website", href: "https://embs.iit.ac.lk/", external: true },
        { label: "Linktree Hub", href: "https://linktr.ee/ieeeembsiit", external: true },
      ],
    },
    {
      title: "Crew & Terms",
      links: [
        { label: "Volunteer Form", href: "https://forms.gle/7yfy8e5ZPUtCRv7y8", external: true },
        {
          label: "Volunteer Booklet",
          href: "https://drive.google.com/file/d/1LndmAM2nOWxEpIZlmi4E6zWW3uw7IjmR/view?usp=sharing",
          external: true,
        },
        { label: "Terms & Fair Play", onClick: onOpenTerms },
        { label: "nemika.20250174@iit.ac.lk", href: "mailto:nemika.20250174@iit.ac.lk" },
      ],
    },
  ];

  const rootRef = React.useRef<HTMLElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -1e5;
    let py = -1e5;
    let raf = 0;
    let visible = true;
    let awake = true;
    let ring = { x: 0, y: 0, t: -1 };
    let dots = new Float32Array(0);
    let count = 0;
    let grainTile: HTMLCanvasElement | null = null;
    const ink = hwfHex(inkHex) || [232, 230, 244];
    const warm = hwfHex(warmHex) || [238, 46, 152];

    const layout = () => {
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const mask = document.createElement("canvas");
      mask.width = w;
      mask.height = h;
      const m = mask.getContext("2d", { willReadFrequently: true });
      if (!m) return;
      const computedFamily = getComputedStyle(document.body).fontFamily || SANS_STACK;
      m.font = `700 100px ${computedFamily}`;
      const fit = hwfFitSize(m.measureText(wordmark).width, w * 0.96);
      m.font = `700 ${fit}px ${computedFamily}`;
      const box = m.measureText(wordmark);
      const cap = box.actualBoundingBoxAscent || fit * 0.72;
      m.fillStyle = "#000";
      m.textBaseline = "alphabetic";
      m.fillText(wordmark, (w - box.width) / 2, h + cap * crop);
      const img = m.getImageData(0, 0, w, h).data;

      const gap = Math.max(3, dotGap);
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const tmp: number[] = [];
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0;
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3));
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3));
              sum += img[(y * w + x) * 4 + 3];
            }
          }
          const cov = sum / (9 * 255);
          if (cov < 0.06) continue;
          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap));
        }
      }
      dots = new Float32Array(tmp);
      count = tmp.length / 7;

      grainTile = document.createElement("canvas");
      grainTile.width = 256;
      grainTile.height = 256;
      const g = grainTile.getContext("2d");
      if (g) {
        const id = g.createImageData(256, 256);
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255;
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255;
        }
        g.putImageData(id, 0, 0);
      }
      awake = true;
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);

      // Galaxy radial glow behind halftone wordmark
      const bgGlow = ctx.createRadialGradient(w * 0.5, h * 0.92, 10, w * 0.5, h * 0.92, w * 0.65);
      bgGlow.addColorStop(0, "rgba(164, 77, 255, 0.18)");
      bgGlow.addColorStop(0.5, "rgba(238, 46, 152, 0.08)");
      bgGlow.addColorStop(1, "rgba(5, 3, 13, 0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, w, h);

      const r = !reduced ? radius : 0;
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.9;
      let moving = false;

      for (let i = 0; i < count; i++) {
        const j = i * 7;
        let x = dots[j];
        let y = dots[j + 1];
        let vx = dots[j + 2];
        let vy = dots[j + 3];
        const hx = dots[j + 4];
        const hy = dots[j + 5];
        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x;
            const dy = hy - ring.y;
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900);
              vx += (dx / d) * f;
              vy += (dy / d) * f;
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r);
          x = s[0];
          y = s[1];
          vx = s[2];
          vy = s[3];
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) {
            moving = true;
          } else {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }
          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        }
        const k = hwfWarmth(x, y, hx, hy, 28);
        ctx.fillStyle =
          k > 0.02
            ? `rgb(${Math.round(ink[0] + (warm[0] - ink[0]) * k)},${Math.round(ink[1] + (warm[1] - ink[1]) * k)},${Math.round(ink[2] + (warm[2] - ink[2]) * k)})`
            : inkHex;
        ctx.beginPath();
        ctx.arc(x, y, dots[j + 6], 0, 6.2832);
        ctx.fill();
      }

      if (grainTile && grain > 0) {
        ctx.globalAlpha = Math.min(1, grain) * 0.08;
        ctx.globalCompositeOperation = "overlay";
        const pattern = ctx.createPattern(grainTile, "repeat");
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      awake = moving || ringAge < 900 || px > -1e4;
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (awake) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      awake = true;
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };

    const toLocal = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      px = p[0];
      py = p[1];
      wake();
    };
    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (reduced) return;
      if ((e.target as HTMLElement).closest("a,button")) return;
      const p = toLocal(e);
      ring = { x: p[0], y: p[1], t: performance.now() };
      wake();
    };

    layout();
    draw(performance.now());
    wake();

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(root);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) wake();
    });
    io.observe(root);

    let alive = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return;
        layout();
        wake();
      });
    }

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <footer
      ref={rootRef}
      className="hwf-root border-t border-[#A44DFF]/20"
      style={
        {
          minHeight: height,
          "--hwf-bg": background,
          "--hwf-ink": inkHex,
          "--hwf-sans": BODY_STACK,
        } as React.CSSProperties
      }
      aria-label="Site Footer"
    >
      <style>{HWF_CSS}</style>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hwf-sr">{wordmark}</span>

      <div className="hwf-top">
        {/* IEEE EMBS IIT Brand & Socials (from 60s & Email Template) */}
        <div className="hwf-brand">
          <a href="https://embs.iit.ac.lk/" target="_blank" rel="noopener noreferrer" className="inline-block">
            <img
              src="/logos/ieee-embs-white.png"
              alt="IEEE EMBS Student Branch Chapter of IIT"
              className="h-9 w-auto object-contain"
            />
          </a>
          <p>
            Project Alpha, an interactive QR-code scavenger hunt and mystery experience by IEEE EMBS Student Branch Chapter of IIT.
          </p>
          <div className="flex items-center gap-2.5">
            {[
              {
                label: "Instagram",
                href: "https://instagram.com/ieeeembs_iit",
                icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                ),
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/company/ieeeembssbciit/",
                icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                ),
              },
              {
                label: "YouTube",
                href: "https://www.youtube.com/@ieeeembs_iit",
                icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2.5" y="5" width="19" height="14" rx="4" />
                    <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
                  </svg>
                ),
              },
              {
                label: "TikTok",
                href: "https://tiktok.com/@ieeeembs_iit",
                icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                ),
              },
            ].map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`IEEE EMBS IIT on ${soc.label}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A44DFF]/30 bg-[#141024]/80 text-[#E8E6F4] transition-colors hover:border-[#EE2E98] hover:text-[#EE2E98]"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <nav className="hwf-col" key={col.title} aria-label={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.onClick ? (
                    <button type="button" onClick={l.onClick}>
                      {l.label}
                    </button>
                  ) : (
                    <a
                      href={l.href || "#"}
                      target={l.external ? "_blank" : undefined}
                      rel={l.external ? "noopener noreferrer" : undefined}
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="hwf-rule">
        <span>© 2026 IEEE EMBS Student Branch Chapter · IIT</span>
        <button
          type="button"
          className="hwf-up"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
