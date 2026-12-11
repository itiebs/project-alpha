"use client";

import { useEffect, useRef, useState } from "react";
import AstronautSequenceCanvas from "@/components/AstronautSequenceCanvas";
import ProjectAlphaLogo from "@/components/ProjectAlphaLogo";
import SpaceWarpCanvas from "@/components/SpaceWarpCanvas";
import { createInitialInteractionState, type HeroInteractionState } from "@/types/hero";

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const interactionRef = useRef<HeroInteractionState>(createInitialInteractionState());
  const isVisibleRef = useRef<boolean>(true);
  const [hintFaded, setHintFaded] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          isVisibleRef.current = entries[0].isIntersecting;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(el);

    const ptr = interactionRef.current;
    let width = window.innerWidth;
    let height = window.innerHeight;
    ptr.px = width * 0.5;
    ptr.py = height * 0.5;

    const dismissHint = () => {
      if (!ptr.hasInteracted) {
        ptr.hasInteracted = true;
        setHintFaded(true);
      }
    };

    const setPointer = (clientX: number, clientY: number) => {
      ptr.active = true;
      ptr.tx = clamp((clientX / width) * 2 - 1, -1, 1);
      ptr.ty = clamp((clientY / height) * 2 - 1, -1, 1);
    };

    const spawnShockwave = (clientX: number, clientY: number) => {
      dismissHint();
      const sw = ptr.shockwaves[ptr.nextShockIdx];
      ptr.nextShockIdx = (ptr.nextShockIdx + 1) % 4;
      sw.x = clientX / width;
      sw.y = 1.0 - clientY / height;
      sw.px = clientX;
      sw.py = clientY;
      sw.age = 0;
      sw.strength = 1.0;
    };

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisibleRef.current) return;
      setPointer(e.clientX, e.clientY);
      dismissHint();
    };

    const onMouseDown = (e: MouseEvent) => {
      if (!isVisibleRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("header, button, a")) return;
      setPointer(e.clientX, e.clientY);
      spawnShockwave(e.clientX, e.clientY);
      ptr.isMouseBoost = true;
    };

    const onMouseUp = () => {
      ptr.isMouseBoost = false;
    };

    const onMouseLeave = () => {
      ptr.isMouseBoost = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!isVisibleRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("header, button, a")) return;
      if (e.touches.length > 0) {
        const t = e.touches[0];
        setPointer(t.clientX, t.clientY);
        spawnShockwave(t.clientX, t.clientY);
        ptr.isMouseBoost = true;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isVisibleRef.current) return;
      if (e.touches.length > 0) {
        setPointer(e.touches[0].clientX, e.touches[0].clientY);
        dismissHint();
      }
    };

    const onTouchEnd = () => {
      ptr.isMouseBoost = false;
    };

    const onWheel = (e: WheelEvent) => {
      if (!isVisibleRef.current) return;
      dismissHint();
      ptr.scrollSurge = clamp(ptr.scrollSurge + clamp(e.deltaY * 0.003, -1.6, 1.6), -2.5, 2.5);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && window.scrollY < window.innerHeight * 0.35) {
        const target = e.target as HTMLElement | null;
        if (target?.closest("input, button, a, [role='dialog']")) return;
        e.preventDefault();
        dismissHint();
        ptr.isSpaceBoost = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        ptr.isSpaceBoost = false;
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    let lastTime = performance.now();
    let rafId = 0;

    const tickPointer = (now: number) => {
      if (!isVisibleRef.current) {
        lastTime = now;
        rafId = requestAnimationFrame(tickPointer);
        return;
      }

      const dt = clamp((now - lastTime) * 0.001, 0.001, 0.05);
      lastTime = now;

      const prevX = ptr.x;
      const prevY = ptr.y;
      const prevPx = ptr.px;
      const prevPy = ptr.py;

      const smooth = clamp(dt * 12.0, 0, 1);
      ptr.x = lerp(ptr.x, ptr.tx, smooth);
      ptr.y = lerp(ptr.y, ptr.ty, smooth);
      ptr.vx = lerp(ptr.vx, (ptr.x - prevX) / dt, clamp(dt * 10.0, 0, 1));
      ptr.vy = lerp(ptr.vy, (ptr.y - prevY) / dt, clamp(dt * 10.0, 0, 1));

      const targetPx = (ptr.tx * 0.5 + 0.5) * width;
      const targetPy = (ptr.ty * 0.5 + 0.5) * height;
      ptr.px = lerp(ptr.px, targetPx, clamp(dt * 24.0, 0, 1));
      ptr.py = lerp(ptr.py, targetPy, clamp(dt * 24.0, 0, 1));
      ptr.pvx = lerp(ptr.pvx, (ptr.px - prevPx) / dt, clamp(dt * 14.0, 0, 1));
      ptr.pvy = lerp(ptr.pvy, (ptr.py - prevPy) / dt, clamp(dt * 14.0, 0, 1));

      const targetBoost = ptr.isMouseBoost || ptr.isSpaceBoost ? 1.0 : 0.0;
      ptr.boost = lerp(ptr.boost, targetBoost, clamp(dt * 5.0, 0, 1));
      ptr.scrollSurge *= Math.exp(-3.6 * dt);
      ptr.depthZoom = lerp(ptr.depthZoom, clamp(ptr.scrollSurge * 0.65, -1.0, 1.0), clamp(dt * 6.0, 0, 1));

      rafId = requestAnimationFrame(tickPointer);
    };

    rafId = requestAnimationFrame(tickPointer);

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-dvh w-full overflow-hidden bg-[#04030A]"
      aria-label="Project Alpha Hero"
    >
      <SpaceWarpCanvas interactionRef={interactionRef} isVisibleRef={isVisibleRef} />
      <ProjectAlphaLogo interactionRef={interactionRef} />
      <AstronautSequenceCanvas interactionRef={interactionRef} isVisibleRef={isVisibleRef} />

      {/* Translucent bottom gradient melting spacecraft into Section 2 (#04030A) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28vh]"
        style={{
          zIndex: 30,
          background:
            "linear-gradient(to top, #04030A 0%, rgba(4, 3, 10, 0.74) 45%, rgba(4, 3, 10, 0) 100%)",
        }}
      />

      <div
        className={`pointer-events-none absolute bottom-5 left-1/2 w-max max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-full border border-[#E1E5E5]/15 bg-[#08080A]/78 px-4 py-2 text-center text-[13px] tracking-[0.01em] text-[#C0C4C6] shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[opacity,transform] duration-700 sm:bottom-6 sm:whitespace-nowrap ${
          hintFaded ? "translate-y-2 opacity-0" : "opacity-100"
        }`}
        style={{ zIndex: 40 }}
      >
        Move left &amp; right to turn &bull; Click for blast &bull; Scroll down
      </div>
    </section>
  );
}
