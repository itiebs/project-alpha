"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import * as THREE from "@/lib/three/three.module.min.js";
import { RoomEnvironment } from "@/lib/three/RoomEnvironment.js";
import type { MemberTier, TeamMember } from "@/data/team";

export type Pt = [number, number];

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

export function clipRect(poly: Pt[], w: number, h: number) {
  const edges: [(p: Pt) => boolean, (a: Pt, b: Pt) => Pt][] = [
    [
      (p) => p[0] >= 0,
      (a, b) => {
        const t = (0 - a[0]) / (b[0] - a[0]);
        return [0, a[1] + t * (b[1] - a[1])];
      },
    ],
    [
      (p) => p[0] <= w,
      (a, b) => {
        const t = (w - a[0]) / (b[0] - a[0]);
        return [w, a[1] + t * (b[1] - a[1])];
      },
    ],
    [
      (p) => p[1] >= 0,
      (a, b) => {
        const t = (0 - a[1]) / (b[1] - a[1]);
        return [a[0] + t * (b[0] - a[0]), 0];
      },
    ],
    [
      (p) => p[1] <= h,
      (a, b) => {
        const t = (h - a[1]) / (b[1] - a[1]);
        return [a[0] + t * (b[0] - a[0]), h];
      },
    ],
  ];
  let out = poly;
  for (const [inside, cut] of edges) {
    const src = out;
    out = [];
    for (let i = 0; i < src.length; i++) {
      const a = src[i];
      const b = src[(i + 1) % src.length];
      const ia = inside(a);
      const ib = inside(b);
      if (ia) out.push(a);
      if (ia !== ib) out.push(cut(a, b));
    }
    if (!out.length) break;
  }
  return out;
}

export function area(poly: Pt[]) {
  let s = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return Math.abs(s) / 2;
}

export function shatter(w: number, h: number, cx: number, cy: number, seed = 7) {
  const r = rng(seed);
  const spokes = 14;
  const reach = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) * 1.05;
  const rings = [0, 0.045, 0.1, 0.17, 0.26, 0.37, 0.5, 0.67, 1].map((k) => k * reach);
  const base = r() * Math.PI * 2;
  const ang = rings.map(() =>
    Array.from(
      { length: spokes },
      (_, i) => base + ((i + 0.5 * (r() - 0.5)) / spokes) * Math.PI * 2
    )
  );
  const at = (ri: number, si: number): Pt => {
    const a = ang[ri][si];
    const last = ri === rings.length - 1;
    const rad = last
      ? (rings[ri] / Math.cos(Math.PI / spokes)) * 1.15
      : rings[ri] * (ri === 0 ? 0 : 0.88 + r() * 0.24);
    return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
  };
  const pts = rings.map((_, ri) => {
    const row = Array.from({ length: spokes }, (_, si) => at(ri, si));
    row.push(row[0]);
    return row;
  });
  const shards: Pt[][] = [];
  for (let ri = 0; ri < rings.length - 1; ri++) {
    for (let si = 0; si < spokes; si++) {
      const poly =
        ri === 0
          ? [pts[0][0], pts[1][si], pts[1][si + 1]]
          : [pts[ri][si], pts[ri + 1][si], pts[ri + 1][si + 1], pts[ri][si + 1]];
      const c = clipRect(poly, w, h);
      if (c.length >= 3 && area(c) > 1e-5) shards.push(c);
    }
  }
  return shards;
}

export function strike(t: number) {
  const crack = t < 0 ? 0 : Math.min(1, t / 0.32);
  const burst = t < 0.42 ? 0 : Math.min(1, (t - 0.42) / 1.8);
  const reform = t < 1.95 ? 0 : Math.min(1, (t - 1.95) / 0.55);
  return { crack, burst, reform, done: t >= 2.5 };
}

const FRAMES = [
  { x: 0, y: 0.08, z: 0, s: 1 },
  { x: 3.9, y: -0.04, z: -0.4, s: 0.96 },
  { x: 7.7, y: 0.14, z: -0.7, s: 0.92 },
  { x: 11.4, y: -0.02, z: -0.35, s: 0.96 },
  { x: 15.0, y: 0.72, z: -2.6, s: 0.65 },
  { x: 18.0, y: -0.24, z: -1.8, s: 0.78 },
];
const SPAN = 21.4;
const PANE = { w: 2.7, h: 3.5, d: 0.3, rim: 0.2, round: 0.16 };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function roundedRect(w: number, h: number, r: number, path: any = new THREE.Shape()) {
  const x = -w / 2;
  const y = -h / 2;
  path.moveTo(x + r, y);
  path.lineTo(x + w - r, y);
  path.quadraticCurveTo(x + w, y, x + w, y + r);
  path.lineTo(x + w, y + h - r);
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  path.lineTo(x + r, y + h);
  path.quadraticCurveTo(x, y + h, x, y + h - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
  return path;
}

function drawMemberCardCanvas(
  canvas: HTMLCanvasElement,
  member: TeamMember,
  img?: HTMLImageElement
) {
  const W = 540;
  const H = 700;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isExco = member.tier === "EXCO";

  // Background cosmic gradient
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, isExco ? "#1B1038" : "#0E162B");
  bg.addColorStop(0.55, "#0B0718");
  bg.addColorStop(1, "#04030A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Radial accent behind portrait
  const aura = ctx.createRadialGradient(W * 0.5, H * 0.36, 20, W * 0.5, H * 0.36, W * 0.65);
  aura.addColorStop(0, isExco ? "rgba(238, 46, 152, 0.36)" : "rgba(58, 232, 255, 0.30)");
  aura.addColorStop(0.55, "rgba(164, 77, 255, 0.14)");
  aura.addColorStop(1, "rgba(4, 3, 10, 0)");
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, W, H);

  if (img && img.naturalWidth > 0) {
    const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (W - dw) * 0.5;
    const dy = 0;
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    // Stylized minimal portrait silhouette for un-uploaded committee slots
    ctx.save();
    ctx.fillStyle = "rgba(232, 230, 244, 0.14)";
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 0.36, 76, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.68, 138, 120, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Bottom dark gradient scrim for crisp readable Name & Position tag
  const scrim = ctx.createLinearGradient(0, H * 0.55, 0, H);
  scrim.addColorStop(0, "rgba(4, 3, 10, 0)");
  scrim.addColorStop(0.45, "rgba(4, 3, 10, 0.72)");
  scrim.addColorStop(1, "rgba(4, 3, 10, 0.96)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, H * 0.55, W, H * 0.45);

  // Tier Tag Pill (EXCO vs COMMITTEE)
  const pillText = isExco ? "EXCO" : "COMMITTEE";
  ctx.font = '600 18px "Inter Tight", Arial, sans-serif';
  const tw = ctx.measureText(pillText).width;
  const px = 28;
  const py = H - 134;
  const pw = tw + 28;
  const ph = 32;

  ctx.fillStyle = isExco ? "rgba(238, 46, 152, 0.25)" : "rgba(58, 232, 255, 0.22)";
  ctx.strokeStyle = isExco ? "rgba(238, 46, 152, 0.85)" : "rgba(58, 232, 255, 0.85)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.textBaseline = "middle";
  ctx.fillText(pillText, px + 14, py + ph * 0.52);

  // Member Name
  ctx.font = '600 32px "Inter Tight", Arial, sans-serif';
  ctx.fillStyle = "#FFFFFF";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(member.name, 28, H - 64, W - 56);

  // Member Position
  ctx.font = '500 19px "Inter Tight", Arial, sans-serif';
  ctx.fillStyle = isExco ? "#FFB65C" : "#C4BED6";
  ctx.fillText(member.position, 28, H - 30, W - 56);
}

const CSS =
  ".hgg-root{position:relative;display:grid;width:100%;overflow:hidden;background:radial-gradient(120% 90% at 50% 32%,#1A1034 0%,#090616 58%,#04030A 100%);color:#E8E6F4;grid-template:minmax(0,1fr) auto/minmax(0,1fr);" +
  "--g:clamp(20px,4vw,56px);isolation:isolate;touch-action:pan-y}" +
  ".hgg-canvas{grid-area:1/1/3/2;width:100%;height:100%;display:block;cursor:grab;z-index:0}" +
  ".hgg-canvas:active{cursor:grabbing}" +
  ".hgg-copy{grid-area:2/1/3/2;z-index:1;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;padding:72px var(--g) var(--g);pointer-events:none;" +
  "background:linear-gradient(to top,rgba(4,3,10,.96) 0%,rgba(4,3,10,.76) 48%,rgba(4,3,10,0) 100%)}" +
  ".hgg-text{display:grid;gap:10px;max-width:760px}" +
  ".hgg-title{margin:0;font-weight:500;font-size:clamp(32px,4.8vw,64px);line-height:.98;letter-spacing:-.015em;text-transform:uppercase}" +
  ".hgg-caption{margin:0;font-size:15px;line-height:1.45;color:#C4BED6;max-width:44ch}" +
  ".hgg-controls{display:flex;flex-direction:column;align-items:flex-end;gap:12px;pointer-events:auto}" +
  "@media (max-width:768px){.hgg-controls{align-items:flex-start}}" +
  "@media (prefers-reduced-motion:reduce){.hgg-canvas{cursor:default}}";

export interface HangingGlassGalleryProps {
  members: TeamMember[];
  autoPlay?: boolean;
  height?: string;
  className?: string;
  style?: CSSProperties;
}

export default function HangingGlassGallery({
  members,
  autoPlay = true,
  height = "min(92svh, 820px)",
  className,
  style,
}: HangingGlassGalleryProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [filter, setFilter] = useState<"ALL" | MemberTier>("ALL");
  const [activeMemberIdx, setActiveMemberIdx] = useState(0);

  const visibleMembers = useMemo(() => {
    if (filter === "ALL") return members;
    return members.filter((m) => m.tier === filter);
  }, [members, filter]);

  useEffect(() => {
    setActiveMemberIdx(0);
  }, [filter]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || visibleMembers.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let gl: any;
    try {
      gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }

    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.setClearColor(0x000000, 0);
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x060410, 8, 18);

    const pmrem = new THREE.PMREMGenerator(gl);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0.1, 6.1);

    scene.add(new THREE.AmbientLight(0xd8ccff, 1.35));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-3, 5, 6);
    scene.add(key);
    const rimMagenta = new THREE.DirectionalLight(0xee2e98, 1.1);
    rimMagenta.position.set(5, -2, 3);
    scene.add(rimMagenta);

    // Create CanvasTextures with Name + Position + Tier Tag baked cleanly onto each portrait pane
    let disposed = false;
    const textures = visibleMembers.map((m) => {
      const c = document.createElement("canvas");
      drawMemberCardCanvas(c, m);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
      if (m.src) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (disposed) return;
          drawMemberCardCanvas(c, m, img);
          t.needsUpdate = true;
        };
        img.src = m.src;
      }
      return t;
    });

    const n = textures.length;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const disposables: { dispose(): void }[] = [];
    const keep = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);

    const outerW = PANE.w + PANE.rim * 2;
    const outerH = PANE.h + PANE.rim * 2;
    const ringShape = roundedRect(outerW, outerH, PANE.round);
    ringShape.holes.push(roundedRect(PANE.w, PANE.h, 0.02, new THREE.Path()));
    const bevel = { bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 3 };
    const ringGeo = keep(new THREE.ExtrudeGeometry(ringShape, { depth: PANE.d, ...bevel, curveSegments: 6 }));
    ringGeo.translate(0, 0, -PANE.d / 2);

    const ringMat = keep(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.03,
        transparent: true,
        opacity: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        envMapIntensity: 3.2,
        depthWrite: false,
      })
    );
    const rimGeo = keep(new THREE.EdgesGeometry(ringGeo, 28));
    const rimMat = keep(new THREE.LineBasicMaterial({ color: 0xd9ccff, transparent: true, opacity: 0.52 }));
    const sheetGeo = keep(new THREE.ShapeGeometry(roundedRect(outerW, outerH, PANE.round), 6));
    const sheetMat = keep(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.02,
        transparent: true,
        opacity: 0.08,
        clearcoat: 1,
        envMapIntensity: 2.2,
        depthWrite: false,
      })
    );
    const photoGeo = keep(new THREE.PlaneGeometry(PANE.w, PANE.h));
    const clampGeo = keep(new THREE.BoxGeometry(0.32, 0.42, PANE.d + 0.2));
    const clampMat = keep(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.04,
        transparent: true,
        opacity: 0.28,
        clearcoat: 1,
        envMapIntensity: 3,
        depthWrite: false,
      })
    );
    const clampEdgeGeo = keep(new THREE.EdgesGeometry(clampGeo));
    const capGeo = keep(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 12));
    const capMat = keep(new THREE.MeshStandardMaterial({ color: 0xd8dce3, metalness: 0.9, roughness: 0.25 }));
    const wireMat = keep(new THREE.LineBasicMaterial({ color: 0xa44dff, transparent: true, opacity: 0.35 }));
    const crackMat = keep(new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
    const sideMat = keep(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        emissive: 0x3b1f5e,
        metalness: 0,
        roughness: 0.04,
        transparent: true,
        opacity: 0.78,
        clearcoat: 1,
        envMapIntensity: 2.4,
      })
    );

    type Frame = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      group: any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      photo: any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      photoMat: any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      glass: any;
      img: number;
      sway: number;
      lean: number;
      hit?: {
        t0: number;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        shards: any[];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        vel: any[];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        spin: any[];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        crack: any;
        next: number;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        faceMat: any;
      };
    };

    const frames: Frame[] = FRAMES.map((f, i) => {
      const group = new THREE.Group();
      group.scale.setScalar(f.s);
      const img = i % n;
      const photoMat = keep(new THREE.MeshBasicMaterial({ map: textures[img] }));
      const photo = new THREE.Mesh(photoGeo, photoMat);
      photo.userData.frame = i;
      group.add(photo);

      const glass = new THREE.Group();
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.renderOrder = 2;
      glass.add(ring);
      glass.add(new THREE.LineSegments(rimGeo, rimMat));
      for (const z of [PANE.d / 2 + 0.036, -PANE.d / 2 - 0.036]) {
        const sheet = new THREE.Mesh(sheetGeo, sheetMat);
        sheet.position.z = z;
        sheet.renderOrder = 3;
        glass.add(sheet);
      }
      group.add(glass);

      const top = outerH / 2;
      for (const sx of [-1, 1]) {
        const x = sx * PANE.w * 0.34;
        const clamp = new THREE.Mesh(clampGeo, clampMat);
        clamp.position.set(x, top - 0.08, 0);
        clamp.renderOrder = 4;
        group.add(clamp);

        const clampEdges = new THREE.LineSegments(clampEdgeGeo, rimMat);
        clampEdges.position.copy(clamp.position);
        group.add(clampEdges);

        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.set(x, top + 0.2, 0);
        group.add(cap);

        const wg = keep(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(x, top + 0.27, 0),
            new THREE.Vector3(x * 0.55, 40, 0),
          ])
        );
        group.add(new THREE.Line(wg, wireMat));
      }
      scene.add(group);
      return { group, photo, photoMat, glass, img, sway: i * 1.7, lean: 0 };
    });

    const strikeFrame = (fr: Frame, u: number, v: number, t0: number) => {
      if (fr.hit) return;
      const cx = u * PANE.w;
      const cy = v * PANE.h;
      const polys = shatter(PANE.w, PANE.h, cx, cy, Math.floor(t0 * 1000));
      const next = (fr.img + FRAMES.length) % n === fr.img ? (fr.img + 1) % n : (fr.img + FRAMES.length) % n;
      const faceMat = new THREE.MeshBasicMaterial({ map: textures[fr.img], transparent: true });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const crackPts: any[] = [];
      const shards = polys.map((poly) => {
        const shape = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x, y)));
        const g = new THREE.ExtrudeGeometry(shape, { depth: PANE.d * 0.85, bevelEnabled: false });
        const uv = g.getAttribute("uv");
        const pos = g.getAttribute("position");
        for (let k = 0; k < uv.count; k++) uv.setXY(k, pos.getX(k) / PANE.w, pos.getY(k) / PANE.h);
        uv.needsUpdate = true;

        let mx = 0;
        let my = 0;
        for (const [x, y] of poly) {
          mx += x;
          my += y;
        }
        mx /= poly.length;
        my /= poly.length;
        g.translate(-mx, -my, -PANE.d * 0.4);

        const m = new THREE.Mesh(g, [faceMat, sideMat]);
        m.position.set(mx - PANE.w / 2, my - PANE.h / 2, 0.02);
        m.userData.home = m.position.clone();
        for (let k = 0; k < poly.length; k++) {
          const a = poly[k];
          const b = poly[(k + 1) % poly.length];
          crackPts.push(
            new THREE.Vector3(a[0] - PANE.w / 2, a[1] - PANE.h / 2, 0.1),
            new THREE.Vector3(b[0] - PANE.w / 2, b[1] - PANE.h / 2, 0.1)
          );
        }
        m.visible = false;
        fr.group.add(m);
        return m;
      });
      const crackGeo = new THREE.BufferGeometry().setFromPoints(crackPts);
      const crack = new THREE.LineSegments(crackGeo, crackMat);
      fr.group.add(crack);

      const r = rng(Math.floor(t0 * 997) + 3);
      const vel = shards.map((m) => {
        const dx = m.position.x - (cx - PANE.w / 2);
        const dy = m.position.y - (cy - PANE.h / 2);
        const dist = Math.hypot(dx, dy) + 0.15;
        const push = 1.5 / (0.45 + dist);
        return new THREE.Vector3(
          (dx / dist) * push * (0.6 + r() * 0.7),
          (dy / dist) * push * (0.5 + r() * 0.7) + 0.35,
          (0.5 + r() * 1.4) * (1.6 / (0.6 + dist))
        );
      });
      const spin = shards.map(
        () => new THREE.Vector3((r() - 0.5) * 5, (r() - 0.5) * 5, (r() - 0.5) * 3.5)
      );
      fr.hit = { t0, shards, vel, spin, crack, next, faceMat };
    };

    let W = 1;
    let H = 1;
    let narrow = false;
    const ro = new ResizeObserver(([e]) => {
      W = Math.max(1, e.contentRect.width);
      H = Math.max(1, e.contentRect.height);
      gl.setSize(W, H, false);
      camera.aspect = W / H;
      camera.fov = camera.aspect < 0.8 ? 58 : 42;
      camera.position.z = camera.aspect < 0.8 ? 8.4 : camera.aspect < 1.2 ? 7.4 : 6.1;
      narrow = camera.aspect < 1.1;
      camera.updateProjectionMatrix();
    });
    ro.observe(canvas);

    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2(9, 9);
    const st = {
      pan: 0,
      vel: 0,
      drag: false,
      downX: 0,
      lastX: 0,
      moved: 0,
      touched: false,
      nextAuto: 2.4,
      hover: -1,
      px: 0,
      py: 0,
      cx: 0,
      cy: 0,
    };

    const pick = (x: number, y: number) => {
      ndc.set((x / W) * 2 - 1, -(y / H) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hits = ray.intersectObjects(
        frames.map((f) => f.photo),
        false
      );
      return hits.length && hits[0].uv
        ? { i: hits[0].object.userData.frame as number, u: hits[0].uv.x, v: hits[0].uv.y }
        : null;
    };

    const down = (e: PointerEvent) => {
      st.drag = true;
      st.touched = true;
      st.downX = st.lastX = e.clientX;
      st.moved = 0;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const p = pick(e.offsetX, e.offsetY);
      st.hover = p ? p.i : -1;
      st.px = (e.offsetX / W) * 2 - 1;
      st.py = (e.offsetY / H) * 2 - 1;
      canvas.style.cursor = p && !st.drag ? "pointer" : "";
      if (!st.drag) return;
      const dx = e.clientX - st.lastX;
      st.lastX = e.clientX;
      st.moved += Math.abs(dx);
      st.pan -= dx * 0.012;
      st.vel = -dx * 0.6;
    };
    const up = (e: PointerEvent) => {
      st.drag = false;
      if (st.moved < 6) {
        const p = pick(e.offsetX, e.offsetY);
        if (p) strikeFrame(frames[p.i], p.u, p.v, clock);
      }
    };
    const onCancel = () => {
      st.drag = false;
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", onCancel);

    let clock = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;
    let lastReportedImg = -1;

    const frame = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      const still = reduce.matches;

      if (!st.drag) {
        st.vel *= Math.exp(-dt * 3);
        st.pan += (still ? 0 : (st.touched ? 0.05 : narrow ? 0.06 : 0.12) * dt) + st.vel * dt * 0.02;
      }

      st.cx += ((still ? 0 : st.px) - st.cx) * Math.min(1, dt * 3);
      st.cy += ((still ? 0 : st.py) - st.cy) * Math.min(1, dt * 3);
      camera.position.x = st.cx * 0.35;
      camera.position.y = 0.1 - st.cy * 0.2;
      camera.lookAt(camera.position.x * 0.5, 0.1, -2);

      let nearest = 0;
      let nearestD = Infinity;
      let front = 0;
      let frontD = Infinity;

      frames.forEach((fr, i) => {
        const f = FRAMES[i];
        const x = ((((f.x - st.pan * 3) % SPAN) + SPAN * 1.5) % SPAN) - SPAN / 2;
        const sw = still ? 0 : Math.sin(clock * 0.7 + fr.sway);
        fr.lean += ((st.hover === i && !fr.hit ? 1 : 0) - fr.lean) * (still ? 1 : Math.min(1, dt * 6));
        const yaw = (-0.5 + x * -0.04 + sw * 0.06) * (1 - fr.lean * 0.85);
        fr.group.position.set(x, f.y + sw * 0.04, f.z + fr.lean * 0.45);
        fr.group.rotation.set(0.04 * sw, yaw, 0.02 * sw * (1 - fr.lean));

        const d = Math.abs(x) + Math.abs(f.z) * 0.6;
        if (d < nearestD && !fr.hit) {
          nearestD = d;
          nearest = i;
        }
        if (d < frontD) {
          frontD = d;
          front = i;
        }

        if (fr.hit) {
          const s = strike(still ? 2.6 : clock - fr.hit.t0);
          const h = fr.hit;
          crackMat.opacity = Math.max(0.0001, s.crack * (1 - s.burst * 4));
          h.crack.visible = s.burst < 0.25;
          if (s.burst > 0) {
            fr.photoMat.map = textures[h.next];
            fr.glass.visible = s.reform > 0;
            fr.glass.scale.setScalar(0.96 + 0.04 * s.reform);
            const k = s.burst;
            const tt = k * 1.8;
            const travel = (1 - Math.exp(-2.6 * tt)) / 2.6;
            const fade = 1 - Math.max(0, (k - 0.62) / 0.38);
            h.shards.forEach((m, j) => {
              m.visible = k < 1;
              const home = m.userData.home;
              m.position.set(
                home.x + h.vel[j].x * travel * 2.2,
                home.y + h.vel[j].y * travel * 2.2 - 1.5 * tt * tt * 0.5,
                home.z + h.vel[j].z * travel * 2.4
              );
              m.rotation.set(h.spin[j].x * travel * 2, h.spin[j].y * travel * 2, h.spin[j].z * travel * 2);
              m.material[0].opacity = fade;
            });
            sideMat.opacity = 0.78 * fade;
          } else {
            h.shards.forEach((m) => (m.visible = false));
          }
          if (s.done) {
            h.shards.forEach((m) => {
              fr.group.remove(m);
              m.geometry.dispose();
            });
            fr.group.remove(h.crack);
            h.crack.geometry.dispose();
            h.faceMat.dispose();
            fr.img = h.next;
            fr.hit = undefined;
            fr.glass.visible = true;
            fr.glass.scale.setScalar(1);
            sideMat.opacity = 0.78;
          }
        }
      });

      const activeFrame = st.hover >= 0 ? frames[st.hover] : frames[front];
      if (activeFrame && activeFrame.img !== lastReportedImg) {
        lastReportedImg = activeFrame.img;
        setActiveMemberIdx(activeFrame.img);
      }

      if (autoPlay && !st.touched && !still && clock > st.nextAuto) {
        st.nextAuto = clock + 5.8;
        strikeFrame(frames[nearest], 0.46, 0.58, clock);
      }

      gl.render(scene, camera);
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", onCancel);
      frames.forEach((f) => {
        f.hit?.shards.forEach((m) => m.geometry.dispose());
        f.hit?.crack.geometry.dispose();
        f.hit?.faceMat.dispose();
      });
      disposables.forEach((d) => d.dispose());
      envTex.dispose();
      pmrem.dispose();
      textures.forEach((t) => t.dispose());
      gl.dispose();
    };
  }, [visibleMembers, autoPlay]);

  const activeMember = visibleMembers[activeMemberIdx] ?? visibleMembers[0];

  return (
    <div
      ref={rootRef}
      className={"hgg-root" + (className ? " " + className : "")}
      style={{ minHeight: height, height, ...style }}
    >
      <style>{CSS}</style>
      <canvas ref={canvasRef} className="hgg-canvas" aria-hidden="true" />

      <div className="hgg-copy">
        <div className="hgg-text">
          <h2 className="hgg-title">THE ORGANIZING TEAM</h2>
          <p className="hgg-caption">
            Drag to pan, or click any glass pane to shatter it and reveal the next EXCO or Committee member behind the glass.
          </p>
        </div>

        <div className="hgg-controls">
          {/* Active Member Glass Tag */}
          {activeMember && (
            <div className="glass-chip flex flex-wrap items-center gap-2.5 px-4 py-2 text-[13px]">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.06em] uppercase ${
                  activeMember.tier === "EXCO"
                    ? "bg-[#EE2E98]/25 text-[#FFB65C]"
                    : "bg-[#3AE8FF]/20 text-[#3AE8FF]"
                }`}
              >
                {activeMember.tier}
              </span>
              <span className="font-medium text-[#FFFFFF]">{activeMember.name}</span>
              <span className="text-[#C4BED6]">{activeMember.position}</span>
              <span className="tabular-nums text-[#8E88A6]">
                {String(activeMemberIdx + 1).padStart(2, "0")} /{" "}
                {String(visibleMembers.length).padStart(2, "0")}
              </span>
            </div>
          )}

          {/* Filter: All (15) / EXCO (7) / Committee (8) */}
          <div
            role="group"
            aria-label="Filter team members"
            className="inline-flex items-center rounded-full border border-[#A44DFF]/30 bg-[#090616]/85 p-1 backdrop-blur-md"
          >
            {(
              [
                { id: "ALL", label: "All (15)" },
                { id: "EXCO", label: "EXCO (7)" },
                { id: "Committee", label: "Committee (8)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors duration-200 ${
                  filter === tab.id
                    ? "bg-[#E8E6F4] text-[#04030A]"
                    : "text-[#C4BED6] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
