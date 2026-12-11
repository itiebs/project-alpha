"use client";

import { useEffect, useRef } from "react";

interface EarthGlobeCanvasProps {
  beamProgressRef: React.MutableRefObject<number>;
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
  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_beam;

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
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = m * p * 2.05 + vec2(11.3, 27.9);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (v_uv - 0.5) * vec2(aspect, 1.0);

    // Position a massive sphere below the bottom edge so only the top ~1/3 rises into view
    float radius = min(aspect * 0.72, 1.08);
    radius = max(radius, 0.66);
    vec2 center = vec2(0.0, -radius + 0.19);
    vec2 d = p - center;
    float r2 = dot(d, d);

    vec3 col = vec3(0.031, 0.031, 0.031); // #080808

    // Subtle deep-space atmospheric outer halo around top horizon
    float outerDist = length(d) - radius;
    if (outerDist > 0.0) {
      float atmoOuter = exp(-outerDist * 26.0) * smoothstep(-0.32, 0.25, d.y / radius);
      col += vec3(0.24, 0.52, 0.96) * atmoOuter * 0.42;
      col += vec3(0.75, 0.86, 1.0) * exp(-outerDist * 65.0) * 0.18;
    }

    if (r2 < radius * radius) {
      float z = sqrt(radius * radius - r2);
      vec3 normal = normalize(vec3(d.x, d.y, z));

      // Spherical UV with slow axial rotation
      float lon = atan(normal.x, normal.z) + u_time * 0.055;
      float lat = asin(clamp(normal.y, -1.0, 1.0));
      vec2 geoUV = vec2(lon / 3.14159265, lat / 1.5707963);

      // Continents mask + realistic coastal & metropolitan city light clusters
      float cont = fbm(geoUV * vec2(2.6, 2.2) + vec2(1.4, 0.5));
      float coastBand = smoothstep(0.47, 0.54, cont) * (1.0 - smoothstep(0.68, 0.85, cont) * 0.45);

      float metroCluster = fbm(geoUV * vec2(11.0, 9.5) + vec2(4.1, 2.7));
      float microGrid = vnoise(geoUV * vec2(78.0, 64.0));
      float fineNodes = smoothstep(0.72, 0.95, vnoise(geoUV * vec2(150.0, 120.0)));

      float cityDensity = coastBand * smoothstep(0.42, 0.78, metroCluster);
      float lights = cityDensity * (smoothstep(0.46, 0.88, microGrid) * 0.55 + fineNodes * 1.15);

      // Dark night ocean & obsidian landmass base
      vec3 oceanCol = vec3(0.016, 0.020, 0.030);
      vec3 landCol  = vec3(0.028, 0.031, 0.038);
      vec3 earthCol = mix(oceanCol, landCol, smoothstep(0.48, 0.53, cont));

      // Subtle cool rim lighting from high overhead gallery key light
      float rimLight = pow(1.0 - max(normal.z, 0.0), 3.6);
      float topKey = smoothstep(-0.2, 0.9, normal.y);

      // Night city lights (warm silver-amber pinpoints)
      vec3 cityWarm = vec3(1.0, 0.84, 0.62);
      vec3 citySilver = vec3(0.88, 0.91, 0.96);
      earthCol += mix(cityWarm, citySilver, fineNodes * 0.6) * lights * 1.35;

      // Thin crisp blue-silver atmospheric Fresnel rim
      earthCol += vec3(0.28, 0.58, 1.0) * rimLight * topKey * 0.72;
      earthCol += vec3(0.82, 0.90, 1.0) * pow(rimLight, 2.2) * topKey * 0.45;

      // Soft bottom shadow fade into #080808
      float bottomFade = smoothstep(-0.34, 0.02, p.y);
      col = mix(vec3(0.031, 0.031, 0.031), earthCol, bottomFade);
    }

    // Descending vertical white signal beam controlled by scroll progress
    if (u_beam > 0.01) {
      float surfaceY = center.y + radius;
      float beamTop = 0.52;
      float beamEnd = mix(beamTop, surfaceY - 0.01, clamp(u_beam, 0.0, 1.0));
      float inY = smoothstep(beamEnd - 0.02, beamEnd + 0.02, p.y) * step(p.y, beamTop);
      float coreX = exp(-pow(p.x * 260.0, 2.0));
      float glowX = exp(-pow(p.x * 48.0, 2.0));
      float beamIntensity = (coreX * 1.15 + glowX * 0.24) * inY * smoothstep(0.0, 0.2, u_beam);
      col += vec3(0.92, 0.95, 1.0) * beamIntensity;

      // Signal ping impact ring on the globe crown
      if (u_beam > 0.68) {
        float impactStrength = smoothstep(0.68, 1.0, u_beam);
        float impactDist = length(p - vec2(0.0, surfaceY));
        float ping = exp(-impactDist * 26.0) * impactStrength;
        col += vec3(0.76, 0.88, 1.0) * ping * 0.55;
      }
    }

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export default function EarthGlobeCanvas({ beamProgressRef }: EarthGlobeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uBeam: WebGLUniformLocation | null = null;

    const compile = (ctx: WebGLRenderingContext, type: number, src: string) => {
      const sh = ctx.createShader(type);
      if (!sh) throw new Error("Shader error");
      ctx.shaderSource(sh, src);
      ctx.compileShader(sh);
      if (!ctx.getShaderParameter(sh, ctx.COMPILE_STATUS)) {
        throw new Error(ctx.getShaderInfoLog(sh) || "Compile failed");
      }
      return sh;
    };

    try {
      gl =
        (canvas.getContext("webgl2", { antialias: true, powerPreference: "high-performance" }) as WebGLRenderingContext | null) ||
        (canvas.getContext("webgl", { antialias: true, powerPreference: "high-performance" }) as WebGLRenderingContext | null);
      if (!gl) return;

      const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.useProgram(program);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

      const aPos = gl.getAttribLocation(program, "a_pos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      uRes = gl.getUniformLocation(program, "u_res");
      uTime = gl.getUniformLocation(program, "u_time");
      uBeam = gl.getUniformLocation(program, "u_beam");
    } catch {
      return;
    }

    let visible = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) visible = entries[0].isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl?.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let simTime = 0;
    let last = performance.now();
    let drawnStatic = false;

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - last) * 0.001, 0.001), 0.05);
      last = now;

      if ((visible || !drawnStatic) && gl && program) {
        drawnStatic = true;
        if (!prefersReduced) simTime += dt;
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, simTime);
        gl.uniform1f(uBeam, beamProgressRef.current);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [beamProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[56vh] w-full"
      aria-hidden="true"
    />
  );
}
