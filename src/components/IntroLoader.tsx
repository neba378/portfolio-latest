"use client";

import { useEffect, useState } from "react";

export default function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"assemble" | "load" | "split" | "done">("assemble");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      onComplete();
      return;
    }

    const assembleTimer = setTimeout(() => setPhase("load"), 80);

    // Smooth counter 0 -> 100 over ~1050ms
    const start = performance.now();
    const duration = 1050;
    let rafId = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);

    const splitTimer = setTimeout(() => setPhase("split"), 1250);
    const doneTimer = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 1950);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(assembleTimer);
      clearTimeout(splitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  const isAssembled = phase === "load" || phase === "split";
  const isSplit = phase === "split";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 overflow-hidden flex items-center justify-center transition-colors duration-300 ${
        isSplit ? "pointer-events-none bg-transparent" : "pointer-events-auto bg-[#000000]"
      }`}
      style={{ perspective: "1600px" }}
    >
      {/* 4 Staggered 3D Architectural Shutters */}
      {/* Top-Left */}
      <div
        className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#191D2B] border-r border-b border-[#454E56] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: isSplit
            ? "translate3d(-105%, -105%, 0) rotateY(10deg) rotateX(-6deg)"
            : isAssembled
            ? "translate3d(0, 0, 0) rotateY(0deg)"
            : "translate3d(-6%, -6%, 0) rotateY(4deg)",
        }}
      />

      {/* Top-Right */}
      <div
        className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#191D2B] border-l border-b border-[#454E56] transition-transform duration-700 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: isSplit
            ? "translate3d(105%, -105%, 0) rotateY(-10deg) rotateX(-6deg)"
            : isAssembled
            ? "translate3d(0, 0, 0) rotateY(0deg)"
            : "translate3d(6%, -6%, 0) rotateY(-4deg)",
        }}
      />

      {/* Bottom-Left */}
      <div
        className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#191D2B] border-r border-t border-[#454E56] transition-transform duration-700 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: isSplit
            ? "translate3d(-105%, 105%, 0) rotateY(10deg) rotateX(6deg)"
            : isAssembled
            ? "translate3d(0, 0, 0) rotateY(0deg)"
            : "translate3d(-6%, 6%, 0) rotateY(4deg)",
        }}
      />

      {/* Bottom-Right */}
      <div
        className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#191D2B] border-l border-t border-[#454E56] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: isSplit
            ? "translate3d(105%, 105%, 0) rotateY(-10deg) rotateX(6deg)"
            : isAssembled
            ? "translate3d(0, 0, 0) rotateY(0deg)"
            : "translate3d(6%, 6%, 0) rotateY(-4deg)",
        }}
      />

      {/* Center Architectural Identity + Corner Brackets + Progress */}
      <div
        className="relative z-10 flex flex-col items-center gap-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          opacity: isSplit ? 0 : isAssembled ? 1 : 0,
          transform: isSplit
            ? "scale(0.92) translateY(-10px)"
            : isAssembled
            ? "scale(1) translateY(0)"
            : "scale(0.96) translateY(10px)",
        }}
      >
        {/* Framed NM Card with Emerald Corner Ticks */}
        <div className="relative bg-[#222837] border border-[#454E56] px-7 py-5">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#27AE60]" />
          <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[#27AE60]" />
          <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[#27AE60]" />
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#27AE60]" />

          <div className="flex items-center gap-4">
            <span className="font-display text-3xl font-bold tracking-tight text-[#F8F8F8]">
              NM
            </span>
            <span className="h-7 w-px bg-[#454E56]" />
            <div className="flex flex-col">
              <span className="font-display text-sm font-semibold tracking-wide text-[#F8F8F8]">
                NEBIYU MUSBAH
              </span>
              <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#27AE60]">
                Software &amp; AI Engineer
              </span>
            </div>
          </div>
        </div>

        {/* Thin Green Progress Line + Percentage */}
        <div className="w-64 space-y-1.5">
          <div className="h-[2px] w-full bg-[#222837] overflow-hidden">
            <div
              className="h-full bg-[#27AE60]"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between font-mono-code text-[10px] text-[#6C7983]">
            <span>INITIALIZING EXHIBITION</span>
            <span className="text-[#27AE60] tabular-nums">
              {String(pct).padStart(3, "0")}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
