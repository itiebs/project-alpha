"use client";

import { useEffect, useRef } from "react";
import type { HeroInteractionState } from "@/types/hero";

interface SpaceWarpCanvasProps {
  interactionRef: React.MutableRefObject<HeroInteractionState>;
  isVisibleRef: React.MutableRefObject<boolean>;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;

  varying vec2 v_uv;

  uniform vec2  u_res;
  uniform float u_time;
  uniform vec2  u_mouse;
  uniform vec2  u_mouseVel;
  uniform float u_boost;
  uniform float u_gravity;
  uniform float u_prism;
  uniform float u_preset;
  uniform float u_cursorGlow;
  uniform float u_depthZoom;
  uniform vec4  u_shockwaves[4];

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = m * p * 2.04 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  float ridgedStreaks(vec2 p) {
    float sum = 0.0;
    float amp = 0.54;
    float weight = 1.0;
    for (int i = 0; i < 5; i++) {
      float n = vnoise(p);
      float r = 1.0 - abs(n * 2.0 - 1.0);
      r *= r;
      r *= weight;
      weight = clamp(r * 1.9, 0.14, 1.0);
      sum += r * amp;
      p = vec2(p.x * 1.82 + 11.4, p.y * 2.42 + 8.3);
      amp *= 0.48;
    }
    return sum;
  }

  mat2 rot2d(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  vec3 acesFilm(vec3 x) {
    float a = 2.51;
    float b = 0.03;
    float c = 2.43;
    float d = 0.59;
    float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  vec3 renderHyperspace(vec2 uv, float t) {
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 vib = vec2(sin(t * 53.0), cos(t * 47.0)) * (0.0022 * u_boost);
    p = (p + vib) * (1.0 - u_boost * 0.065 - u_depthZoom * 0.035);

    vec2 mouseP = u_mouse * 0.5 * vec2(aspect, 1.0);
    vec2 toMouse = p - mouseP;
    float mDist = length(toMouse);
    float gravEnv = exp(-mDist * mDist * 6.5) * u_gravity;

    vec2 warpDisp = -normalize(toMouse + vec2(0.0001)) * (gravEnv * 0.036)
                    + u_mouseVel * (gravEnv * 0.055);
    float shockBright = 0.0;

    for (int i = 0; i < 4; i++) {
      vec4 sw = u_shockwaves[i];
      if (sw.w > 0.005 && sw.z < 1.8) {
        vec2 swP = (sw.xy - 0.5) * vec2(aspect, 1.0);
        vec2 dVec = p - swP;
        float d = length(dVec);
        float radius = sw.z * 0.92;
        float ring = exp(-pow((d - radius) * 14.0, 2.0)) * sw.w * (1.0 - sw.z / 1.8);
        warpDisp += normalize(dVec + vec2(0.0001)) * (ring * 0.045);
        shockBright += ring;
      }
    }

    vec2 pWarped = p + warpDisp;

    vec3 col = mix(vec3(0.015, 0.011, 0.039), vec3(0.039, 0.023, 0.094), smoothstep(0.95, 0.15, length(p)));
    vec2 nebUV = pWarped * 1.45 - u_mouse * 0.05;
    float n1 = fbm(nebUV + vec2(0.0, t * 0.014));
    float n2 = fbm(nebUV * 2.15 + vec2(n1 * 0.65, -t * 0.01));
    col += vec3(0.149, 0.051, 0.258) * smoothstep(0.38, 0.88, n1) * 0.58;
    col += vec3(0.22, 0.04, 0.24) * smoothstep(0.52, 0.92, n2) * 0.26;

    float angle = 0.541052 + u_mouse.x * 0.048;
    vec2 wp = rot2d(angle) * pWarped;
    float stretch = 1.0 + u_boost * 1.65;
    float flow = t * 0.68;

    vec2 pDust = wp - u_mouse * 0.09;
    float riftWave = sin(pDust.x * 2.1 - flow * 0.4) * 0.016;
    float centralRift = exp(-pow((pDust.y - riftWave) * 14.5, 2.0));
    float dustDetail = ridgedStreaks(vec2(pDust.x * (0.85 / stretch) - flow * 0.6, pDust.y * 16.0 + 3.7));
    float dustMask = clamp(centralRift * 0.78 + smoothstep(0.58, 0.94, dustDetail) * 0.45, 0.0, 0.86);
    float dustAtten = 1.0 - dustMask * 0.74;

    float warmGain = (u_preset > 0.5 && u_preset < 1.5) ? 1.32 : (u_preset > 1.5 ? 0.78 : 1.0);
    float coolGain = (u_preset > 1.5) ? 1.32 : ((u_preset > 0.5 && u_preset < 1.5) ? 0.82 : 1.0);

    vec2 pMid = wp - u_mouse * 0.11;
    float sheetWarp = fbm(vec2(pMid.x * 0.9 - flow * 0.45, pMid.y * 4.5)) * 0.08;
    float upperBand = exp(-pow((pMid.y + 0.165 + sheetWarp) * 4.3, 2.0));
    float lowerBand = exp(-pow((pMid.y - 0.165 + sheetWarp) * 4.2, 2.0));

    float midRidge = ridgedStreaks(vec2(pMid.x * (1.05 / stretch) - flow * 0.98, pMid.y * 19.0));

    vec3 colViolet  = vec3(0.482, 0.208, 1.000);
    vec3 colMagenta = vec3(0.933, 0.180, 0.596);
    vec3 colCyan    = vec3(0.227, 0.910, 1.000);
    vec3 colUpper = mix(colViolet, colMagenta, smoothstep(0.18, 0.68, midRidge));
    colUpper = mix(colUpper, colCyan, smoothstep(0.68, 0.96, midRidge) * 0.62);

    vec3 colCopper = vec3(0.875, 0.353, 0.188);
    vec3 colAmber  = vec3(1.000, 0.714, 0.361);
    vec3 colCoral  = vec3(0.949, 0.439, 0.545);
    vec3 colLower = mix(colCopper, colAmber, smoothstep(0.18, 0.72, midRidge));
    colLower = mix(colLower, colCoral, smoothstep(0.12, -0.14, pMid.y) * 0.42);

    col += colUpper * upperBand * (0.26 + 0.95 * pow(midRidge, 1.32)) * dustAtten * coolGain;
    col += colLower * lowerBand * (0.28 + 0.98 * pow(midRidge, 1.32)) * dustAtten * warmGain;

    vec2 pNear = wp - u_mouse * 0.16;
    float f1 = ridgedStreaks(vec2(pNear.x * (1.75 / stretch) - flow * 1.9, pNear.y * 40.0));
    float f2 = ridgedStreaks(vec2(pNear.x * (2.65 / stretch) - flow * 3.0, pNear.y * 78.0 + 19.3));

    float fil1 = pow(smoothstep(0.40, 0.94, f1), 2.8);
    float fil2 = pow(smoothstep(0.47, 0.96, f2), 3.6);

    float maskUp   = smoothstep(0.08, -0.22, pNear.y) * exp(-pow((pNear.y + 0.155) * 3.6, 2.0));
    float maskDown = smoothstep(-0.08, 0.22, pNear.y) * exp(-pow((pNear.y - 0.155) * 3.6, 2.0));

    vec3 upCore   = mix(vec3(0.42, 0.78, 1.0), vec3(1.0, 0.953, 1.0), smoothstep(0.42, 0.90, f2));
    vec3 downCore = mix(vec3(1.0, 0.76, 0.38), vec3(1.0, 0.97, 0.88), smoothstep(0.42, 0.90, f2));

    float energy = (1.0 + u_boost * 1.05 + gravEnv * 0.42);
    col += upCore * (fil1 * 1.35 + fil2 * 2.5) * maskUp * energy * dustAtten * coolGain;
    col += downCore * (fil1 * 1.40 + fil2 * 2.55) * maskDown * energy * dustAtten * warmGain;

    vec2 astroPos = vec2(u_mouse.x * 0.04, -0.34);
    vec2 dAstro = (p - astroPos) * vec2(1.05, 1.35);
    float halo = exp(-dot(dAstro, dAstro) * 4.2);
    vec3 haloWarm = vec3(1.0, 0.71, 0.36);
    vec3 haloCool = mix(vec3(0.93, 0.18, 0.60), vec3(0.23, 0.91, 1.0), 0.42);
    vec3 haloCol = mix(haloWarm, haloCool, clamp(u_mouse.x * 0.5 + 0.5, 0.0, 1.0));
    col += haloCol * halo * (0.22 + u_boost * 0.14);

    if (u_prism > 0.001) {
      vec2 prismAnchor = vec2(u_mouse.x * 0.16, -0.02 + u_mouse.y * 0.09);
      vec2 pr = rot2d(0.541052 - 0.15 + u_mouse.x * 0.10) * (p - prismAnchor);

      float lenEnv = exp(-pow(pr.x * 1.75, 2.0));
      float tightEnv = exp(-pow(pr.y * 15.5, 2.0));
      float specCoord = pr.y * 11.2 + pr.x * 0.42;

      vec3 prismCol = 0.5 + 0.5 * cos(6.28318 * (specCoord * 0.38 + vec3(0.0, 0.17, 0.39)));
      prismCol = pow(max(prismCol, 0.0), vec3(1.65));

      float hotAnamorphic = exp(-pow(pr.y * 54.0, 2.0)) * exp(-pow(pr.x * 1.3, 2.0));
      col += prismCol * lenEnv * tightEnv * 1.05 * u_prism * (1.0 + u_boost * 0.6);
      col += vec3(0.95, 0.98, 1.0) * hotAnamorphic * 0.55 * u_prism * (1.0 + u_boost * 0.65);

      vec2 ghostPos = -mouseP * 0.65;
      float gDist = length(p - ghostPos);
      float ghostRing = exp(-pow((gDist - 0.15) * 28.0, 2.0)) * 0.24;
      vec3 ghostCol = mix(vec3(0.23, 0.91, 1.0), vec3(0.93, 0.18, 0.60), smoothstep(-0.2, 0.2, p.x - ghostPos.x));
      col += ghostCol * ghostRing * u_prism;
    }

    if (u_cursorGlow > 0.5) {
      float cGlow = exp(-mDist * mDist * 18.0) * (0.16 + length(u_mouseVel) * 0.25);
      vec3 cCol = mix(vec3(1.0, 0.72, 0.38), vec3(0.23, 0.91, 1.0), clamp(u_mouse.x * 0.5 + 0.5, 0.0, 1.0));
      col += cCol * cGlow;
    }
    if (shockBright > 0.001) {
      col += vec3(0.95, 0.75, 1.0) * shockBright * 0.55;
    }

    return col;
  }

  void main() {
    vec2 uv = v_uv;
    vec2 centered = uv - 0.5;
    float radial = length(centered);

    float ca = 0.0011 + radial * 0.0034 + length(u_mouseVel) * 0.011 + u_boost * 0.0068;
    vec2 caDir = normalize(centered + vec2(0.0001)) * ca;

    vec3 col;
    col.r = renderHyperspace(uv + caDir, u_time).r;
    col.g = renderHyperspace(uv, u_time).g;
    col.b = renderHyperspace(uv - caDir, u_time).b;

    col = acesFilm(col * 1.12);
    col = pow(col, vec3(1.0 / 2.2));

    float vig = 1.0 - smoothstep(0.46, 1.24, radial * 1.15);
    col *= mix(0.38, 1.0, vig);

    float grain = hash12(gl_FragCoord.xy + fract(u_time * 19.7) * 431.0) - 0.5;
    col += grain * 0.016;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

const WARP_ANGLE = 0.541052;
const BASE_STARS = 2200;
const BASE_DUST = 1800;
const BASE_NEEDLES = 300;
const BASE_ROCKS = 115;
const MAX_STARS = 3400;
const MAX_DUST = 2880;
const MAX_NEEDLES = 480;
const MAX_ROCKS = 180;
const DENSITY = 1.15;
const SPEED = 0.3;
const GRAVITY = 1.4;
const KNOCK_RADIUS = 220;
const PRISM = 0.95;

const STAR_COLORS = ["180, 232, 255", "255, 255, 255", "255, 236, 198", "226, 204, 255"];
const DUST_COOL = ["238, 46, 152", "164, 77, 255", "58, 232, 255", "255, 243, 255"];
const DUST_WARM = ["255, 182, 92", "255, 225, 153", "223, 90, 48", "242, 112, 139"];
const SPARK_COLORS = ["238, 46, 152", "255, 182, 92", "58, 232, 255", "255, 255, 255"];

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

export default function SpaceWarpCanvas({ interactionRef, isVisibleRef }: SpaceWarpCanvasProps) {
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glCanvas = glCanvasRef.current;
    const fallbackCanvas = fallbackCanvasRef.current;
    const particleCanvas = particleCanvasRef.current;
    if (!glCanvas || !fallbackCanvas || !particleCanvas) return;

    const pCtx = particleCanvas.getContext("2d", { alpha: true });
    if (!pCtx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let gl: WebGLRenderingContext | null = null;
    let glProgram: WebGLProgram | null = null;
    let use2DFallback = false;
    const shockFlat = new Float32Array(16);

    let uniforms: {
      res: WebGLUniformLocation | null;
      time: WebGLUniformLocation | null;
      mouse: WebGLUniformLocation | null;
      mouseVel: WebGLUniformLocation | null;
      boost: WebGLUniformLocation | null;
      gravity: WebGLUniformLocation | null;
      prism: WebGLUniformLocation | null;
      preset: WebGLUniformLocation | null;
      cursorGlow: WebGLUniformLocation | null;
      depthZoom: WebGLUniformLocation | null;
      shockwaves: WebGLUniformLocation | null;
    } | null = null;

    const compileShader = (ctx: WebGLRenderingContext, type: number, src: string) => {
      const sh = ctx.createShader(type);
      if (!sh) throw new Error("Failed to create shader");
      ctx.shaderSource(sh, src);
      ctx.compileShader(sh);
      if (!ctx.getShaderParameter(sh, ctx.COMPILE_STATUS)) {
        const log = ctx.getShaderInfoLog(sh) || "Shader compile error";
        ctx.deleteShader(sh);
        throw new Error(log);
      }
      return sh;
    };

    try {
      gl =
        (glCanvas.getContext("webgl2", { antialias: false, powerPreference: "high-performance" }) as WebGLRenderingContext | null) ||
        (glCanvas.getContext("webgl", { antialias: false, powerPreference: "high-performance" }) as WebGLRenderingContext | null);
      if (!gl) throw new Error("WebGL unavailable");

      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      glProgram = gl.createProgram();
      if (!glProgram) throw new Error("Program creation failed");
      gl.attachShader(glProgram, vs);
      gl.attachShader(glProgram, fs);
      gl.linkProgram(glProgram);
      if (!gl.getProgramParameter(glProgram, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(glProgram) || "Link failed");
      }
      gl.useProgram(glProgram);

      const quad = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

      const aPos = gl.getAttribLocation(glProgram, "a_pos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      uniforms = {
        res: gl.getUniformLocation(glProgram, "u_res"),
        time: gl.getUniformLocation(glProgram, "u_time"),
        mouse: gl.getUniformLocation(glProgram, "u_mouse"),
        mouseVel: gl.getUniformLocation(glProgram, "u_mouseVel"),
        boost: gl.getUniformLocation(glProgram, "u_boost"),
        gravity: gl.getUniformLocation(glProgram, "u_gravity"),
        prism: gl.getUniformLocation(glProgram, "u_prism"),
        preset: gl.getUniformLocation(glProgram, "u_preset"),
        cursorGlow: gl.getUniformLocation(glProgram, "u_cursorGlow"),
        depthZoom: gl.getUniformLocation(glProgram, "u_depthZoom"),
        shockwaves: gl.getUniformLocation(glProgram, "u_shockwaves[0]"),
      };
    } catch {
      use2DFallback = true;
      glCanvas.style.display = "none";
      fallbackCanvas.style.display = "block";
    }

    const rockSprites: HTMLCanvasElement[] = [];
    for (let s = 0; s < 12; s++) {
      const sz = 112;
      const half = sz * 0.5;
      const off = document.createElement("canvas");
      off.width = sz;
      off.height = sz;
      const c = off.getContext("2d");
      if (!c) continue;

      const verts = 9 + Math.floor(Math.random() * 6);
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i < verts; i++) {
        const a = (i / verts) * Math.PI * 2 + rand(-0.15, 0.15);
        const r = half * rand(0.46, 0.86);
        pts.push({ x: half + Math.cos(a) * r, y: half + Math.sin(a) * r });
      }

      c.save();
      c.beginPath();
      c.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y);
      c.closePath();
      c.clip();

      const bodyGrad = c.createRadialGradient(half * 0.88, half * 0.88, 5, half, half, half * 0.95);
      bodyGrad.addColorStop(0, "#2A2534");
      bodyGrad.addColorStop(0.52, "#14111C");
      bodyGrad.addColorStop(1, "#05040A");
      c.fillStyle = bodyGrad;
      c.fillRect(0, 0, sz, sz);

      for (let k = 0; k < 18; k++) {
        const cx = rand(half * 0.28, sz - half * 0.28);
        const cy = rand(half * 0.28, sz - half * 0.28);
        const cr = rand(2.5, 11);
        const cg = c.createRadialGradient(cx - cr * 0.3, cy - cr * 0.3, 0.6, cx, cy, cr);
        cg.addColorStop(0, "rgba(3, 2, 7, 0.92)");
        cg.addColorStop(0.72, "rgba(20, 17, 30, 0.45)");
        cg.addColorStop(1, "rgba(138, 125, 165, 0.32)");
        c.fillStyle = cg;
        c.beginPath();
        c.arc(cx, cy, cr, 0, Math.PI * 2);
        c.fill();
      }

      c.globalCompositeOperation = "screen";
      const rimCool = c.createRadialGradient(sz * 0.86, sz * 0.14, 2, sz * 0.78, sz * 0.22, half * 0.9);
      rimCool.addColorStop(0, "rgba(110, 240, 255, 0.90)");
      rimCool.addColorStop(0.28, "rgba(164, 77, 255, 0.52)");
      rimCool.addColorStop(0.68, "rgba(0, 0, 0, 0)");
      c.fillStyle = rimCool;
      c.fillRect(0, 0, sz, sz);

      const rimWarm = c.createRadialGradient(sz * 0.14, sz * 0.86, 2, sz * 0.22, sz * 0.78, half * 0.9);
      rimWarm.addColorStop(0, "rgba(255, 225, 153, 0.88)");
      rimWarm.addColorStop(0.3, "rgba(223, 90, 48, 0.48)");
      rimWarm.addColorStop(0.7, "rgba(0, 0, 0, 0)");
      c.fillStyle = rimWarm;
      c.fillRect(0, 0, sz, sz);
      c.restore();

      c.beginPath();
      c.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y);
      c.closePath();
      const strokeG = c.createLinearGradient(sz, 0, 0, sz);
      strokeG.addColorStop(0, "rgba(107, 198, 255, 0.82)");
      strokeG.addColorStop(0.45, "rgba(238, 46, 152, 0.22)");
      strokeG.addColorStop(0.55, "rgba(255, 182, 92, 0.22)");
      strokeG.addColorStop(1, "rgba(255, 225, 153, 0.80)");
      c.strokeStyle = strokeG;
      c.lineWidth = 1.6;
      c.stroke();

      rockSprites.push(off);
    }

    const stars = Array.from({ length: MAX_STARS }, (_, i) => {
      const isBright = i < Math.floor(BASE_STARS * 0.02);
      const plane = Math.floor(Math.random() * 6);
      const depth = 0.06 + plane * 0.065;
      return {
        x: rand(-0.62, 0.62),
        y: rand(-0.62, 0.62),
        depth,
        size: isBright ? rand(1.05, 1.32) : rand(0.4, 1.05),
        alpha: isBright ? rand(0.86, 1.0) : rand(0.28, 0.88),
        twinkleSpeed: rand(1.3, 4.8),
        twinklePhase: rand(0, Math.PI * 2),
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        diffraction: isBright,
      };
    });

    const dust = Array.from({ length: MAX_DUST }, () => {
      const plane = Math.floor(Math.random() * 5);
      const depth = 0.28 + plane * 0.22;
      const inStream = Math.random() < 0.86;
      const ySpread = inStream ? (Math.random() - 0.5) * 0.58 * (0.35 + Math.random() * 0.65) : rand(-0.62, 0.62);
      const pal = ySpread < 0 ? DUST_COOL : DUST_WARM;
      return {
        x: rand(-0.82, 0.82),
        y: ySpread,
        ox: 0,
        oy: 0,
        kvx: 0,
        kvy: 0,
        heat: 0,
        depth,
        size: rand(0.6, 1.8) * (0.65 + depth * 0.25),
        speed: rand(0.08, 0.34) * (0.45 + depth * 0.68),
        alpha: rand(0.36, 0.94),
        color: pal[Math.floor(Math.random() * pal.length)],
      };
    });

    const needles = Array.from({ length: MAX_NEEDLES }, () => {
      const plane = Math.floor(Math.random() * 5);
      const depth = 0.35 + plane * 0.2;
      const ySpread = (Math.random() - 0.5) * 0.54;
      const pal = ySpread < 0 ? DUST_COOL : DUST_WARM;
      return {
        x: rand(-0.9, 0.9),
        y: ySpread,
        depth,
        len: rand(26, 165) * (0.55 + depth * 0.45),
        width: rand(0.5, 1.25),
        speed: rand(0.32, 0.95) * (0.55 + depth * 0.52),
        alpha: rand(0.24, 0.84),
        color: pal[Math.floor(Math.random() * pal.length)],
      };
    });

    const rocks = Array.from({ length: MAX_ROCKS }, (_, i) => {
      const isMid = i < 10;
      const depth = isMid ? rand(0.88, 1.22) : rand(0.3, 0.88);
      const size = isMid ? rand(10, 14) : rand(2.2, 10.5);
      return {
        x: rand(-0.84, 0.84),
        y: (Math.random() - 0.5) * 0.58,
        ox: 0,
        oy: 0,
        kvx: 0,
        kvy: 0,
        depth,
        size,
        speed: rand(0.06, 0.24) * (0.5 + depth * 0.65),
        rot: rand(0, Math.PI * 2),
        baseRotSpeed: rand(-0.65, 0.65),
        rotVel: 0,
        alpha: isMid ? rand(0.86, 0.98) : rand(0.7, 0.94),
        sprite: rockSprites[Math.floor(Math.random() * rockSprites.length)],
      };
    }).sort((a, b) => a.depth - b.depth);

    const burstSparks: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      decay: number;
      size: number;
      color: string;
    }[] = [];

    let lastShockTracker = -1;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      glCanvas.width = Math.floor(width * dpr);
      glCanvas.height = Math.floor(height * dpr);
      if (gl) {
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      }

      fallbackCanvas.width = width;
      fallbackCanvas.height = height;

      particleCanvas.width = Math.floor(width * dpr);
      particleCanvas.height = Math.floor(height * dpr);
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render2DFallback = (pointerX: number) => {
      const ctx = fallbackCanvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#04030A";
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(width * 0.5, height * 0.5);
      ctx.rotate(WARP_ANGLE + pointerX * 0.04);
      const diag = Math.hypot(width, height);

      const gUp = ctx.createLinearGradient(0, -height * 0.35, 0, 0);
      gUp.addColorStop(0, "rgba(123, 53, 255, 0)");
      gUp.addColorStop(0.55, "rgba(238, 46, 152, 0.45)");
      gUp.addColorStop(0.85, "rgba(58, 232, 255, 0.35)");
      gUp.addColorStop(1, "rgba(10, 5, 16, 0.9)");
      ctx.fillStyle = gUp;
      ctx.fillRect(-diag, -height * 0.35, diag * 2, height * 0.35);

      const gDown = ctx.createLinearGradient(0, 0, 0, height * 0.35);
      gDown.addColorStop(0, "rgba(10, 5, 16, 0.9)");
      gDown.addColorStop(0.25, "rgba(255, 182, 92, 0.45)");
      gDown.addColorStop(0.6, "rgba(223, 90, 48, 0.38)");
      gDown.addColorStop(1, "rgba(4, 3, 10, 0)");
      ctx.fillStyle = gDown;
      ctx.fillRect(-diag, 0, diag * 2, height * 0.35);
      ctx.restore();
    };

    resize();
    window.addEventListener("resize", resize);

    let lastTime = performance.now();
    let shaderTime = 0;
    let rafId = 0;
    let renderedOnce = false;

    const animate = (now: number) => {
      if (!isVisibleRef.current && renderedOnce) {
        lastTime = now;
        rafId = requestAnimationFrame(animate);
        return;
      }
      renderedOnce = true;

      const dt = prefersReduced ? 0.001 : clamp((now - lastTime) * 0.001, 0.001, 0.05);
      lastTime = now;

      const ptr = interactionRef.current;

      // Spawn burst sparks whenever a new shockwave is emitted
      if (ptr.nextShockIdx !== lastShockTracker) {
        if (lastShockTracker !== -1) {
          const latestIdx = (ptr.nextShockIdx + 3) % 4;
          const sw = ptr.shockwaves[latestIdx];
          if (sw && sw.strength > 0.5) {
            for (let i = 0; i < 48; i++) {
              const a = Math.random() * Math.PI * 2;
              const spd = rand(120, 560);
              burstSparks.push({
                x: sw.px,
                y: sw.py,
                vx: Math.cos(a) * spd,
                vy: Math.sin(a) * spd,
                life: 1.0,
                decay: rand(1.1, 2.2),
                size: rand(0.7, 1.9),
                color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
              });
            }
          }
        }
        lastShockTracker = ptr.nextShockIdx;
      }

      for (let i = 0; i < 4; i++) {
        const sw = ptr.shockwaves[i];
        if (sw.strength > 0.001) {
          sw.age += dt;
          if (sw.age >= 1.8) sw.strength = 0;
        }
        shockFlat[i * 4 + 0] = sw.x;
        shockFlat[i * 4 + 1] = sw.y;
        shockFlat[i * 4 + 2] = sw.age;
        shockFlat[i * 4 + 3] = sw.strength;
      }

      const effectiveSpeed = SPEED * (1.0 + ptr.boost * 2.0 + Math.abs(ptr.scrollSurge) * 1.2);
      shaderTime += dt * effectiveSpeed;

      if (!use2DFallback && gl && glProgram && uniforms) {
        gl.uniform2f(uniforms.res, glCanvas.width, glCanvas.height);
        gl.uniform1f(uniforms.time, shaderTime);
        gl.uniform2f(uniforms.mouse, ptr.x, ptr.y);
        gl.uniform2f(uniforms.mouseVel, ptr.vx * 0.12, ptr.vy * 0.12);
        gl.uniform1f(uniforms.boost, ptr.boost);
        gl.uniform1f(uniforms.gravity, GRAVITY);
        gl.uniform1f(uniforms.prism, PRISM);
        gl.uniform1f(uniforms.preset, 0);
        gl.uniform1f(uniforms.cursorGlow, 1.0);
        gl.uniform1f(uniforms.depthZoom, ptr.depthZoom);
        gl.uniform4fv(uniforms.shockwaves, shockFlat);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (use2DFallback) {
        render2DFallback(ptr.x);
      }

      // Render Layer 2 Particles & 3D Asteroids
      pCtx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const diag = Math.hypot(width, height);
      const angle = WARP_ANGLE + ptr.x * 0.048;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const cosNeg = cosA;
      const sinNeg = -sinA;

      const mDx = ptr.px - cx;
      const mDy = ptr.py - cy;
      const mRotX = mDx * cosNeg - mDy * sinNeg;
      const mRotY = mDx * sinNeg + mDy * cosNeg;
      const mvRotX = ptr.pvx * cosNeg - ptr.pvy * sinNeg;
      const mvRotY = ptr.pvx * sinNeg + ptr.pvy * cosNeg;

      const starCount = Math.min(MAX_STARS, Math.round(BASE_STARS * DENSITY));
      pCtx.globalCompositeOperation = "lighter";
      const zoomScale = 1.0 + ptr.depthZoom * 0.04;
      const nowSec = now * 0.001;

      for (let i = 0; i < starCount; i++) {
        const s = stars[i];
        const sx = cx + s.x * width * 1.14 * zoomScale - ptr.x * 85 * s.depth;
        const sy = cy + s.y * height * 1.14 * zoomScale - ptr.y * 62 * s.depth;
        if (sx < -6 || sx > width + 6 || sy < -6 || sy > height + 6) continue;

        const tw = 0.72 + 0.28 * Math.sin(nowSec * s.twinkleSpeed + s.twinklePhase);
        const a = clamp(s.alpha * tw, 0.08, 1.0);
        pCtx.fillStyle = `rgba(${s.color}, ${a.toFixed(3)})`;
        pCtx.fillRect(sx - s.size * 0.5, sy - s.size * 0.5, s.size, s.size);

        if (s.diffraction) {
          const crossLen = 4.5 + s.size * 2.8;
          pCtx.strokeStyle = `rgba(${s.color}, ${(a * 0.42).toFixed(3)})`;
          pCtx.lineWidth = 0.55;
          pCtx.beginPath();
          pCtx.moveTo(sx - crossLen, sy);
          pCtx.lineTo(sx + crossLen, sy);
          pCtx.moveTo(sx, sy - crossLen);
          pCtx.lineTo(sx, sy + crossLen);
          pCtx.stroke();
        }
      }

      pCtx.save();
      pCtx.translate(cx, cy);
      pCtx.rotate(angle);

      const activeSW: { rx: number; ry: number; radius: number; strength: number }[] = [];
      for (let i = 0; i < 4; i++) {
        const sw = ptr.shockwaves[i];
        if (sw.strength > 0.01 && sw.age < 1.6) {
          const sdx = sw.px - cx;
          const sdy = sw.py - cy;
          activeSW.push({
            rx: sdx * cosNeg - sdy * sinNeg,
            ry: sdx * sinNeg + sdy * cosNeg,
            radius: sw.age * Math.min(width, height) * 0.92,
            strength: sw.strength * (1.0 - sw.age / 1.6),
          });
        }
      }

      const knockRadSq = KNOCK_RADIUS * KNOCK_RADIUS;
      const cursorSpd = Math.hypot(mvRotX, mvRotY);
      const velDamp = Math.exp(-1.45 * dt);
      const posReturn = Math.exp(-0.24 * dt);

      const dustCount = Math.min(MAX_DUST, Math.round(BASE_DUST * DENSITY));
      for (let i = 0; i < dustCount; i++) {
        const d = dust[i];
        d.x += d.speed * effectiveSpeed * dt * 0.24;
        if (d.x > 0.85) {
          d.x = -0.85;
          d.ox = 0;
          d.oy = 0;
          d.kvx = 0;
          d.kvy = 0;
          d.heat = 0;
        }

        let px = d.x * diag - ptr.x * 46 * d.depth + d.ox;
        let py = d.y * diag * 0.72 - ptr.y * 34 * d.depth + d.oy;

        if (ptr.active) {
          const dx = px - mRotX;
          const dy = py - mRotY;
          const distSq = dx * dx + dy * dy;
          if (distSq < knockRadSq) {
            const dist = Math.sqrt(distSq) || 0.001;
            const falloff = 1.0 - dist / KNOCK_RADIUS;
            const f = falloff * falloff;
            const nx = dx / dist;
            const ny = dy / dist;
            const push = GRAVITY * (0.55 + d.depth * 0.7);
            const radialForce = 180 + cursorSpd * 0.42;

            d.kvx += (mvRotX * 0.48 + nx * radialForce) * f * push * dt * 13.0;
            d.kvy += (mvRotY * 0.48 + ny * radialForce) * f * push * dt * 13.0;
            d.heat = Math.min(1.0, d.heat + f * (0.45 + Math.min(cursorSpd * 0.0022, 1.0)));
          }
        }

        for (let s = 0; s < activeSW.length; s++) {
          const sw = activeSW[s];
          const sdx = px - sw.rx;
          const sdy = py - sw.ry;
          const sd = Math.hypot(sdx, sdy) || 0.001;
          const ringDiff = Math.abs(sd - sw.radius);
          if (ringDiff < 75) {
            const rf = (1.0 - ringDiff / 75) * sw.strength;
            d.kvx += (sdx / sd) * rf * 1100 * dt;
            d.kvy += (sdy / sd) * rf * 1100 * dt;
            d.heat = Math.min(1.0, d.heat + rf * 0.9);
          }
        }

        const kSpd = Math.hypot(d.kvx, d.kvy);
        if (kSpd > 1400) {
          const sc = 1400 / kSpd;
          d.kvx *= sc;
          d.kvy *= sc;
        }

        d.ox += d.kvx * dt;
        d.oy += d.kvy * dt;
        d.kvx *= velDamp;
        d.kvy *= velDamp;
        d.ox *= posReturn;
        d.oy *= posReturn;
        d.heat = Math.max(0, d.heat - dt * 1.35);

        px = d.x * diag - ptr.x * 46 * d.depth + d.ox;
        py = d.y * diag * 0.72 - ptr.y * 34 * d.depth + d.oy;
        if (Math.abs(px) > diag * 0.65 || Math.abs(py) > diag * 0.65) continue;

        const baseA = clamp(d.alpha * (0.75 + d.heat * 0.55), 0.1, 1.0);
        const col = d.heat > 0.42 ? "255, 250, 255" : d.color;

        if (kSpd > 28 || ptr.boost > 0.15) {
          const trailX = d.kvx * 0.032 + d.speed * effectiveSpeed * (16 + ptr.boost * 42);
          const trailY = d.kvy * 0.032;
          pCtx.strokeStyle = `rgba(${col}, ${(baseA * 0.85).toFixed(3)})`;
          pCtx.lineWidth = d.size * (0.85 + d.heat * 0.45);
          pCtx.beginPath();
          pCtx.moveTo(px - trailX, py - trailY);
          pCtx.lineTo(px, py);
          pCtx.stroke();
        } else {
          pCtx.fillStyle = `rgba(${col}, ${baseA.toFixed(3)})`;
          pCtx.fillRect(px - d.size * 0.5, py - d.size * 0.5, d.size, d.size);
        }
      }

      const needleCount = Math.min(MAX_NEEDLES, Math.round(BASE_NEEDLES * DENSITY));
      for (let i = 0; i < needleCount; i++) {
        const n = needles[i];
        n.x += n.speed * effectiveSpeed * dt * 0.34;
        if (n.x > 0.95) n.x = -0.95;

        const nx = n.x * diag - ptr.x * 64 * n.depth;
        const ny = n.y * diag * 0.66 - ptr.y * 44 * n.depth;
        const len = n.len * (0.75 + ptr.boost * 1.45 + Math.abs(ptr.scrollSurge) * 0.35);

        if (nx + len < -diag * 0.65 || nx - len > diag * 0.65 || Math.abs(ny) > diag * 0.58) continue;

        const grad = pCtx.createLinearGradient(nx - len, ny, nx, ny);
        grad.addColorStop(0, `rgba(${n.color}, 0)`);
        grad.addColorStop(0.75, `rgba(${n.color}, ${(n.alpha * 0.62).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${clamp(n.alpha * 0.95, 0.1, 1.0).toFixed(3)})`);

        pCtx.strokeStyle = grad;
        pCtx.lineWidth = n.width;
        pCtx.beginPath();
        pCtx.moveTo(nx - len, ny);
        pCtx.lineTo(nx, ny);
        pCtx.stroke();
      }

      pCtx.globalCompositeOperation = "source-over";
      const rockCount = Math.min(MAX_ROCKS, Math.round(BASE_ROCKS * DENSITY));
      const rockDamp = Math.exp(-1.15 * dt);
      const rockReturn = Math.exp(-0.18 * dt);

      for (let i = 0; i < rockCount; i++) {
        const r = rocks[i];
        r.x += r.speed * effectiveSpeed * dt * 0.22;
        if (r.x > 0.88) {
          r.x = -0.88;
          r.ox = 0;
          r.oy = 0;
          r.kvx = 0;
          r.kvy = 0;
          r.rotVel = 0;
        }

        let rx = r.x * diag - ptr.x * 78 * r.depth + r.ox;
        let ry = r.y * diag * 0.68 - ptr.y * 54 * r.depth + r.oy;

        if (ptr.active) {
          const dx = rx - mRotX;
          const dy = ry - mRotY;
          const distSq = dx * dx + dy * dy;
          const rHitRad = KNOCK_RADIUS * 0.95;
          if (distSq < rHitRad * rHitRad) {
            const dist = Math.sqrt(distSq) || 0.001;
            const falloff = 1.0 - dist / rHitRad;
            const f = falloff * falloff;
            const massInv = 1.0 / (0.65 + r.size * 0.08);
            const push = GRAVITY * massInv;
            const nx = dx / dist;
            const ny = dy / dist;

            r.kvx += (mvRotX * 0.36 + nx * (140 + cursorSpd * 0.32)) * f * push * dt * 11.0;
            r.kvy += (mvRotY * 0.36 + ny * (140 + cursorSpd * 0.32)) * f * push * dt * 11.0;

            const cross = nx * mvRotY - ny * mvRotX;
            r.rotVel += clamp(cross * 0.012, -18, 18) * f * push * dt * 8.0;
          }
        }

        for (let s = 0; s < activeSW.length; s++) {
          const sw = activeSW[s];
          const sdx = rx - sw.rx;
          const sdy = ry - sw.ry;
          const sd = Math.hypot(sdx, sdy) || 0.001;
          const ringDiff = Math.abs(sd - sw.radius);
          if (ringDiff < 85) {
            const rf = (1.0 - ringDiff / 85) * sw.strength;
            r.kvx += (sdx / sd) * rf * 780 * dt;
            r.kvy += (sdy / sd) * rf * 780 * dt;
            r.rotVel += (sdx > 0 ? 1 : -1) * rf * 9.0 * dt;
          }
        }

        r.ox += r.kvx * dt;
        r.oy += r.kvy * dt;
        r.kvx *= rockDamp;
        r.kvy *= rockDamp;
        r.ox *= rockReturn;
        r.oy *= rockReturn;
        r.rotVel *= Math.exp(-1.1 * dt);
        r.rot += (r.baseRotSpeed * (0.45 + effectiveSpeed * 0.6) + r.rotVel) * dt;

        rx = r.x * diag - ptr.x * 78 * r.depth + r.ox;
        ry = r.y * diag * 0.68 - ptr.y * 54 * r.depth + r.oy;
        if (Math.abs(rx) > diag * 0.68 || Math.abs(ry) > diag * 0.68) continue;

        if (r.sprite) {
          pCtx.save();
          pCtx.translate(rx, ry);
          pCtx.rotate(r.rot);
          pCtx.globalAlpha = r.alpha;
          const drawSz = r.size * 2.15;
          pCtx.drawImage(r.sprite, -drawSz * 0.5, -drawSz * 0.5, drawSz, drawSz);
          pCtx.restore();
        }
      }

      pCtx.restore();

      if (burstSparks.length > 0) {
        pCtx.globalCompositeOperation = "lighter";
        const sparkDrag = Math.exp(-2.8 * dt);
        for (let i = burstSparks.length - 1; i >= 0; i--) {
          const sp = burstSparks[i];
          sp.life -= sp.decay * dt;
          if (sp.life <= 0) {
            burstSparks.splice(i, 1);
            continue;
          }
          const prevX = sp.x;
          const prevY = sp.y;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vx *= sparkDrag;
          sp.vy *= sparkDrag;

          pCtx.strokeStyle = `rgba(${sp.color}, ${clamp(sp.life, 0, 1).toFixed(3)})`;
          pCtx.lineWidth = sp.size;
          pCtx.beginPath();
          pCtx.moveTo(prevX, prevY);
          pCtx.lineTo(sp.x, sp.y);
          pCtx.stroke();
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [interactionRef]);

  return (
    <>
      <canvas
        ref={glCanvasRef}
        className="absolute inset-0 block h-full w-full"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      />
      <canvas
        ref={fallbackCanvasRef}
        className="absolute inset-0 hidden h-full w-full"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      />
      <canvas
        ref={particleCanvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full"
        style={{ zIndex: 2 }}
        aria-hidden="true"
      />
    </>
  );
}
